// agent 工具名稱 -> 前端提示文字，對照不到的工具用 FALLBACK_LABEL（避免後端加新工具忘記更新這裡時整個不顯示）
const TOOL_LABELS: Record<string, string> = {
  get_my_quota: "已查詢你的假別額度",
  search_regulations: "已查詢相關規章",
  get_law_article: "已查詢法條原文",
  list_my_leaves: "已查詢你的請假紀錄",
  get_benefit_rules: "已查詢公司福利規則",
  get_my_benefits: "已試算你的年資福利",
};

const FALLBACK_LABEL = "已查詢相關資料";

export function toolCallLabel(name: string): string {
  return TOOL_LABELS[name] ?? FALLBACK_LABEL;
}
