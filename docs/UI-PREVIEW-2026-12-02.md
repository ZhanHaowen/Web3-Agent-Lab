# AgentPayTrace 界面预览与验证记录

日期：2026-12-02。基于 Web3 Agent Lab V0.18.3 的本地 UI 改造；版本号保持不变，未发布新版本或推送 GitHub。

后续发布说明：这份记录保留当时 V0.18.3 UI 候选的版本与测试身份。本次界面改造已纳入 V0.19.0 发布准备，更新内容见 [V0.19.0 更新说明](V0.19.0-RELEASE-NOTES.md)；新版本重新构建后的结果见 [V0.19.0 测试报告](V0.19.0-TEST-REPORT.md)，不以本页历史计数替代。

## 查看方式

- 当前本机首页：<http://127.0.0.1:4383/>
- 实验工作台：<http://127.0.0.1:4383/index.html#experiment>
- 档案与回放：<http://127.0.0.1:4383/index.html#archive>
- 停止预览进程或重启电脑后，需要按原平台启动方式重新启动；默认端口仍由 LAB_PORT 配置决定。

## 改造内容

1. 首页：AgentPayTrace 品牌、浮动导航、居中主标题、程序绘制的球面节点网络、青绿与琥珀色光晕；按钮直接进入真实工作台。背景为装饰性动效，不表示实际交易流量。
2. 工作台：深石墨底色、金色主要操作、青绿色证据标识，统一字体、表单、状态标签、轨迹图与原始数据面板。
3. 导航：单 Agent、独立 Agent、双 Agent 交易、服务购买、预算与授权、支付隐私、测试网、BNB SDK 和本地模型采用统一入口；手机提供可折叠菜单。
4. 兼容性：首页 `/` 改为展示页，原工作台保留在 `/index.html`。原 `/#experiment`、`/#environment`、`/#archive`、`/#help` 自动跳转到相应工作台标签。
5. 可访问性：键盘焦点、当前导航标识、隐藏侧栏不可聚焦、Escape 关闭菜单；背景最多 30fps、DPR 不超过 1.5，离开标签页停止绘制，支持暂停及系统减少动态效果偏好。

没有更改合约、金额换算、报价绑定、交易恢复、结果检查和原始记录格式。静态服务器仅增加明确的首页及样式脚本白名单，未开放任意文件目录。离线攻击者观察器保留 `connect-src 'none'`，不载入在线工作台导航。

设计参考：[BNB Chain](https://www.bnbchain.org/en) 的暗色与操作色层次、[TRON](https://trondao.org/) 的大幅网络主视觉。采用本平台品牌与本地绘制素材，不使用其标志或合作伙伴背书。

## 实际验证

| 验证范围 | 结果与证据 |
| --- | --- |
| 自动化回归 | `node --test tests/*.test.mjs`：317 / 317 通过，失败、跳过均为 0，约 69 秒 |
| 构建完整性 | `node dist/cli.mjs doctor`：802 个文件通过，integrityValid=true |
| 工作台 GUI | 14 项通过：真实 Anvil 查询、转账、授权、兑换、兑换后存入；工具/交易前暂停恢复；快照/出块/恢复；独立检查；图 JSON/GraphML/轨迹/实验包导出；节点点击/缩放；档案筛选与离线回放 |
| 扩展 GUI | 3 项通过：两个独立 Agent 进程完成原子交易（4 笔交易）；x402 本地采购与公私实验包分别导出；公开包在离线观察器打开 |
| 页面与导航 | 11 页 × 桌面/手机 22 个视图通过，旧书签兼容；最终检查无 JavaScript 或 CSP 异常，无整页横向溢出 |
| 首页专项 | 390、1440、1600、1920px 检查；动画实际变帧、暂停后像素不变、减少动态效果默认静止均通过 |

测试环境为 Windows、Node 24.19.0、Edge 158.0.4370.45、隔离 Anvil。业务演示使用脚本基线，界面明确标注；本轮未执行真实模型调用或公开测试网写交易，不代表 macOS 原生运行、全部协议互操作或公网 RPC 可用性验证。

测试中发现并修复了新品牌节点造成的首页初始化中断、预算页移动菜单被旧 CSS 隐藏、浅色遗留面板与 SVG 低对比度、复选框宽度以及导航状态同步问题。首次测试还发现修改期间构建清单与源文件不一致；最终冻结源文件、重建后重新执行全部 317 项测试及完整性检查通过。

## 真实截图与录屏

全部保存在 `artifacts/ui-preview-20261202/`，不含用户原有实验目录：

- `final/00-agentpaytrace-home.png`：真实运行首页。
- `final/agentpaytrace-home-real.mp4`：真实浏览器录屏，12 秒，1600×1050；未生成或合成页面视频。
- `final/01-workbench-real-run.png`：真实兑换后存入运行的成功记录。
- `final/03-provenance-graph.png`：该运行的完整溯源关系图。
- `extended/06-independent-agent-trade.png`：真实双进程成交结果。
- `extended/08-x402-research-real-run.png`：真实本地 x402 采购记录。
- `final/gui-smoke-results.json`、`extended/extended-gui-results.json`、`final/layout-final-results.json`、`final/home-motion-results.json`：结构化验证结果。
- `unit-tests-final.log`：317 项最终回归日志。首次施工中失败记录保留在同目录，不能代替最终结果。

源码主要位于 `public/home.*`、`public/design-system.css`、`public/workspace-shell.js`，各 HTML 接入共享样式。运行逻辑保持原实现。当前预览数据目录为 `artifacts/ui-preview-20261202/data`，与用户正式实验数据隔离。
