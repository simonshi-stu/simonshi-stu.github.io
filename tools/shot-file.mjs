// 把本地文件（SVG 或 HTML）渲染成 PNG，用来检查效果。用法：node shot-file.mjs <输入> <输出.png> [宽] [高] [等待毫秒]
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
process.env.PLAYWRIGHT_BROWSERS_PATH ||= "E:\Projects\.appdata\ms-playwright";
const { chromium } = createRequire("E:/Projects/playwright-kit/package.json")("playwright");
const [src, dst, w = "1200", h = "380", wait = "500"] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto(pathToFileURL(src).href);
await p.waitForTimeout(+wait);
await p.screenshot({ path: dst });
await b.close();
