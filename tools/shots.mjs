// 抓已上线站点的首页截图，作为作品封面。
// 用法：node tools/shots.mjs   （借用 E:\Projects\playwright-kit 里装好的 Playwright）
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

process.env.PLAYWRIGHT_BROWSERS_PATH ||= "E:\\Projects\\.appdata\\ms-playwright";
const require = createRequire("E:/Projects/playwright-kit/package.json");
const { chromium } = require("playwright");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sites = ["huawei-ai-exam-notes", "database-learning-lab", "leetcode-hot100-visual-guide", "openchamber-application-hud", "causal-inference-playbook"];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
for (const name of sites) {
  try {
    await page.goto(`https://simonshi-stu.github.io/${name}/`, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(800);
    const file = path.join(root, "assets", "shots", `${name}.jpg`);
    await page.screenshot({ path: file, type: "jpeg", quality: 72 });
    console.log("ok", name);
  } catch (e) {
    console.log("FAILED", name, String(e).split("\n")[0]);
  }
}
await browser.close();
