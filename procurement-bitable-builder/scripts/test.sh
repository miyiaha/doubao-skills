#!/usr/bin/env bash
# test.sh — 采购多维表格 skill 一键校验（v3.3.1 整改 A+B+E）
# 用法：bash scripts/test.sh
set -euo pipefail
cd "$(dirname "$0")/.."
echo "==> 采购多维表格 skill 公式校验"
node scripts/verify_formulas.mjs
echo "==> 内部链接校验"
node scripts/verify_links.mjs
echo "==> 结构与路由校验"
node scripts/verify_structure.mjs
echo "==> 全部通过 ✔"
