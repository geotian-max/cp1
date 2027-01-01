---
last_modified_at: 2026-12-14
title: 用 CS 視角逛「舊的」富民生態公園：施工前 LiDAR 點雲 3D 專案
slug: fumin-lidar-3d
date: 2026-12-10
summary: 富民生態公園施工前，我把約 2,755 萬個 LiDAR 點雲做成公開的 3D 線上專案，用 WASD 與滑鼠就能逛「舊的」公園，施工後同角度比對稽查。
cover_image: /assets/posts/fumin-lidar-screenshot-2026-11-30.jpg
tags:
  - 富民生態公園
  - LiDAR
  - 公共工程稽查
  - 開放資料
popular: false
---
座標民生社區，富民生態公園正在施工，公園裡的樹木、地景與步道都會改變。在怪手進場之前，我先把施工前的公園「掃」下來，做成一個任何人都能打開瀏覽器走進去的 3D 線上專案。

<div style="border:1px solid #d8d2c4;background:#f4f1ea;padding:20px;margin:28px 0;">
<p style="margin:0 0 8px;font-size:20px;font-weight:700;">先看影片：用鍵盤逛一座公園</p>
<p style="margin:0 0 16px;line-height:1.7;">這一篇的完整版做成了影片。施工前的富民生態公園，我把整座公園掃下來，在 YouTube 講給你看：《台北冷芝士》S3E1。頻道正在衝刺 1,000 訂閱的盈利門檻，每週二、週五有新集數，訂閱就是最直接的支持。</p>
<a href="https://youtu.be/746MSBLD4aY" target="_blank" rel="noopener noreferrer" style="display:block;margin:0 0 16px;"><img src="https://i.ytimg.com/vi/746MSBLD4aY/maxresdefault.jpg" alt="在 YouTube 看：用鍵盤逛一座公園，富民生態公園施工前掃描" loading="lazy" style="width:100%;height:auto;display:block;border:1px solid #d8d2c4;"></a>
<p style="margin:0;display:flex;flex-wrap:wrap;gap:12px;">
<a href="https://youtu.be/746MSBLD4aY" target="_blank" rel="noopener noreferrer" class="btn btn--primary" style="padding:12px 24px;">在 YouTube 看完整版</a>
<a href="https://www.youtube.com/@geotian?sub_confirmation=1" target="_blank" rel="noopener noreferrer" class="btn" style="padding:12px 24px;">訂閱頻道</a>
</p>
</div>

![#400](/assets/posts/f26659cd8e1f0b33d8348f77d1d9e0162946a2257ca8c0808a351b3b11e6f6a8.jpg)

## 為什麼要先掃下來

公共工程最難稽查的地方，是施工前後的對照往往只剩幾張照片，角度不同、位置不明，事後很難證明「原本長什麼樣子」。LiDAR 點雲不一樣：它記錄的是每一個點的真實座標，樹木的相對位置、涼亭的高度、步道的走向都被保留下來。等施工完成後，任何人都能回到同一個視角，比對哪些樹還在、哪些地景被改掉，讓稽查有憑有據。

![樹木生態 柏勛正在觀看](/assets/posts/307776_0.jpg)

## 這個專案怎麼做

整個專案的點雲資料約 2,755 萬個點。我用 Grok bots 處理高斯潑濺（Gaussian Splatting）資料，再由 Grok 與 Cursor 共同建立 3D 線上專案，主要檔案壓在 100MB 以下，全部公開放在網路上，不需要安裝任何軟體，點開連結就能逛。

## 怎麼逛

操作方式跟第一人稱遊戲一樣：

- **電腦版**：點一下畫面開始，WASD 前後左右移動，滑鼠就是頭部視線，Shift 快走，Esc 釋放滑鼠。
- **手機版**：單指拖曳轉頭，左下角搖桿移動。

專案入口：[富民生態公園 3D 線上專案](https://www.teddy4tpe.tw/fumin/)（也可以從網站「數位工具」區塊進入）。

![](/assets/posts/v12_s0848_fwd.jpg)

## 把 AI 工具用在公共工程上

這個專案也是一次實驗：AI 工具能不能真的用在公共工程的公民監督上？目前的分工是，Grok 處理日常貼文與跨平台發佈（圖片尺寸、文字上限這些瑣事省下很多時間），Gemini 扮演學習與查證的角色，Muse 則分攤了點雲處理與網站維護的工作。工具各自有強項，重點是把省下來的時間，拿去做真正有公共價值的紀錄與稽查。

公園施工會改變地景，但改變不該是黑箱。施工前的公園已經被完整記錄下來，施工後，我們就用同一個視角，一棵樹一棵樹地對照。

*Muse 邀請碼：R8UKC9，加入後 48 小時內兌換，雙方各得 10 億代幣：[https://muse.ai/join](https://muse.ai/join)*

![](/assets/posts/fumin-lidar-screenshot-2026-11-30.jpg)

*本文原刊於林柏勛臉書粉絲專頁，2026 年 12 月 10 日。*  

專案入口：[富民生態公園 3D 線上專案](https://www.teddy4tpe.tw/fumin/)（也可以從網站「數位工具」區塊進入）。

影片版在 YouTube：[用鍵盤逛一座公園：富民生態公園施工前，我把整座公園掃下來了](https://youtu.be/746MSBLD4aY)，看完記得[訂閱頻道](https://www.youtube.com/@geotian?sub_confirmation=1)。

延伸閱讀：[富民生態公園捲動敘事（長故事）](https://www.teddy4tpe.tw/fumin/story/)，滑著慢慢走一遍施工前的公園。

富民這座公園，就是我用這台 3DMakerpro Raven 掃的。購買（分潤連結，我可能獲得佣金）：<a href="https://s.shopee.tw/9Kkpx1gFuM" rel="sponsored noopener" target="_blank">蝦皮賣場</a>。

拍攝收音用的是 RODE VideoMicro。購買（分潤連結，我可能獲得佣金）：<a href="https://s.shopee.tw/9ARPoFsRzM" rel="sponsored noopener" target="_blank">蝦皮賣場</a>。

我用的鍵盤是羅技 K980，太陽能充電，不用換電池。購買（分潤連結，我可能獲得佣金）：<a href="https://s.shopee.tw/115i5LDPvb" rel="sponsored noopener" target="_blank">蝦皮賣場</a>。
