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

   標題以「範例 / Sample」開頭的是示範資料，可直接修改或刪除。
   ============================================================ */

window.FUMIN_MARKERS = {
  annotations: [
    {
      id: "sample-entrance",
      position: [-28, -40, 0.6],
      title: { zh: "範例・公園入口", en: "Sample · Park entrance" },
      description: {
        zh: "這是一張示範卡片。把 markers.js 裡的座標換成你想要的點，再修改這段文字。",
        en: "This is a sample card. Edit the coordinates and this text in markers.js."
      },
      view: { position: [-42, -56, 7], target: [-28, -40, 0.6] }
    },
    {
      id: "sample-lawn",
      position: [2, 30, 0.6],
      size: 1.2,
      title: { zh: "範例・中央草坪", en: "Sample · Central lawn" },
      description: {
        zh: "第二張示範卡片：點標題會飛到設定的視角，說明文字會跟著右上角的語言切換。",
        en: "Second sample card: click the title to fly to its view; text follows the language toggle."
      },
      view: { position: [-12, 16, 7], target: [2, 30, 0.6] }
    }
  ],
  boxes: [
    {
      id: "sample-area",
      center: [-12, -18, 0.3],
      size: [8, 8, 2.5],
      color: "#b8925f",
      opacity: 0.18,
      label: { zh: "範例・活動區域", en: "Sample · Activity zone" }
    }
  ]
};
