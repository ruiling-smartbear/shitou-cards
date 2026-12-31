<div align="center">
  <img src="grit.webp" width="310" alt="Shitou 石头">
  <p><strong>用岩点拼一张贺卡，约朋友去爬墙。</strong></p>
  <p>A browser-based climbing postcard studio built with Canvas and vanilla JavaScript.</p>
  <p><a href="https://ruiling-smartbear.github.io/shitou-cards/"><strong>打开画室</strong></a> · <a href="#local">本地运行</a> · <a href="#license">授权说明</a></p>
</div>

<p align="center">
  <img src="docs/drag.webp" width="31%" alt="把第一颗岩点拖到墙上">
  <img src="docs/invite.webp" width="31%" alt="用红色岩点拼成爱心，写下周六，老地方？">
  <img src="docs/share.webp" width="31%" alt="查看成品并选择分享方式">
</p>

## 做一张卡

1. 从 16 种卡面里挑一面墙，选横版或竖版。点一下滚轮里的岩点，或直接拖到卡面上。画室有 120 颗岩点，也能手绘自己的形状。
2. 拖动选框上的圆形箭头旋转，拖角缩放。拖出卡面就能移除，误删可以撤销。
3. 点 **T** 写下邀请，再加起步点、终点、难度或岩馆地址。也可以画线、放照片。
4. 点分享预览成品。导出 PNG 为竖版 1440 × 1800 或横版 1800 × 1440 像素。

### 分享前

画室在浏览器里处理作品。分享链接用网址里 `#` 后的内容保存画面数据，**拿到链接的人能读到文字和地址**。这些数据没有加密。带照片的卡片只能分享图片，画稿太大时也请导出 PNG。关闭页面前请保存作品。

<a id="local"></a>
## 本地运行 · Run locally

需要 Git 和 Python 3。没有构建步骤，也无需安装前端依赖。

```sh
git clone https://github.com/ruiling-smartbear/shitou-cards.git
cd shitou-cards
python3 -m http.server 8000 --bind 127.0.0.1
```

在浏览器打开 [127.0.0.1:8000](http://127.0.0.1:8000/)。按 Ctrl+C 停止服务。直接双击 HTML 可能会触发浏览器的本地图片跨域限制，影响导出。

## 代码和贡献

- `index.html` 包含页面结构、响应式样式、工具栏和内嵌的岩点缩略图。
- `studio.js` 处理 Canvas 绘制、手势、撤销、图片导出和链接还原。
- `holds0.webp` 到 `holds6.webp` 是岩点图集。其余岩点由代码绘制。

欢迎提交 [Issue](https://github.com/ruiling-smartbear/shitou-cards/issues) 或 Pull Request。涉及布局或手势的修改，请附上浏览器和屏幕尺寸，并分别测试横竖版的拖动、撤销、导出和链接还原。修改岩点顺序时请保留旧编号，以免之前分享的卡片改变。

<a id="license"></a>
## 授权说明 · Licensing

- **源代码和文档文字**采用 [MIT License](LICENSE)。可修改、商用及再分发，须保留版权与许可声明。
- **字体**分别遵循 [Caveat](caveat-OFL.txt) 和 [Ma Shan Zheng](mashanzheng-OFL.txt) 的 SIL Open Font License 1.1。
- **视觉素材**包括 Logo、WebP 图片、嵌入页面的缩略图和截图。MIT 许可不涵盖这些素材，也未授予品牌使用权。另行发布自己的版本时，请替换相关素材或取得相应授权。

The source code and documentation text are MIT licensed. Fonts retain their respective OFL terms. Artwork, embedded image data, screenshots and branding are excluded from the MIT grant.
