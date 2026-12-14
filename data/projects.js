// 全站唯一的数据来源。每个字段写成 { zh, en }。
// 加项目：在 PROJECTS 里加一条；改进行中的事：改 NOW。
// 没有公开代码的项目写 private: true。

window.STAGES = [
  { id: "spec", zh: "写规格", en: "Spec" },
  { id: "run", zh: "代理执行", en: "Agents run" },
  { id: "check", zh: "脚本自检", en: "Self-check" },
  { id: "review", zh: "人工验收", en: "Review" },
  { id: "ship", zh: "发布", en: "Ship" }
];

// 首屏流水线：华为 AI 机考知识卡这一个项目真实走过的五步
window.PIPELINE_RUN = {
  project: { zh: "AI 学习站：机考知识卡", en: "AI study site: exam knowledge cards" },
  steps: [
    {
      zh: "在 AGENTS.md 和验收标准里写清每张知识卡要有什么：逻辑、图解、延伸问题、常见错误说法。",
      en: "AGENTS.md and an acceptance standard define what every card must contain: reasoning, a diagram, follow-up questions, common wrong claims."
    },
    {
      zh: "DeepSeek 按规格一场接一场整理，共 32 场、639 道选择题，进度写进 progress.md。",
      en: "DeepSeek works through 32 exam sessions and 639 multiple-choice questions, logging progress as it goes."
    },
    {
      zh: "node tools/check.js --require all：0 错误，11 警告（都是单卡题量超过 12）。",
      en: "node tools/check.js --require all: 0 errors, 11 warnings (all for cards holding more than 12 questions)."
    },
    {
      zh: "独立做题，核对公式、手算和图。三轮验收，第三轮修了 36 处公式问题。",
      en: "Questions re-solved independently; formulas, hand calculations and figures checked. Three review rounds; the third fixed 36 formula issues."
    },
    {
      zh: "build → verify → deploy，2026-12-09 上线。",
      en: "build → verify → deploy. Live since 2026-12-09."
    }
  ]
};

window.NOW = [
  {
    name: { zh: "AI 应用双项目", en: "Two AI applications" },
    what: {
      zh: "财报问答 RAG 和 Text-to-SQL Agent，共用一套底层代码，配 74 关闯关课程。",
      en: "A financial-report RAG and a Text-to-SQL agent on one shared core, with a 74-level course around them."
    },
    stage: 1,
    next: { zh: "按里程碑逐个交付，每个里程碑跑一次 verify", en: "Deliver milestone by milestone, running verify at each one" }
  },
  {
    name: { zh: "AI 学习站扩栏目", en: "AI study site, next section" },
    what: {
      zh: "知识卡已上线，接下来把 AI 应用课程并进同一个站。",
      en: "Knowledge cards are live. Next, the AI application course moves into the same site."
    },
    stage: 4,
    next: { zh: "新增“AI 应用”栏目", en: "Add the “AI applications” section" }
  },
  {
    name: { zh: "Model Council", en: "Model Council" },
    what: {
      zh: "让多个模型对同一个问题分别作答、互相评议，再汇总结论。",
      en: "Several models answer the same question, critique each other, and the results are merged."
    },
    stage: 1,
    next: { zh: "代码未公开", en: "Code not public" }
  }
];

window.TYPES = {
  ai: { zh: "AI 应用", en: "AI apps" },
  learn: { zh: "学习站", en: "Learning sites" },
  system: { zh: "后端系统", en: "Backend" },
  research: { zh: "研究", en: "Research" },
  data: { zh: "数据", en: "Data" }
};

window.STATUS = {
  live: { zh: "已上线", en: "Live" },
  building: { zh: "开发中", en: "In progress" },
  research: { zh: "研究中", en: "Research" },
  done: { zh: "已完成", en: "Done" }
};

