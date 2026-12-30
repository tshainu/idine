export const BLOCK_REASONS: Record<string, string> = {
  failed_annual_fee: "Failed annual fee payment",
  payment_overdue: "Payment overdue",
  improper_activity: "Improper activity",
  illegal_activity: "Illegal activity",
  terms_violation: "Terms violation",
  security_concern: "Security concern",
  other: "Other",
};
export function colomboToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Colombo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
export function blockState(biz: any) {
  const scheduled = !!(biz?.loginBlocked && biz?.loginBlockDate && biz.loginBlockDate > colomboToday());
  const blocked = biz?.status === "suspended" || !!(biz?.loginBlocked && (!biz?.loginBlockDate || biz.loginBlockDate <= colomboToday()));
  return { blocked, scheduled, reason: biz?.loginBlockReason || (biz?.status === "suspended" ? "other" : null),
    reasonLabel: BLOCK_REASONS[biz?.loginBlockReason] || (biz?.status === "suspended" ? "Account suspended" : null),
    note: biz?.loginBlockNote || null, effectiveDate: biz?.loginBlockDate || null };
}
export function blockedPayload(biz: any) {
  const st = blockState(biz);
  return { error: `Login blocked: ${st.reasonLabel || "Account blocked"}.${st.note ? " " + st.note : ""} Please contact AxisXNOR on 0761619596.`,
    code: "LOGIN_BLOCKED", reason: st.reason, reasonLabel: st.reasonLabel, note: st.note,
    effectiveDate: st.effectiveDate, contact: "0761619596" };
}
