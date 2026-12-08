# simonshi-stu.github.io

Simon Shi 的作品集站点：https://simonshi-stu.github.io/

纯静态页面，没有构建步骤。

- `data/projects.js`：全部文案和项目数据，中英并排。加项目、改文字只动这个文件。
- `assets/app.js`、`assets/style.css`：页面逻辑和样式。
- `assets/shots/`：已上线站点的截图，`node tools/shots.mjs` 重新抓取（需要本机装好 Playwright）。

本地预览：

```
python -m http.server 4173
```
