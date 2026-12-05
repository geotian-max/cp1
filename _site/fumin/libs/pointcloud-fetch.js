/* Potree 1.8 asks for hierarchy.bin / octree.bin with
   Content-Type: multipart/byteranges on a GET. Fastly answers 400
   "invalid content-type", and that header is not CORS-simple so the
   browser also sends OPTIONS, which GitHub Pages rejects with 405.

   A Range GET without Content-Type is a simple request. Chrome sends
   Accept-Encoding: identity on Range requests, and Fastly then returns
   206 against the uncompressed file. Browsers cannot set Accept-Encoding
   themselves; if a range still comes back encoded, short, or as a gzip
   member, one full GET (which the browser can gunzip) is cached and sliced.
*/
(function () {
  "use strict";

  var native = window.fetch.bind(window);
  var fullLoads = new Map();
  var busy = 0;
  var stats = (window.__pcFetch = { ranges: 0, fallbacks: 0, fullBytes: 0 });

  function setBusy(delta) {
    busy += delta;
    window.__pcBusy = busy > 0;
  }

  function fileURL(input) {
    var raw = typeof input === "string" ? input : input && input.url ? input.url : String(input);
    try {
      return new URL(raw, location.href);
    } catch (e) {
      return null;
    }
  }

  function isCloudBin(url) {
    return /\/data\/pointcloud\/(?:hierarchy|octree)\.bin$/.test(url.pathname);
  }

  function headersOf(input, init) {
    if (init && init.headers) return new Headers(init.headers);
    if (typeof Request !== "undefined" && input instanceof Request) return new Headers(input.headers);
    return new Headers();
  }

  function gzipMagic(buf) {
    if (!buf || buf.byteLength < 2) return false;
    var b = new Uint8Array(buf, 0, 2);
    return b[0] === 0x1f && b[1] === 0x8b;
  }

  function showProgress(url, received, total) {
    if (!/octree\.bin$/.test(url)) return;
    var label = "載入中…";
    if (total > 0) label = "載入中… " + Math.min(99, Math.round(received / total * 100)) + "%";
    else if (received >= 1048576) label = "載入中… " + Math.floor(received / 1048576) + " MB";
    var loading = document.getElementById("loading");
    var pts = document.getElementById("pts");
    if (loading && !loading.classList.contains("done")) loading.textContent = label;
    if (pts) pts.textContent = label;
  }

  function partialResponse(buf, start, end) {
    if (end < start || end >= buf.byteLength) throw new Error("range outside file");
    var slice = buf.slice(start, end + 1);
    var last = start + slice.byteLength - 1;
    return new Response(slice, {
      status: 206,
      statusText: "Partial Content",
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Length": String(slice.byteLength),
        "Content-Range": "bytes " + start + "-" + last + "/" + buf.byteLength,
        "Accept-Ranges": "bytes"
      }
    });
  }

  async function readAll(res, progressUrl) {
    var total = Number(res.headers.get("content-length")) || 0;
    if (!progressUrl || !res.body || !res.body.getReader) return res.arrayBuffer();
    var reader = res.body.getReader();
    var chunks = [];
    var received = 0;
    while (true) {
      var step = await reader.read();
      if (step.done) break;
      chunks.push(step.value);
      received += step.value.byteLength;
      showProgress(progressUrl, received, total);
    }
    var out = new Uint8Array(received);
    var offset = 0;
    for (var i = 0; i < chunks.length; i++) {
      out.set(chunks[i], offset);
      offset += chunks[i].byteLength;
    }
    return out.buffer;
  }

  function loadFull(url) {
    var existing = fullLoads.get(url);
    if (existing) return existing;
    var job = (async function () {
      stats.fallbacks += 1;
      window.__pcUsedFull = true;
      setBusy(1);
      try {
        var res = await native(url);
        if (!res.ok) throw new Error("HTTP " + res.status);
        var buf = await readAll(res, url);
        if (gzipMagic(buf)) throw new Error("compressed body");
        stats.fullBytes += buf.byteLength;
        return buf;
      } finally {
        setBusy(-1);
      }
    })();
    job.catch(function () {
      if (fullLoads.get(url) === job) fullLoads.delete(url);
    });
    fullLoads.set(url, job);
    return job;
  }

  async function fetchRange(url, start, end) {
    var want = end - start + 1;
    if (fullLoads.has(url)) {
      var cached = await fullLoads.get(url);
      stats.ranges += 1;
      return partialResponse(cached, start, end);
    }

    try {
      var res = await native(url, { headers: { Range: "bytes=" + start + "-" + end } });
      var enc = (res.headers.get("content-encoding") || "").toLowerCase();
      if (!res.ok) throw new Error("HTTP " + res.status);
      if (enc && enc !== "identity") throw new Error(enc);

      var lenHeader = res.headers.get("content-length");
      var declared = lenHeader == null ? NaN : Number(lenHeader);
      // Exact range. Offset 0 is checked for a gzip member before it is trusted,
      // because a compressed slice of hierarchy.bin is also 3058 bytes.
      if (declared === want && start !== 0) {
        stats.ranges += 1;
        return res;
      }

      var whole = Number.isFinite(declared) && declared > want + 65536;
      if (whole) {
        window.__pcUsedFull = true;
        setBusy(1);
      }
      var buf;
      try {
        buf = await readAll(res, whole ? url : null);
      } finally {
        if (whole) setBusy(-1);
      }
      if (gzipMagic(buf)) throw new Error("gzip payload");
      if (buf.byteLength === want) {
        stats.ranges += 1;
        return new Response(buf, {
          status: 206,
          statusText: "Partial Content",
          headers: {
            "Content-Type": "application/octet-stream",
            "Content-Length": String(buf.byteLength)
          }
        });
      }
      if (buf.byteLength > end) {
        fullLoads.set(url, Promise.resolve(buf));
        window.__pcUsedFull = true;
        stats.ranges += 1;
        return partialResponse(buf, start, end);
      }
      throw new Error("unexpected length " + buf.byteLength);
    } catch (err) {
      var full = await loadFull(url);
      stats.ranges += 1;
      return partialResponse(full, start, end);
    }
  }

  window.fetch = function (input, init) {
    var url = fileURL(input);
    var method = ((init && init.method) || (input && input.method) || "GET").toUpperCase();
    if (!url || method !== "GET" || !isCloudBin(url)) return native(input, init);

    var headers = headersOf(input, init);
    var range = headers.get("range");
    if (!range) {
      if (headers.has("content-type")) {
        headers.delete("content-type");
        return native(url.href, { headers: headers });
      }
      return native(input, init);
    }

    var match = /^bytes=(\d+)-(\d+)$/.exec(range.trim());
    if (!match) {
      headers.delete("content-type");
      return native(url.href, { headers: headers });
    }
    var start = Number(match[1]);
    var end = Number(match[2]);
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || end < start) {
      headers.delete("content-type");
      return native(url.href, { headers: headers });
    }
    return fetchRange(url.href, start, end);
  };
})();
