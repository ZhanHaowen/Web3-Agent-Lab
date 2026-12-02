# V0.19.0 公开测试证据

本目录记录 V0.19.0 AgentPayTrace UI Beta 的本地 Windows 验证。测试构建源码摘要为 `b358f582cef70c991a97e28f8d66adae582ec42a43da688157be0d269421fddf`。[GitHub 独立 CI](https://github.com/ZhanHaowen/Web3-Agent-Lab/actions/runs/46851064198)已通过；其[原字节证据与核验说明](ci/README.md)单独归档，没有使用本地结果替代。

| 材料 | 内容与统计层级 |
| --- | --- |
| [全量阶段摘要](full-summary.json) | 26 个执行阶段的时间、退出码和日志哈希，包含 317 个 Node 测试、145 个保留源码测试；这些计数不能相加。 |
| [完整性检查](doctor.json) | 被测版本、源码摘要及 802 个文件的完整性。 |
| [GUI 实际运行](gui-verification.json) / [说明](gui-verification.md) | 27 项检查，含真实本地五任务、独立 Agent、x402、图与离线回放、桌面/手机布局和首页动效。 |
| [补充验证汇总](supplement-verification.json) | 13 项交易恢复及报价绑定、23 项预算约束、1 项 BNB 离线实验。 |
| [恢复专项原摘要](peer-summary.json) | 每项运行状态、交易哈希与清理结果。 |
| [预算约束](budget-results.json) / [BNB 离线实验](bnb-smoke-results.json) | 对应原报告的公开派生副本。 |
| [历史验收补充](legacy-acceptance-summary.json) | 保留 `AT-15: BLOCKED` 与 `NOT_FULLY_ACCEPTED`；阶段退出成功不等于所有历史验收要求均完成。 |
| [研究数据采集](research-dataset-smoke-report.json) | 保留全部 36 个样本，包括失败或未知结果；验证采集及隔离评估流程，不是推断效果结论。 |
| [文件哈希索引](source-index.json) | 本机原始材料与本目录派生副本分别计算 SHA-256。 |

[首页实际截图](home-desktop.png)与[工作台真实运行截图](workbench-real-run.png)来自本版浏览器运行，不是设计稿。

JSON 副本将本机仓库绝对路径转为相对路径，并统一 JSON 格式；真实状态、时间、编号与失败/未知说明保留。索引中的 `sourceSha256` 对应原件，`publishedSha256` 对应公开副本，两者可能不同。报告中引用的 `artifacts/` 原始日志、数据库或实验包没有随这组摘要全部发布，不能将这些路径视为在线下载链接。

没有公开控制令牌、私钥、模型密钥、私有真值数据集或原始私有实验包。图与原始记录的格式保留原实现。GUI 使用脚本基线；接口测试中的模型使用明确标记的协议夹具，不表示真实 LLM 已通过这些任务。本轮没有向公开测试网写入、没有 macOS 真机验证，也没有新 EXE 交付。

原历史 AT-15 缺少双方分别拒绝的完整记录，本版如实保留该覆盖限制。研究数据摘要中的 `testTruthPassed: false` 表示测试真值未传入攻击者，不能解释为测试未通过。

完整范围见 [V0.19.0 测试报告](../../V0.19.0-TEST-REPORT.md)；功能及升级入口见 [更新说明](../../V0.19.0-RELEASE-NOTES.md)。
