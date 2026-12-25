# 中英双语与海外供应商字段包

> 可选包：仅在有海外供应商、国际化团队或需要中英字段对照时读取。

## 供应商档案表 — 中英双语版本
> 适用于有海外供应商或国际化采购场景的企业。
### 双语字段对照
| 中文字段名 | English Field Name | 字段类型 |
|-----------|-------------------|---------|
| 供应商编码 | Supplier Code | 自动编号 |
| 供应商名称 | Supplier Name | 文本 |
| 供应商简称 | Short Name | 文本 |
| 统一社会信用代码 | USCC / Tax ID | 文本 |
| 供应商类型 | Supplier Type | 单选 |
| 供应品类 | Supply Category | 多选 |
| 联系人 | Contact Person | 文本 |
| 联系电话 | Phone Number | 电话号码 |
| 联系邮箱 | Email | 邮箱 |
| 注册地址 | Registered Address | 地址 |
| 合作状态 | Cooperation Status | 单选 |
| 供应商等级 | Supplier Rating | 单选 |
| 卡拉杰克象限 | Kraljic Quadrant | 单选 |
### 单选字段中英文选项值
| 字段 | 中文选项 | English Options |
|------|---------|----------------|
| 供应商类型 | 原料供应商 / 包材供应商 / 代工厂 / 设备商 / 服务商 | Raw Material / Packaging / OEM / Equipment / Service |
| 供应品类 | 原料 / 辅料 / 包材 / 成品代工 / 设备 / MRO / 服务 | Raw Material / Auxiliary / Packaging / Finished Product / Equipment / MRO / Service |
| 合作状态 | 潜在 / 考察中 / 合格 / 合作中 / 暂停 / 淘汰 | Potential / Under Review / Qualified / Active / Suspended / Eliminated |
| 供应商等级 | S战略 / A核心 / B合格 / C备选 / D淘汰 | S-Strategic / A-Core / B-Qualified / C-Backup / D-Eliminated |
| 卡拉杰克象限 | 战略型 / 杠杆型 / 瓶颈型 / 常规型 | Strategic / Leverage / Bottleneck / Routine |
| 纳税人资质 | 一般纳税人 / 小规模纳税人 | General Taxpayer / Small-scale Taxpayer |
| 碳排放等级 | 低 / 中 / 高 / 未评估 | Low / Medium / High / Not Assessed |
### 海外供应商专属字段
适用于有进口采购或海外供应商的场景，在标准供应商档案表基础上新增：
| 字段名 | 字段类型 | 说明 |
|--------|---------|------|
| 国家/地区 | 单选 | 供应商所在国家或地区 |
| 国际贸易条款 | 单选 | CIF / FOB / EXW / DDP / DAP / CIP / FCA / CFR |
| 付款币种 | 单选 | USD / EUR / JPY / GBP / CNY / HKD |
| 信用证要求 | 单选 | 无需 / 即期信用证 / 远期信用证 |
| 起运港口 | 文本 | 供应商所在港口 |
| 目的港口 | 文本 | 到货港口 |
| 进口报关代理 | 文本 | 负责报关的代理公司 |
| HS编码 | 文本 | 海关商品编码 |
| 原产地证 | 单选 | 已提供 / 未提供 / 不适用 |
| 贸易合规状态 | 单选 | 合规 / 待审核 / 受限 / 制裁名单 |
### 多语言模板切换建议
| 场景 | 建议 |
|------|------|
| 纯国内业务 | 使用中文版本 |
| 有海外供应商但团队为中文 | 中文为主 + 关键字段英文备注 |
| 国际化团队 | 使用中英双语版本，字段名同时标注中英文 |
| 纯外资企业 | 使用英文版本，中文作为辅助 |
---

## 5. 中英文字段对照表
### 5.1 供应商档案表
| 中文字段名 | English Field Name | 说明 |
|-----------|-------------------|------|
| 供应商编码 | Supplier Code | SUP-0001 |
| 供应商名称 | Supplier Name | 公司全称 |
| 供应商简称 | Short Name | — |
| 供应商类型 | Supplier Type | Raw Material / Packaging / OEM / Equipment / Service |
| 供应品类 | Supply Category | — |
| 联系人 | Contact Person | — |
| 联系电话 | Phone | — |
| 联系邮箱 | Email | — |
| 注册地址 | Registered Address | — |
| 合作状态 | Cooperation Status | Potential / Under Review / Qualified / Active / Suspended / Eliminated |
| 供应商等级 | Supplier Rating | S-Strategic / A-Core / B-Qualified / C-Backup / D-Eliminated |
| 卡拉杰克象限 | Kraljic Quadrant | Strategic / Leverage / Bottleneck / Routine |
| 环保认证 | Environmental Cert. | ISO 14001 / Green Factory / Carbon Footprint |
| 碳排放等级 | Carbon Level | Low / Medium / High / Not Assessed |
### 5.2 采购订单台账
| 中文字段名 | English Field Name | 说明 |
|-----------|-------------------|------|
| 订单编号 | PO Number | PO-YYYYMMDD-XXX |
| 订单日期 | Order Date | — |
| 供应商 | Supplier | — |
| 物料名称 | Material Name | — |
| 规格型号 | Specification | — |
| 数量 | Quantity | — |
| 单价（含税） | Unit Price (incl. tax) | — |
| 总价（含税） | Total Amount (incl. tax) | — |
| 税率 | Tax Rate | — |
| 计划到货日期 | Planned Delivery Date | — |
| 实际到货日期 | Actual Delivery Date | — |
| 订单状态 | Order Status | Pending / Approved / Ordered / Partial Delivery / Completed / Cancelled |
| 付款条件 | Payment Terms | — |
| 采购员 | Buyer | — |
### 5.3 供应商绩效评定表
| 中文字段名 | English Field Name | 说明 |
|-----------|-------------------|------|
| 评定编号 | Evaluation No. | EVA-YYYY-QX-XXX |
| 评定周期 | Evaluation Period | 如：2026 Q2 |
| 供应商 | Supplier | — |
| 质量得分 | Quality Score | 0-100 |
| 交付得分 | Delivery Score | 0-100 |
| 服务得分 | Service Score | 0-100 |
| 价格得分 | Price Score | 0-100 |
| 加权总分 | Weighted Total Score | — |
| 评定等级 | Rating | S / A / B / C / D |
| 改进建议 | Improvement Suggestion | — |
### 5.4 仪表盘名称对照
| 中文名称 | English Name |
|---------|-------------|
| 采购管理驾驶舱 | Procurement Management Dashboard |
| 采购运营看板 | Procurement Operations Board |
| 降本增效看板 | Cost Reduction & Efficiency Board |
| 供应链风险管理看板 | Supply Chain Risk Management Board |
| ESG可持续采购看板 | ESG Sustainable Procurement Board |
| 品类策略管理看板 | Category Strategy Management Board |
| 供应商绩效看板 | Supplier Performance Board |
| 采购人员能力看板 | Procurement Team Capability Board |
---
