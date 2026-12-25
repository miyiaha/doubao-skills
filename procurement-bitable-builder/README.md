# 采购多维表格搭建 Skill

版本：v3.3.0（基准可信度、商业化包装与实测包） | 作者：liucaiwei

## 这是什么

一个采购管理多维表格搭建 Skill。先用 3 问定位基础版、标准版或完整版，再按需读取核心文件；高级采购、行业定制、经营分析、跨平台迁移和双语字段作为可选包，仅在场景明确命中时加载。

## 适合谁 / 不适合谁

适合：采购台账还在 Excel 里、需要供应商/订单/合同/到货/对账统一管理，并逐步做绩效、库存、降本和驾驶舱的团队。

不适合：只想起草合同文本、要法律意见，或期望技能替代企业审批、付款、供应商准入决策的用户。

## 三档方案

| 档位 | 适合谁 | 核心范围 |
|---|---|---|
| 基础版 | 第一次替代 Excel | 供应商、请购、订单、合同、到货、对账 6 张核心表 |
| 标准版 | 需要流程闭环 | 基础版 + 物料、异常、绩效、库存、降本、风险 |
| 完整版 | 需要数据驱动 | 标准版 + 品类、预测、应付、委外、风险评估和驾驶舱 |

ESG、谈判、合规、供应商协同创新、人员能力、PMP 和海外供应商字段属于高级插件，不默认搭建。

## 目录结构

```text
procurement-bitable-builder/
├── SKILL.md
├── README.md
├── PRODUCT.md
├── LICENSE.md
├── CHANGELOG.md
├── validation/
│   ├── feishu-validation.md
│   └── sample-data/
├── references/
│   ├── core-tables.md
│   ├── formulas.md
│   ├── automations-agents.md
│   ├── dashboards.md
│   ├── data-migration.md
│   ├── quality-troubleshooting.md
│   └── packs/
│       ├── advanced-procurement.md
│       ├── advanced-formulas.md
│       ├── analytics-reporting.md（索引）
│       ├── analytics-benchmarks.md
│       ├── analytics-reports.md
│       ├── analytics-value.md
│       ├── bilingual-fields.md
│       ├── industry-cosmetics-oem.md
│       ├── industry-other.md
│       └── platform-migration.md
└── scripts/
    ├── verify_formulas.mjs
    ├── verify_links.mjs
    └── test.sh
```

## 质量保证

运行校验：

```bash
bash scripts/test.sh
```

校验包括公式基线复算、边界测试、跨文档一致性、内部链接和结构/路由回归检查。

## 安装与使用

1. 下载本目录。
2. 在支持 Skill 的工作环境中导入。
3. 描述行业、当前阶段和优先问题，Skill 会先推荐基础版、标准版或完整版，再按需读取对应文件。

## 交付边界与版权

交付的是表结构、字段、公式、自动化、仪表盘和验收方法，不承诺具体降本率或绩效改善。基准数值未注明来源时为经验参考。版权与使用范围见 [LICENSE.md](LICENSE.md)，产品说明见 [PRODUCT.md](PRODUCT.md)。

## 版本历史

见 [CHANGELOG.md](CHANGELOG.md)。

## 作者

liucaiwei
