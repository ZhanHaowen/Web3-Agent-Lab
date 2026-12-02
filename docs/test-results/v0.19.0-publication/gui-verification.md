# V0.19.0 GUI 与实际运行验证

最终构建：`b358f582cef70c991a97e28f8d66adae582ec42a43da688157be0d269421fddf`。

共 27 项检查，27 项通过，0 项失败。

验证使用 Windows、锁定 Node.js 24.19.0、Microsoft Edge 浏览器与全新隔离 Anvil。Agent 使用界面明示的脚本基线，交易、合约执行、独立检查和导出均为真实本地运行。

| 检查项 | 结果 |
| --- | --- |
| Final V0.19.0 release version verified | 通过 |
| Real isolated server and Anvil initialize through GUI | 通过 |
| Continuous real EVM GUI task: balance | 通过 |
| Continuous real EVM GUI task: transfer | 通过 |
| Continuous real EVM GUI task: approve | 通过 |
| Continuous real EVM GUI task: swap | 通过 |
| Continuous real EVM GUI task: swap_deposit | 通过 |
| Real graph node details, zoom and bundle/JSON/GraphML/trace downloads | 通过 |
| Independent sealed evidence recheck remains successful | 通过 |
| Before-tool and before-transaction pause/resume preserve real authorization | 通过 |
| Snapshot, two real blocks, and restore through GUI | 通过 |
| Archive task filtering, raw input details and saved trajectory replay | 通过 |
| Offline bundle opens graph, displays references and exports without transaction/model POST or graph fetch | 通过 |
| Production pages fit 1600px desktop and 390px mobile | 通过 |
| No browser JavaScript errors or Content Security Policy violations | 通过 |
| Two independently started Agent processes execute a real local atomic trade through GUI | 通过 |
| Real local x402 purchase and separate public/private GUI exports | 通过 |
| Actual exported public trace loads in offline observer GUI | 通过 |
| 11 pages, desktop/mobile, actual assets, responsive navigation | 通过 |
| Four old root hash bookmarks redirect to actual workbench tab | 通过 |
| Landing exposes actual workbench entry | 通过 |
| No JavaScript/CSP errors on final presentation pages | 通过 |
| Landing background renders changing pixels on actual Canvas | 通过 |
| Motion pause freezes rendered pixels; resume restarts the live background | 通过 |
| Reduced-motion preference pauses both live changes and initial page load | 通过 |
| Published rotation coefficient is 1.8 times the previous UI preview | 通过 |
| Public-testnet and local-model return links open the real local experiment workbench | 通过 |

基础任务：查询余额、转账、授权、兑换、兑换后存入；连续模式依次执行。验证工具前/交易前暂停恢复、链快照与出块恢复、图节点点击与缩放、实验包/图 JSON/GraphML/详细轨迹导出、档案过滤、原始输入查看和离线回放。

扩展流程：独立启动两个 Agent 子进程，发布任务并分配角色，完成 4 笔真实本地原子交易；通过 x402 exact 采购并核验独立检查器与真实结算回执；分别导出公开观察者与私有研究包，导入公开包验证观察者页面。

11 个页面分别检查 1600px 和 390px 布局、移动导航和 JavaScript/CSP 错误；4 种旧根路径书签保持可用。

边界：本轮未调用商用模型或本地大模型推理，未向公开测试网写入交易，未重新宣称 macOS 实机验证。保留既有模型、协议和网络兼容性范围。

公开报告不包含控制令牌、密钥、私有原始实验包或本机用户路径。
