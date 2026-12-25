---
version: 3.3.1
name: procurement-bitable-builder
label: 采购管理多维表格搭建
author: liucaiwei
copyright: © 2026 liucaiwei
description: 不用于起草合同文本。为采购管理场景搭建飞书多维表格系统，含 Excel 迁移、采购月报/报表、库存预警公式。先用 3 问定位基础版、标准版或完整版，再按需读取表模板、公式、自动化、仪表盘、数据迁移和质量排错文件；行业定制、经营分析、跨平台迁移、双语字段和高级采购方法作为可选包，仅在场景明确命中时加载。适用于供应商管理、请购、采购订单、合同、到货检验、对账结算、绩效、库存预警、降本追踪和 SRM 系统搭建；不用于起草合同文本。关键词：多维表格、采购管理、SRM、供应商管理、采购订单、合同管理、对账结算、库存预警、降本、数据迁移、仪表盘、自动化。
---

# 采购管理多维表格搭建

目标：在飞书多维表格中搭建可运行、可维护、可验收的采购管理系统。先确定范围，再读对应文件；不要默认加载全部 references，更不要一开始就推荐全部 23 类表。

## 适用与不适用

适用：

- 从 0 搭建采购台账或 SRM 系统
- 从 Excel 迁移到飞书多维表格
- 配置采购公式、自动化、智能体和仪表盘
- 优化已有采购表结构、权限、关联和数据质量

不适用：

- 起草合同文本或提供法律意见
- 代替企业审批、付款或供应商准入决策
- 未经确认直接删除、覆盖或批量修改用户数据

## 3 问定位

开始前只问必要问题；用户已说明的信息不要重复问。

1. **行业与业务类型？** 通用制造 / 化妆品 OEM / 电子制造 / 食品饮料 / 医疗器械 / 贸易电商 / 其他
2. **当前阶段？** 从 0 搭建 / Excel 迁移 / 已有部分表需补齐 / 全面升级
3. **优先解决什么？** 供应商管理 / 订单管控 / 合同与对账 / 库存预警 / 降本追踪 / 风险合规

根据回答选择一档方案，并说明为什么。用户只要求单项能力时，直接进入对应文件，不强行推完整系统。

## 三档方案

### 基础版：先跑起来

适合第一次替代 Excel、先统一台账和提醒的团队。

核心表：

1. 供应商档案表
2. 请购需求单
3. 采购订单台账
4. 合同管理台账
5. 到货明细表
6. 对账发票结算台账

配套：合同到期提醒、订单状态视图、采购运营看板。

### 标准版：流程闭环

在基础版上增加：

7. 物料分类管理台账
8. 到货异常台账
9. 供应商绩效评定表
10. 库存预警管理表
11. 降本追踪表
12. 风险问题台账

配套：库存预警、到货异常通知、对账差异提醒、资质到期提醒、绩效汇总、降本看板。

### 完整版：数据驱动

在标准版上按需增加：

- 品类策略管理表
- 需求预测表
- 应付账款预测视图或台账
- 委外订单台账（有委外业务才启用）
- 风险评估矩阵（作为风险台账的评估扩展）
- 管理驾驶舱与专项看板

高级插件不属于默认完整版：ESG、谈判管理、合规检查、供应商协同创新、人员能力评估、采购进度 PMP、海外供应商扩展字段。只有用户明确需要时才启用。

## 搭建流程

1. **定范围**：确认档位、表清单、负责人、权限边界和验收标准。
2. **建主数据**：先建供应商、物料等基础表，再建订单、合同、到货、对账等业务表。
3. **配字段与关联**：状态用单选，人/部门用人员字段，跨表引用用关联字段，金额用货币字段，日期计算用公式字段。
4. **配公式**：只从 [references/formulas.md](references/formulas.md) 取公式；先建前置字段，再粘贴公式，并核对字段类型。
5. **配自动化**：从 [references/automations-agents.md](references/automations-agents.md) 选择触发器；批量导入前先关闭自动化。
6. **做仪表盘**：从 [references/dashboards.md](references/dashboards.md) 选择与角色匹配的看板，不为展示而堆组件。
7. **迁移与验收**：Excel 迁移读 [references/data-migration.md](references/data-migration.md)；上线前读 [references/quality-troubleshooting.md](references/quality-troubleshooting.md) 并运行校验脚本。