window.PROJECTS = [
  {
    id: "huawei-ai-exam-notes",
    name: { zh: "华为 AI 机考知识卡", en: "Huawei AI Exam Notes" },
    type: "learn", status: "live", workflow: true,
    demo: "https://simonshi-stu.github.io/huawei-ai-exam-notes/",
    repo: "https://github.com/simonshi-stu/huawei-ai-exam-notes",
    one: {
      zh: "把 639 道华为 AI 机考选择题整理成 137 张带图知识卡，可在线刷题、复习错题。",
      en: "639 Huawei AI exam questions turned into 137 illustrated knowledge cards, with an online quiz and review queue."
    },
    skills: { zh: ["机器学习基础", "多代理分工", "验收标准"], en: ["ML fundamentals", "Agent division of labour", "Acceptance criteria"] },
    problem: { zh: "题库只给答案，而且答案不一定对。", en: "The question bank gives only answers, and they are not always right." },
    method: { zh: "一个模型按规格整理，另一个模型和我抽检验收，脚本先拦格式问题。", en: "One model drafts to a spec, another model and I review samples, and a script catches format problems first." },
    result: { zh: "32 场、639 题，自检 0 错误。", en: "32 sessions, 639 questions, 0 errors in the self-check." },
    limit: { zh: "验收是抽检，没有逐题人工核对。", en: "Review is by sampling, not every question was checked by hand." }
  },
  {
    id: "database-learning-lab",
    name: { zh: "数据库学习实验室", en: "Database Learning Lab" },
    type: "learn", status: "live", workflow: true,
    demo: "https://simonshi-stu.github.io/database-learning-lab/",
    repo: "https://github.com/simonshi-stu/database-learning-lab",
    one: {
      zh: "45 关交互课程，从零学 SQL、事务、并发和索引，前 15 关可以直接在浏览器里做。",
      en: "A 45-level interactive course on SQL, transactions, concurrency and indexes; the first 15 levels run in the browser."
    },
    skills: { zh: ["SQL", "事务与并发", "PostgreSQL"], en: ["SQL", "Transactions and concurrency", "PostgreSQL"] },
    problem: { zh: "数据库教程多讲语法，少有能动手验证的实验。", en: "Most database tutorials teach syntax and offer few experiments you can run." },
    method: { zh: "每关配真实 PostgreSQL 实验，用销售库存和酒店预订做实战。", en: "Each level has a real PostgreSQL experiment, with sales-inventory and hotel-booking case studies." },
    result: { zh: "45 关（15 关在线可做），另有 C++ 数据库内核选修。", en: "45 levels (15 playable online), plus an optional C++ database-internals track." },
    limit: { zh: "面向入门，不覆盖分布式数据库。", en: "Aimed at beginners; distributed databases are out of scope." }
  },
  {
    id: "leetcode-hot100-visual-guide",
    name: { zh: "算法图解 Hot 100", en: "Algorithms, Illustrated" },
    type: "learn", status: "live", workflow: true,
    demo: "https://simonshi-stu.github.io/leetcode-hot100-visual-guide/",
    repo: "https://github.com/simonshi-stu/leetcode-hot100-visual-guide",
    one: {
      zh: "LeetCode Hot 100 全部 100 道的中文可视化题解，可以一步一步播放，每题附我自己的通过代码。",
      en: "Step-through visual walkthroughs for all 100 LeetCode Hot 100 problems, in Chinese, each with my own accepted code."
    },
    skills: { zh: ["算法", "React / TypeScript", "交互图解"], en: ["Algorithms", "React / TypeScript", "Interactive diagrams"] },
    problem: { zh: "文字题解看得懂，自己写不出来。", en: "Written solutions make sense until you try to write one yourself." },
    method: { zh: "每题画出每一步的状态，支持上一步、下一步、播放和调速；附上我的提交和对这份代码的复杂度分析。", en: "Every problem shows its state at each step, with back, forward, play and speed controls, plus my own submission and a complexity analysis of that code." },
    result: { zh: "100 题全覆盖；两套代码共 200 次运行，公开示例 500/500 通过。", en: "All 100 problems; 200 code runs, 500/500 public examples pass." },
    limit: { zh: "只有 Python3 代码。", en: "Python 3 solutions only." }
  },
  {
    id: "ai-apps",
    name: { zh: "财报问答 RAG + SQL Agent", en: "FinRAG + SQL Agent" },
    type: "ai", status: "building", workflow: true, private: true,
    one: {
      zh: "对年报提问并给出页码出处；用自然语言查数据库，出错自己改。",
      en: "Ask questions of annual reports with page citations; query a database in plain language, with self-repair."
    },
    skills: { zh: ["检索与重排序", "工具调用", "评测设计"], en: ["Retrieval and reranking", "Tool calling", "Evaluation design"] },
    problem: { zh: "想真正写一遍 RAG 和 Agent，并且拿得出经得起追问的指标。", en: "To build RAG and an agent by hand, with metrics that survive follow-up questions." },
    method: { zh: "用 FinanceBench 和 BIRD mini-dev 公开题集；调参集和报告集分开；模型调用全部缓存。", en: "Public FinanceBench and BIRD mini-dev sets; tuning and reporting splits kept apart; every model call cached." },
    result: { zh: "开发中，指标还没出。", en: "In progress. No metrics to report yet." },
    limit: { zh: "调用现成模型接口，不训练模型。", en: "Uses hosted model APIs; no model training." }
  },
  {
    id: "order-ops-agent",
    name: { zh: "订单运营助手 Agent", en: "Order Ops Agent" },
    type: "ai", status: "done", workflow: false,
    repo: "https://github.com/simonshi-stu/order-ops-agent",
    one: {
      zh: "用中文问网店数据（“订单 1042 为什么还没发货？”），DeepSeek 通过工具调用查库作答，写操作只生成待审批草稿。",
      en: "Ask a small shop's data questions in plain language (“why hasn't order 1042 shipped?”); DeepSeek answers through tool calls, and any write becomes a draft awaiting approval."
    },
    skills: { zh: ["工具调用", "Agent 评测", "提示词注入防护", "FastAPI"], en: ["Tool calling", "Agent evaluation", "Prompt-injection defence", "FastAPI"] },
    problem: {
      zh: "店主不会写 SQL；让模型直接连库又怕它算错口径、改坏数据，或被商品描述里藏的指令带偏。",
      en: "Shop owners can't write SQL; letting a model touch the database risks wrong definitions, damaged data, or being steered by instructions hidden in product text."
    },
    method: {
      zh: "数据库只读打开，SQL 过守卫和授权回调；补货、退款只写到另一个草稿库，人工批准也只改草稿状态；工具结果里的可疑指令会被标注成数据；回答末尾的“依据”由系统按实际调用生成。",
      en: "The database opens read-only and SQL passes a guard plus an authorizer; restocks and refunds go to a separate drafts store, and approval only changes draft status; suspicious instructions in tool results are flagged as data; the evidence list under each answer is generated from the actual calls."
    },
    result: {
      zh: "标准答案由独立 SQL 算出。DeepSeek 在没见过的 25 道留出题上 24/25（题目先提交再跑，只跑一次）；59 道开发题 51/59，改提示词后 58/59；业务库前后哈希不变。126 项测试，CI 覆盖 Linux 和 Windows；附 Web 界面和实录动图。",
      en: "Gold answers come from independent SQL. DeepSeek scored 24/25 on an unseen holdout set (committed first, run once); on the 59 development questions, 51/59, then 58/59 after prompt fixes. The business database hash never changed. 126 tests, CI on Linux and Windows; web UI with a recorded demo."
    },
    limit: {
      zh: "留出集只有 25 题、只跑了一次；数据是合成的；Web 没有登录，只适合本机使用。",
      en: "The holdout set has only 25 questions and was run once; the data is synthetic; the web UI has no login and is for local use only."
    }
  },
  {
    id: "llm-user-simulation-agent",
    name: { zh: "LLM 用户模拟与独立评测", en: "LLM User Simulation + Independent Evaluation" },
    type: "research", status: "research", workflow: false,
    repo: "https://github.com/simonshi-stu/llm-user-simulation-agent",
    one: {
      zh: "根据用户更早的历史，模拟他对一件新商品的评分和评论。",
      en: "Simulates a user's rating and review of a new item from their earlier history."
    },
    skills: { zh: ["时间切分", "评测泄漏", "消融实验"], en: ["Time-based splits", "Evaluation leakage", "Ablations"] },
    problem: { zh: "模拟结果很容易偷看到未来的数据，或者自己给自己打分。", en: "Simulations easily peek at future data, or end up grading themselves." },
    method: { zh: "只读切点之前的历史；生成和评测是两个独立模块，评测在 evaluation/ 子目录。", en: "Only history before the cutoff is readable; generation and evaluation are separate modules, with evaluation under evaluation/." },
    result: { zh: "Amazon 乐器数据上完成了按时间切点的基线重建。", en: "A time-cutoff baseline rebuilt on Amazon Musical Instruments data." },
    limit: { zh: "本地模型训练和完整评测还在进行；生成到评测的管线还没接通。", en: "Local model training and full evaluation are still under way; generation is not yet wired into evaluation." }
  },
  {
    id: "openchamber-application-hud",
    name: { zh: "OpenChamber Application HUD", en: "OpenChamber Application HUD" },
    type: "ai", status: "done", workflow: true,
    demo: "https://simonshi-stu.github.io/openchamber-application-hud/",
    repo: "https://github.com/simonshi-stu/openchamber-application-hud",
    one: {
      zh: "一个 Windows 悬浮面板，控制本地的任务队列，并把消息转给已有的代理会话。",
      en: "A Windows heads-up panel that controls a local task queue and relays messages to existing agent sessions."
    },
    skills: { zh: ["本地服务", "队列与状态机", "扩展开发"], en: ["Local services", "Queues and state machines", "Extension development"] },
    problem: { zh: "代理在后台跑，人不知道它排到哪了，也插不上话。", en: "Agents run in the background; you cannot see the queue or step in." },
    method: { zh: "独立面板显示进度，支持开始、暂停、恢复和调整优先级。", en: "A standalone panel shows progress and supports start, pause, resume and reprioritise." },
    result: { zh: "v0.6.0 已发布：批量分发、多会话总览、本地投递台账，CI 通过。", en: "v0.6.0 released: batch dispatch, multi-session overview and a local application ledger; CI passing." },
    limit: { zh: "不代登录、不代点最终提交；真实网站上的完整流程未验证。", en: "No logging in or final submission on your behalf; end-to-end use on real sites is unverified." }
  },
  {
    id: "agent-evolution",
    name: { zh: "Agent 演进：从 ELIZA 到记忆反思", en: "Agent Evolution: ELIZA to Memory and Reflection" },
    type: "ai", status: "done", workflow: false,
    repo: "https://github.com/simonshi-stu/agent-evolution",
    one: {
      zh: "同一个仓库里看对话程序怎么一步步变成 Agent：规则 ELIZA → ReAct 旅行助手 → 带记忆和反思的 Agent。",
      en: "One repo showing how a chat program becomes an agent: rule-based ELIZA → ReAct travel assistant → an agent with memory and reflection."
    },
    skills: { zh: ["ReAct", "工具调用", "记忆与反思"], en: ["ReAct", "Tool calling", "Memory and reflection"] },
    problem: { zh: "Agent 的概念很多，很难看清每一步到底多了什么能力。", en: "Agent concepts pile up; it is hard to see what each step actually adds." },
    method: { zh: "三个阶段放在一起，每个阶段写清楚新增的能力和做不到的事；用假的模型客户端离线测试。", en: "Three stages side by side, each stating what it adds and what it still can't do; tested offline with a fake model client." },
    result: { zh: "32 项离线测试，CI 覆盖 Linux 和 Windows。", en: "32 offline tests; CI on Linux and Windows." },
    limit: { zh: "第 2、3 阶段需要模型和搜索接口的 Key，测试里只用假客户端。", en: "Stages 2 and 3 need model and search API keys; the tests use a fake client only." }
  },
  {
    id: "commerce-ledger",
    name: { zh: "Commerce Ledger", en: "Commerce Ledger" },
    type: "system", status: "done", workflow: false,
    repo: "https://github.com/simonshi-stu/commerce-ledger",
    one: {
      zh: "商品、库存和订单的后端，处理秒杀限购、支付回调、部分退款和高并发重试。",
      en: "A product, inventory and order backend that handles flash-sale limits, payment webhooks, partial refunds and retry storms."
    },
    skills: { zh: ["FastAPI", "事务与幂等", "Outbox", "限流"], en: ["FastAPI", "Transactions and idempotency", "Outbox", "Rate limiting"] },
    problem: {
      zh: "秒杀时同一个人反复下单，支付回调重复、乱序或迟到，退款调用超时，下游重复收到事件：库存、金额和流水都不能错。",
      en: "During a flash sale one customer submits again and again; payment callbacks repeat, arrive out of order or late; refund calls time out; downstream sees events twice. Stock, money and ledger must still agree."
    },
    method: {
      zh: "限购计数用条件更新；回调验签并按状态判断；退款先记“处理中”、在事务外调支付方，超时不算失败；事件随业务同一事务写入 outbox，下游去重；令牌桶限流，过载返回 503 并要求同键重试。",
      en: "Purchase limits use conditional updates; webhooks are signed and judged against order state; refunds are recorded as pending and the provider is called outside the transaction, so a timeout is not a failure; events go into an outbox in the same transaction and are deduplicated downstream; a token bucket and a write bulkhead return 429/503 with Retry-After."
    },
    result: {
      zh: "222 项测试通过；压测里秒杀、重试风暴和回调风暴都没有超卖、重复扣款或重复退款，CI 每次都跑。",
      en: "222 tests passing; in the load test, flash-sale, retry-storm and webhook-storm runs show no overselling, double charges or double refunds. CI runs it on every push."
    },
    limit: { zh: "支付方是模拟的；数据库是 SQLite，PostgreSQL 还没实测。", en: "The payment provider is simulated; the database is SQLite, not yet tested on PostgreSQL." }
  },
  {
    id: "hotel-reservation-lab",
    name: { zh: "酒店预订后端", en: "Hotel Reservation Lab" },
    type: "system", status: "done", workflow: false,
    repo: "https://github.com/simonshi-stu/hotel-reservation-lab",
    one: {
      zh: "酒店分房与预订后端：改期、取消费、no-show、OTA 渠道消息，几个服务进程共用一个数据库也不重复订房。",
      en: "A hotel allocation and booking backend: date changes, cancellation fees, no-shows and OTA channel messages, with several server processes sharing one database and never double-booking."
    },
    skills: { zh: ["并发预订", "Idempotency-Key", "乱序消息", "多进程压测"], en: ["Concurrent booking", "Idempotency-Key", "Out-of-order messages", "Multi-process load test"] },
    problem: {
      zh: "改期时新日期没房，原来的房不能丢；OTA 消息重复、乱序到达；负载均衡把同一个请求的重试发到不同进程，进程内的锁不起作用。",
      en: "A date change must not lose the original room when the new dates are full; OTA messages repeat and arrive out of order; a load balancer sends retries of one request to different processes, where an in-process lock protects nothing."
    },
    method: {
      zh: "改期在一个事务里先退后订，失败整体回滚；渠道消息按版本号处理，先到的修改返回 425 等重发；幂等键在数据库里加租约，处理中返回 409，订单号由键推出。",
      en: "A date change releases and rebooks in one transaction and rolls back on failure; channel messages are applied by revision, and an early modify gets 425 until redelivered; idempotency keys are leased in the database, return 409 while in progress, and the booking ID is derived from the key."
    },
    result: {
      zh: "3 个进程压测：300 人抢 38 间房正好订满 38 间；同一个请求发 300 次只生成 1 单；442 条乱序渠道消息全部收敛到最新版本；147 项测试通过。",
      en: "Three-process load test: 300 guests for 38 rooms book exactly 38; one request sent 300 times creates one booking; 442 shuffled channel messages all converge to the latest revision. 147 tests passing."
    },
    limit: { zh: "合成数据，费用规则和渠道消息格式是模拟的；SQLite 只有一个写者，尾部延迟到秒级。", en: "Synthetic data; fee rules and the channel message format are simulated. SQLite allows one writer, so tail latency reaches seconds." }
  },
  {
    id: "neetcode-gpt",
    name: { zh: "从零写 GPT", en: "GPT from Scratch" },
    type: "ai", status: "done", workflow: false,
    repo: "https://github.com/simonshi-stu/neetcode-gpt",
    one: {
      zh: "从梯度下降一路写到能训练、能生成的 GPT。",
      en: "From gradient descent up to a GPT that trains and generates text."
    },
    skills: { zh: ["PyTorch", "注意力机制", "分词器"], en: ["PyTorch", "Attention", "Tokenizers"] },
    problem: { zh: "会调用模型，但说不清里面每一层在做什么。", en: "Calling a model is easy; explaining each layer inside it is not." },
    method: { zh: "跟着 NeetCode 机器学习课逐题实现，再拼成一个完整项目。", en: "Each part implemented through the NeetCode ML course, then assembled into one project." },
    result: { zh: "包含 BPE 分词、多头注意力、KV-Cache 和分组查询注意力。", en: "Includes a BPE tokenizer, multi-head attention, KV-cache and grouped-query attention." },
    limit: { zh: "课程规模的小模型。", en: "A small, course-scale model." }
  },
  {
    id: "ecommerce-agent",
    name: { zh: "个人商家内容助手", en: "Merchant Content Assistant" },
    type: "ai", status: "done", workflow: true, private: true,
    one: {
      zh: "为个人商家生成多平台宣发文案，带规则校验和人工复核。",
      en: "Drafts multi-platform listing copy for solo merchants, with rule checks and human review."
    },
    skills: { zh: ["结构化提示词", "规则校验", "Node.js"], en: ["Structured prompts", "Rule validation", "Node.js"] },
    problem: { zh: "同一件商品要给每个平台各写一版，还不能违规。", en: "One product needs a different version per platform, and none may break the rules." },
    method: { zh: "提示词结构化，生成后先过规则，再交给人看。", en: "Structured prompts; output passes rule checks before a person sees it." },
    result: { zh: "可运行的原型。", en: "A working prototype." },
    limit: { zh: "视频部分只产出策划稿，不生成视频。", en: "The video part produces plans only, not video." }
  },
  {
    id: "tradeops-agent",
    name: { zh: "TradeOps Agent", en: "TradeOps Agent" },
    type: "ai", status: "building", workflow: true, private: true,
    one: {
      zh: "LangGraph + MCP + RAG 的代理骨架，带评测工具。",
      en: "An agent scaffold on LangGraph, MCP and RAG, with an evaluation harness."
    },
    skills: { zh: ["LangGraph", "MCP", "评测工具"], en: ["LangGraph", "MCP", "Evaluation harness"] }
  },
  {
    id: "model-council",
    name: { zh: "Model Council", en: "Model Council" },
    type: "ai", status: "building", workflow: true, private: true,
    one: {
      zh: "多个模型分别作答、互相评议的架构，带 OpenChamber 扩展。",
      en: "A multi-model deliberation architecture, with an OpenChamber extension."
    },
    skills: { zh: ["多模型协作", "扩展开发"], en: ["Multi-model collaboration", "Extension development"] }
  },
  {
    id: "causal-inference-playbook",
    name: { zh: "因果推断实战手册", en: "Causal Inference Playbook" },
    type: "data", status: "live", workflow: false,
    demo: "https://simonshi-stu.github.io/causal-inference-playbook/",
    repo: "https://github.com/simonshi-stu/causal-inference-playbook",
    one: {
      zh: "用双重差分、倾向得分匹配、断点回归回答三个没法做随机实验的业务问题，每个估计都和真实答案对账。",
      en: "Difference-in-differences, propensity score matching and regression discontinuity on three business questions that cannot be A/B tested, each estimate checked against a known answer."
    },
    skills: { zh: ["双重差分 DiD", "倾向得分匹配 PSM", "断点回归 RDD", "statsmodels"], en: ["Difference-in-differences", "Propensity score matching", "Regression discontinuity", "statsmodels"] },
    problem: { zh: "直接比报表数字，会把效果高估 2 到 7 倍。", en: "Comparing raw report numbers overstates the effect by 2x to 7x." },
    method: { zh: "模拟数据里埋好真实效应和常见的坑，再把同一套代码搬到三份经典公开数据上复核。", en: "Simulated data carries a known effect and common traps; the same code is then rerun on three classic public datasets." },
    result: { zh: "三个估计的 95% 区间都覆盖真值；公开数据上与 Card-Krueger 论文和 rdrobust 的结果一致。", en: "All three 95% intervals cover the true effect; on public data the results match the Card-Krueger paper and rdrobust." },
    limit: { zh: "业务数据是模拟的；匹配的标准误用了简化算法，交错上线的 DiD 没有覆盖。", en: "The business data is simulated; matching uses a simplified standard error, and staggered-rollout DiD is not covered." }
  },
  {
    id: "university-retention",
    name: { zh: "UIUC 课程数据看板", en: "UIUC Course Data Dashboard" },
    type: "data", status: "done", workflow: false,
    repo: "https://github.com/simonshi-stu/University-Assistant-Retention",
    one: {
      zh: "可复现的课程数据分析：选课需求、退课比例和按时间留出的预测。",
      en: "Reproducible course-data analysis: enrolment demand, withdrawal rates and time-held-out forecasts."
    },
    skills: { zh: ["时间留出评估", "数据质量报告", "可复现分析"], en: ["Time-based holdout", "Data-quality reports", "Reproducible analysis"] },
    problem: { zh: "课程数据口径不一，随机划分会高估预测效果。", en: "Course data is inconsistent, and random splits overstate forecast quality." },
    method: { zh: "按时间留出评估，并把数据质量问题单独成报告。", en: "Evaluation holds out by time, and data-quality issues get their own report." },
    result: { zh: "一个带限制说明的分析看板。", en: "An analysis dashboard that states its own limitations." },
    limit: { zh: "退课只能用代理指标近似。", en: "Withdrawals are approximated with a proxy measure." }
  },
  {
    id: "order-refund-lakehouse",
    name: { zh: "订单与退款数据湖", en: "Order & Refund Lakehouse" },
    type: "data", status: "done", workflow: true,
    repo: "https://github.com/simonshi-stu/order-refund-lakehouse",
    one: {
      zh: "把订单、退款和酒店事件从原始文件加工成可对账的日报，能在本机完整复跑。",
      en: "Turns order, refund and hotel events from raw files into reconcilable daily reports, fully reproducible on a laptop."
    },
    skills: { zh: ["DuckDB", "Parquet 分区", "幂等去重", "原子发布与回滚"], en: ["DuckDB", "Parquet partitions", "Idempotent dedup", "Atomic publish and rollback"] },
    problem: { zh: "重复投递、迟到的退款和跨时区时间，都会让日报悄悄算错。", en: "Duplicate deliveries, late refunds and cross-timezone timestamps all quietly corrupt a daily report." },
    method: { zh: "按事件 ID 去重，按发生日记账；先写暂存版本，质量检查通过才切换。", en: "Dedup by event ID, book by event date; write to staging and switch only after quality checks pass." },
    result: { zh: "19 项验收里 17 项通过、0 项失败；按订单号去重的错误做法会被验收抓出来。CI 覆盖 Linux 和 Windows。", en: "17 of 19 acceptance checks pass with none failing; the wrong order-ID dedup is caught by the checks. CI on Linux and Windows." },
    limit: { zh: "Kafka、Spark、S3 没有实测；真实 PostgreSQL outbox 需另配。", en: "Kafka, Spark and S3 untested; the real PostgreSQL outbox needs separate setup." }
  },
  {
    id: "geology",
    name: { zh: "测井岩性分类复现", en: "Well-Log Lithology Reproduction" },
    type: "research", status: "done", workflow: false, private: true,
    one: {
      zh: "在公开测井数据上复现岩性分类，带可重跑的基准脚本。",
      en: "Reproduces lithology classification on public well-log data, with a rerunnable benchmark."
    },
    skills: { zh: ["分组划分", "类别不平衡", "基线比较"], en: ["Grouped splits", "Class imbalance", "Baseline comparison"] }
  },
  {
    id: "nyc-taxi-lakehouse",
    name: { zh: "纽约出租车数据湖仓", en: "NYC Taxi Lakehouse" },
    type: "data", status: "done", workflow: false, private: true,
    one: {
      zh: "纽约黄色出租车公开数据的湖仓和夜间运营分析。",
      en: "A lakehouse over public NYC yellow-taxi data, with night-operations analysis."
    },
    skills: { zh: ["数据湖仓", "运营分析"], en: ["Lakehouse", "Operations analytics"] }
  },
  {
    id: "disney-planner",
    name: { zh: "迪士尼双园区行程数据", en: "Disney Two-Park Itinerary Data" },
    type: "data", status: "building", workflow: true, private: true,
    one: {
      zh: "采集加州迪士尼排队数据，统一项目身份，出数据质量报告。",
      en: "Collects California Disney queue data, maps attractions to one identity, and reports data quality."
    },
    skills: { zh: ["数据采集", "身份映射", "数据质量"], en: ["Data collection", "Identity mapping", "Data quality"] }
  }
];

