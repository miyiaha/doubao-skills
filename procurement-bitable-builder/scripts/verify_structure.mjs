#!/usr/bin/env node
/** verify_structure.mjs — v3.1 结构与路由回归检查。 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(path.join(root, p), "utf8");
let pass = 0, fail = 0;
const fails = [];
function check(name, ok) {
  if (ok) pass++;
  else { fail++; fails.push(name); }
}

// 核心文件与可选包存在
for (const p of [
  "SKILL.md", "README.md", "CHANGELOG.md", "PRODUCT.md", "LICENSE.md",
  "validation/feishu-validation.md", "validation/pilot-kit.md",
  "references/permissions-security.md",
  "references/core-tables.md", "references/formulas.md",
  "references/automations-agents.md", "references/dashboards.md",
  "references/data-migration.md", "references/quality-troubleshooting.md",
  "references/packs/advanced-procurement.md",
  "references/packs/advanced-formulas.md",
  "references/packs/analytics-reporting.md",
  "references/packs/analytics-benchmarks.md",
  "references/packs/analytics-reports.md",
  "references/packs/analytics-value.md",
  "references/packs/bilingual-fields.md",
  "references/packs/industry-cosmetics-oem.md",
  "references/packs/industry-other.md",
  "references/packs/platform-migration.md",
]) check(`文件存在 ${p}`, existsSync(path.join(root, p)));

// 旧文件名不得残留（CHANGELOG 历史记录除外）
const oldNames = ["table-templates.md", "formulas-automations.md", "dashboard-templates.md",
  "quality-checklist.md", "industry-customization.md", "case-studies.md",
  "benchmarks.md", "report-templates.md", "value-measurement.md", "platform-comparison.md"];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith(".md") && name !== "CHANGELOG.md") {
      const text = readFileSync(full, "utf8");
      for (const old of oldNames) {
        // analytics-benchmarks.md 等新名包含 benchmarks.md 子串，需排除
        const cleaned = text.replaceAll("analytics-benchmarks.md", "");
        check(`无旧引用 ${old} in ${path.relative(root, full)}`, !cleaned.includes(old));
      }
    }
  }
}
walk(root);

// 字段层合并验收
const core = read("references/core-tables.md");
const adv = read("references/packs/advanced-procurement.md");
check("供应商档案含准入结论", core.includes("准入结论"));
check("高级包为评审记录而非名录表", adv.includes("供应商准入评审记录") && !adv.includes("### A1 合格供应商名录"));
check("风险评估不新建表", core.includes("C5 风险评估扩展（不新建表）"));
check("应付预测默认视图化", core.includes("C3 应付预测视图（默认）"));
check("物料表象限为查找引用", core.includes("卡拉杰克象限（展示）"));
check("ESG 摘要回写说明", core.includes("最新 ESG 等级") && adv.includes("只保留最新 ESG 等级"));

// 拆包验收：单包体积
for (const p of ["references/packs/analytics-benchmarks.md",
  "references/packs/analytics-reports.md", "references/packs/analytics-value.md"]) {
  check(`${p} 小于 20KB`, statSync(path.join(root, p)).size < 20_000);
}
check("analytics-reporting 为索引页", statSync(path.join(root, "references/packs/analytics-reporting.md")).size < 2_000);
const formulas = read("references/formulas.md");
check("核心公式不含 ESG 全文", formulas.includes("advanced-formulas.md") && !formulas.includes("ESG 总分 ="));
check("高级公式包含谈判公式", read("references/packs/advanced-formulas.md").includes("谈判"));

// 路由回归：10 个场景的预期文件必须出现在 SKILL.md 路由中
const skill = read("SKILL.md");
const routes = [
  ["从零搭建基础版", "references/core-tables.md"],
  ["Excel 迁移", "references/data-migration.md"],
  ["只配公式", "references/formulas.md"],
  ["只做仪表盘", "references/dashboards.md"],
  ["化妆品 OEM 定制", "references/packs/industry-cosmetics-oem.md"],
  ["ESG/谈判高级包", "references/packs/advanced-procurement.md"],
  ["双语字段", "references/packs/bilingual-fields.md"],
  ["跨平台迁移", "references/packs/platform-migration.md"],
  ["查基准", "references/packs/analytics-benchmarks.md"],
  ["写报告", "references/packs/analytics-reports.md"],
  ["算 ROI", "references/packs/analytics-value.md"],
];
for (const [scene, file] of routes) check(`路由 ${scene} -> ${file}`, skill.includes(file));
check("合同文本不适用已声明", skill.includes("不用于起草合同文本") || skill.includes("起草合同文本"));
check("版本为 3.4.0", skill.includes("version: 3.4.0"));
const bench = read("references/packs/analytics-benchmarks.md");
check("基准含可信度分级", bench.includes("基准可信度分级") && bench.includes("C 级经验参考"));
check("基准无世界级表述", !bench.includes("世界级"));
check("产品说明含交付边界", read("PRODUCT.md").includes("交付边界"));
check("许可证含使用范围", read("LICENSE.md").includes("未经作者书面许可"));
check("比率口径为 0-1", read("references/formulas.md").includes("比率类字段一律存 **0-1 小数**"));
check("提醒平台上限已写明", read("references/formulas.md").includes("DAY 偏移只支持 -7 到 +7"));
check("降本目标字段存在", core.includes("年度降本目标（元）"));
check("供应商采购负责人存在", core.includes("采购负责人"));
check("实测清单含基础版验收", read("validation/feishu-validation.md").includes("基础版验收"));

console.log(`结构与路由检查：通过 ${pass} / 失败 ${fail}`);
if (fail) {
  for (const f of fails) console.log(`  ✗ ${f}`);
  process.exit(1);
}
console.log("✅ 结构与路由回归全部通过。");
