(function () {
  var input = document.getElementById("articles-search-input");
  var browse = document.getElementById("articles-browse");
  var results = document.getElementById("articles-search-results");
  var form = document.getElementById("articles-search");
  if (!input || !browse || !results) return;

  var INDEX_URL = "/search.json";
  var DEBOUNCE_MS = 200;
  var SNIPPET_LEN = 120;

  var index = null;
  var loading = null;
  var timer = null;

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function textOf(value) {
    if (Array.isArray(value)) return value.join(" ");
    return value == null ? "" : String(value);
  }

  function haystack(post) {
    return [
      textOf(post.title),
      textOf(post.excerpt),
      textOf(post.content),
      textOf(post.tags),
      textOf(post.categories)
    ].join("\n");
  }

  function matches(post, query) {
    return haystack(post).toLowerCase().indexOf(query.toLowerCase()) !== -1;
  }

  function highlight(text, query) {
    var src = textOf(text);
    var q = textOf(query);
    if (!q) return escapeHtml(src);
    var re = new RegExp(escapeRegExp(q), "gi");
    var out = "";
    var last = 0;
    var match;
    while ((match = re.exec(src))) {
      out += escapeHtml(src.slice(last, match.index));
      out += "<mark>" + escapeHtml(match[0]) + "</mark>";
      last = match.index + match[0].length;
      if (match[0].length === 0) break;
    }
    out += escapeHtml(src.slice(last));
    return out;
  }

  function snippet(post, query) {
    var sources = [textOf(post.excerpt), textOf(post.content)];
    var q = query.toLowerCase();
    var text = sources[0] || sources[1] || "";
    var idx = -1;
    var i;
    for (i = 0; i < sources.length; i++) {
      var found = sources[i].toLowerCase().indexOf(q);
      if (found !== -1) {
        text = sources[i];
        idx = found;
        break;
      }
    }
    if (idx === -1) {
      if (text.length > SNIPPET_LEN) text = text.slice(0, SNIPPET_LEN) + "…";
      return escapeHtml(text);
    }
    var half = Math.floor((SNIPPET_LEN - query.length) / 2);
    if (half < 0) half = 0;
    var start = Math.max(0, idx - half);
    var end = Math.min(text.length, start + SNIPPET_LEN);
    if (end - start < SNIPPET_LEN) start = Math.max(0, end - SNIPPET_LEN);
    var prefix = start > 0 ? "…" : "";
    var suffix = end < text.length ? "…" : "";
    return prefix + highlight(text.slice(start, end), query) + suffix;
  }

  function loadIndex() {
    if (index) return Promise.resolve(index);
    if (loading) return loading;
    loading = fetch(INDEX_URL)
      .then(function (response) {
        if (!response.ok) throw new Error("search index failed");
        return response.json();
      })
      .then(function (data) {
        index = Array.isArray(data) ? data : [];
        return index;
      })
      .catch(function (err) {
        loading = null;
        throw err;
      });
    return loading;
  }

  function setUrlQuery(query) {
    var url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    var next = url.pathname + url.search + url.hash;
    var current = window.location.pathname + window.location.search + window.location.hash;
    if (next !== current) history.replaceState(null, "", next);
  }

  function showBrowse() {
    browse.hidden = false;
    results.hidden = true;
    results.innerHTML = "";
  }

  function render(query, posts) {
    if (!query) {
      showBrowse();
      return;
    }
    browse.hidden = true;
    results.hidden = false;
    if (!posts.length) {
      results.innerHTML = '<p class="articles-search-empty">找不到相關文章</p>';
      return;
    }
    var items = posts.map(function (post) {
      var title = highlight(post.title || "", query);
      var date = escapeHtml(post.date || "");
      var url = escapeHtml(post.url || "#");
      var snip = snippet(post, query);
      return (
        '<a class="articles-search-item" href="' + url + '">' +
          '<h2 class="font-display text-xl leading-snug max-w-none mb-1">' + title + "</h2>" +
          (date ? '<time class="measured text-muted text-sm block mb-2" datetime="' + date + '">' + date + "</time>" : "") +
          (snip ? '<p class="articles-search-snippet">' + snip + "</p>" : "") +
        "</a>"
      );
    });
    results.innerHTML =
      '<p class="articles-search-count text-sm text-muted mb-2">找到 ' + posts.length + " 篇文章</p>" +
      items.join("");
  }

  function run(query) {
    var q = textOf(query).trim();
    setUrlQuery(q);
    if (!q) {
      showBrowse();
      return;
    }
    results.hidden = false;
    browse.hidden = true;
    if (!index) {
      results.innerHTML = '<p class="articles-search-empty">搜尋中…</p>';
    }
    loadIndex()
      .then(function (data) {
        if (input.value.trim() !== q) return;
        render(q, data.filter(function (post) { return matches(post, q); }));
      })
      .catch(function () {
        results.innerHTML = '<p class="articles-search-empty">搜尋暫時無法使用，請稍後再試。</p>';
      });
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      run(input.value);
    }, DEBOUNCE_MS);
  }

  input.addEventListener("focus", function () {
    loadIndex();
  });
  input.addEventListener("input", schedule);
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearTimeout(timer);
      run(input.value);
    });
  }

  var initial = new URLSearchParams(window.location.search).get("q");
  if (initial) {
    input.value = initial;
    run(initial);
  }
})();
