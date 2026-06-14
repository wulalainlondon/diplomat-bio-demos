# 外交官生平網站

此資料夾是外交官個人傳記網站前台。

## 本機開啟

```bash
cd /Users/wulala/Downloads/Helper/diplomat-bio-demos
python3 -m http.server 4180 --bind 0.0.0.0
```

## GitHub Pages 預覽

```text
首頁：https://wulalainlondon.github.io/diplomat-bio-demos/
低互動版：https://wulalainlondon.github.io/diplomat-bio-demos/low.html
中互動版：https://wulalainlondon.github.io/diplomat-bio-demos/medium.html
高互動版：https://wulalainlondon.github.io/diplomat-bio-demos/high.html
航線互動版：https://wulalainlondon.github.io/diplomat-bio-demos/flight.html
老式 PHP 風格版：https://wulalainlondon.github.io/diplomat-bio-demos/ktli-simple.html
中配傳統資訊版：https://wulalainlondon.github.io/diplomat-bio-demos/ktli-mid.html
```

## Tailscale 預覽

目前這台 Mac 的 Tailscale URL：

```text
低互動版：http://100.69.175.49:4180/low.html
中互動版：http://100.69.175.49:4180/medium.html
高互動版：http://100.69.175.49:4180/high.html
航線互動版：http://100.69.175.49:4180/flight.html
老式 PHP 風格版：http://100.69.175.49:4180/ktli-simple.html
中配傳統資訊版：http://100.69.175.49:4180/ktli-mid.html
```

對方裝置需要也在同一個 Tailscale network 才能開。

## 網站內容

- 首頁
- 生平紀事
- 外交足跡
- 家書與照片
- 影音與文章

## 互動方向

`flight.html` 是滑動式外交航線版本：桌機版會讓地圖固定在畫面中，讀者往下滑時飛機沿航線移動，右側對應不同地點故事；手機版會簡化成垂直航線與故事卡，保持閱讀順暢。