window.RULES = [
  {
    h: { zh: "生成的一方不给自己打分", en: "Whoever generates does not grade" },
    p: {
      zh: "用户模拟项目里，生成和评测是两个独立仓库。知识卡项目里，执行和验收是两个不同的模型。",
      en: "In the user-simulation work, generation and evaluation are separate repos. For the knowledge cards, drafting and review use different models."
    }
  },
  {
    h: { zh: "调参和报数用两份题", en: "Tune on one set, report on another" },
    p: {
      zh: "评测题分成两份，在一份上调参数，在另一份上报最终数字。",
      en: "Evaluation questions are split in two: one for tuning, the other for the final numbers."
    }
  },
  {
    h: { zh: "每次交接写三件事", en: "Every handoff states three things" },
    p: {
      zh: "做完了什么、没做什么、哪些没验证。所以这里每个作品都有“边界”一栏。",
      en: "What is done, what is not, and what is unverified. That is why every project here has a “limits” line."
    }
  }
];

window.PATH = [
  { when: "2020 – 2024", tag: "UIUC", zh: "UIUC，数学与计算机、统计。", en: "UIUC: Mathematics & Computer Science, and Statistics." },
  { when: "2025 – 2026", tag: "UCLA", zh: "UCLA，数据科学。", en: "UCLA: Data Science." },
  { when: "2026-08", tag: "ELIZA", zh: "写第一批代理：ELIZA 和一个旅行助手。", en: "First agents: ELIZA and a travel assistant.", link: "https://github.com/simonshi-stu/Simple_ELIZA" },
  { when: "2026-09", tag: "GPT", zh: "从零写 GPT，弄清模型里面每一层。", en: "GPT from scratch, to understand every layer inside.", ref: "neetcode-gpt" },
  { when: "2026-10", tag: "SIM", zh: "用户模拟研究：学会防评测泄漏，把生成和评测分开。", en: "User-simulation research: guarding against evaluation leakage, splitting generation from evaluation.", ref: "llm-user-simulation-agent" },
  { when: "2026-11", tag: "DB", zh: "补后端：事务、幂等、恢复。学完做成了数据库实验室和算法图解两个站。", en: "Backend fundamentals: transactions, idempotency, recovery. Turned into the database lab and the algorithm guide.", ref: "database-learning-lab" },
  { when: "2026-12", tag: "RAG", zh: "AI 学习站上线；开始亲手写 RAG 和 SQL Agent。", en: "AI study site goes live; building RAG and a SQL agent by hand.", ref: "ai-apps" }
];

// 有真实截图的项目（node tools/shots.mjs 重新抓取）
window.SHOTS = ["huawei-ai-exam-notes", "database-learning-lab", "leetcode-hot100-visual-guide", "openchamber-application-hud", "order-ops-agent", "causal-inference-playbook"];

// 首屏流水线下面的四个计数
window.RUN_STATS = [
  { n: 32, zh: "场机考", en: "exam sessions" },
  { n: 639, zh: "道题", en: "questions" },
  { n: 137, zh: "张知识卡", en: "cards" },
  { n: 0, zh: "自检错误", en: "check errors" }
];