## 文件路由

| 用户意图 | 必读文件 | 按需文件 |
|---|---|---|
| 从零搭建 | [core-tables.md](references/core-tables.md) | [formulas.md](references/formulas.md) |
| Excel 迁移 | [data-migration.md](references/data-migration.md) | [core-tables.md](references/core-tables.md) |
| 配公式 | [formulas.md](references/formulas.md) | [quality-troubleshooting.md](references/quality-troubleshooting.md) |
| 配自动化/智能体/插件 | [automations-agents.md](references/automations-agents.md) | [formulas.md](references/formulas.md) |
| 做仪表盘 | [dashboards.md](references/dashboards.md) | [packs/analytics-benchmarks.md](references/packs/analytics-benchmarks.md) |
| 上线检查/排错 | [quality-troubleshooting.md](references/quality-troubleshooting.md) | [formulas.md](references/formulas.md) |
| 化妆品 OEM 定制 | [packs/industry-cosmetics-oem.md](references/packs/industry-cosmetics-oem.md) | [core-tables.md](references/core-tables.md) |
| 其他行业定制 | [packs/industry-other.md](references/packs/industry-other.md) | [core-tables.md](references/core-tables.md) |
| 查指标基准/KPI 目标 | [packs/analytics-benchmarks.md](references/packs/analytics-benchmarks.md) | [dashboards.md](references/dashboards.md) |
| 写采购报告 | [packs/analytics-reports.md](references/packs/analytics-reports.md) | [dashboards.md](references/dashboards.md) |
| 价值自测/ROI | [packs/analytics-value.md](references/packs/analytics-value.md) | [packs/analytics-benchmarks.md](references/packs/analytics-benchmarks.md) |
| 非飞书平台/迁移评估 | [packs/platform-migration.md](references/packs/platform-migration.md) | [data-migration.md](references/data-migration.md) |
| 海外供应商/双语字段 | [packs/bilingual-fields.md](references/packs/bilingual-fields.md) | [core-tables.md](references/core-tables.md) |
| SCMP/CPPM/高级采购/ESG/谈判/合规 | [packs/advanced-procurement.md](references/packs/advanced-procurement.md) | [packs/advanced-formulas.md](references/packs/advanced-formulas.md)、[core-tables.md](references/core-tables.md) |

## 硬约束

- **主数据只维护一处**：供应商、物料、合同等基础信息不要在多张表重复手工录入；其他表用关联或查找引用。
- **两套等级勿混淆**：供应商等级按供应占比/战略重要性判定；绩效评定等级按季度加权总分判定。字母相同，口径不同。
- **公式口径统一**：百分比默认用 0–100 数字口径；除法必须处理分母为 0；日期预警先判断是否已过期。
- **自动化不删数据**：只标记状态、提醒或生成待办；涉及金额、审批、付款、删除的动作必须保留人工确认。
- **导入先备份**：迁移前备份原数据、关闭自动化，分批导入基础表、业务表、明细表，导入后重建关联并校验。
- **权限最小化**：数据源表限制编辑；敏感金额、银行账号、合同附件按角色控制可见范围。
- **不默认全量搭建**：没有明确需求时，不推荐 ESG、谈判、合规、人员能力、PMP 等高级模块。
- **不编造基准**：行业基准必须说明来源、年份和适用范围；来源不清时标注为经验参考，不当作行业标准。

## 验收标准

交付前至少确认：

- 表清单与所选档位一致，没有无故增加高级表。
- 主数据、关联字段和编号规则一致，无重复维护。
- 核心公式已用样例复算，边界情况不报错。
- 自动化触发条件、接收人和人工确认节点明确。
- 仪表盘数据源、筛选条件和指标口径一致。
- 权限、附件和敏感字段可见范围已检查。
- 运行 `bash scripts/test.sh`，公式与内部链接校验全部通过。

## 公式校验

修改公式、表模板或文件结构后运行：

```bash
bash scripts/test.sh
```

校验包括基线复算、边界测试、跨文档一致性和内部链接检查。任一失败时先修复再交付，不要绕过校验。

## 版本

当前版本 v3.3.1（基准可信度、商业化包装与实测包）。历史版本见 [CHANGELOG.md](CHANGELOG.md)。
