/* ============================================================
   富民生態公園・標記資料（Fumin park markers）
   ============================================================

   這個檔定義頁面上的「註解卡片」（annotations）與「半透明方框」（boxes）。
   存檔後重新整理頁面即可看到效果；若此檔載入失敗或內容為空，
   頁面行為與原本完全相同，不會壞掉。

   【如何新增註解 annotation】在 annotations 陣列加一個物件：
     {
       id: "唯一英數 id",
       position: [x, y, z],              // 標籤錨點（公園坐標，單位公尺）
       title:       { zh: "中文標題", en: "English title" },
       description: { zh: "中文說明", en: "English description" },
       size: 1,                          // 卡片大小倍率，預設 1；越大越大，範圍 0.3～3；卡片會依距離自動近大遠小
       view: {                          // 可省略；點標題時相機會飛到這個視角
         position: [x, y, z],           // 相機位置
         target:   [x, y, z]            // 注視點
       }
     }

   【如何新增方框 box】在 boxes 陣列加一個物件：
     {
       id: "唯一英數 id",
       center: [x, y, z],                // 方框中心
       size:   [w, d, h],                // 寬（x）・深（y）・高（z）
       color:  "#b8925f",                // 16 進位顏色
       opacity: 0.18,                    // 0（全透）～ 1（不透）
       label:  { zh: "中文標籤", en: "English label" }
     }

   【座標怎麼來？】
   在網址加上 ?pick=1 開啟「取點模式」（例如 /fumin/?pick=1），
   在點雲上點一下，右上方面板會顯示該點座標與當前相機的
   position / target，並自動複製成可直接貼上的 JS 片段。
   地面高度可查 data/ground.json（1 公尺格網）；
   標籤的 z 值建議取「該處地面高度 + 2」左右，讓標籤浮在半空。

   目前資料為站主自行標註的地點；boxes 目前為空陣列，需要時再依上方格式新增。
   ============================================================ */

window.FUMIN_MARKERS = {
  annotations: [
    {
      id: "clock-pavilion",
      position: [-11, -10.71, 3.04],
      title: { zh: "有時鐘的涼亭", en: "Pavilion with a clock" },
      view: { position: [-9.76, -8.55, 0.75], target: [-10.12, -9.19, 1.43] }
    },
    {
      id: "wetland-frog-pond",
      position: [-0.52, 6.87, 0.05],
      title: { zh: "濕地青蛙池", en: "Wetland frog pond" },
      description: { zh: "但被強制都更", en: "Lost to a forced urban renewal" },
      view: { position: [-3.07, 2.69, 1.16], target: [-2.56, 3.52, 0.94] }
    },
    {
      id: "storage-space",
      position: [-2.89, 14.05, 0.58],
      title: { zh: "儲物空間", en: "Storage space" },
      description: { zh: "這裡面是儲物空間，沒有人進去過", en: "It's a storage room inside. No one has ever been in." },
      view: { position: [-4.54, 14.26, 0.96], target: [-3.58, 14.13, 0.73] }
    },
    {
      id: "eel-sighting",
      position: [30.66, 50.45, -0.5],
      title: { zh: "鱸鰻目擊處", en: "Giant mottled eel sighting" },
      description: { zh: "曾目擊兩隻鱸鰻個體，至今下落不明", en: "Two eels were once seen here. Their whereabouts are still unknown." },
      view: { position: [30.23, 48.29, 1.66], target: [30.37, 49, 0.96] }
    },
    {
      id: "compressor-vent",
      position: [58.42, 87.18, 0.85],
      title: { zh: "壓縮機出風口", en: "Compressor exhaust vent" },
      view: { position: [58.74, 86.45, 1.92], target: [58.51, 87, 1.12] }
    },
    {
      id: "tree-frog-pond",
      position: [55.9, 84.01, 0.61],
      title: { zh: "有小雨蛙的青蛙池", en: "Frog pond with tiny tree frogs" },
      view: { position: [56.73, 84.69, 1.63], target: [56.17, 84.23, 0.94] }
    },
    {
      id: "basement-entrance",
      position: [52.87, 91.6, 1.13],
      title: { zh: "通往地下室的入口", en: "Entrance to the basement" },
      view: { position: [52.21, 91.37, 1.61], target: [52.98, 91.65, 1.04] }
    },
    {
      id: "butterfly-enclosure",
      position: [52.64, 88.09, 0.14],
      title: { zh: "廢棄的蝴蝶生態籠子", en: "Abandoned butterfly enclosure" },
      view: { position: [52.17, 88.97, 1.86], target: [52.39, 88.54, 0.99] }
    },
    {
      id: "protected-tree",
      position: [61.85, 81.26, 0.73],
      title: { zh: "文化局受保護樹木", en: "Protected tree (Taipei Department of Cultural Affairs)" },
      view: { position: [61.33, 81.86, 1.77], target: [61.73, 81.4, 0.97] }
    },
    {
      id: "observation-box",
      position: [9.78, 13.69, 0.51],
      title: { zh: "廢棄生態觀察箱", en: "Abandoned ecology observation box" },
      view: { position: [10.92, 13.51, 1.61], target: [10.21, 13.62, 0.91] }
    },
    {
      id: "taiwan-barbet-picture",
      position: [-7.48, -18.11, -0.95],
      title: { zh: "五色鳥圖片", en: "Taiwan barbet picture" },
      view: { position: [-8.05, -17.75, 0.51], target: [-7.69, -17.97, -0.4] }
    },
    {
      id: "construction-materials",
      position: [-7.46, -17.43, -1.04],
      title: { zh: "施工物料", en: "Construction materials" },
      view: { position: [-8.05, -17.75, 0.51], target: [-7.69, -17.97, -0.4] }
    }
  ],
  boxes: []
};
