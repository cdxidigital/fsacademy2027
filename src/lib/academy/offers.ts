/** Proposed launch prices in Australian dollars. The beta does not charge them. */
export const CHECK_AUD = 3;
export const MODULE_AUD = 7;
export const TOOLKIT_AUD = 5;
export const TUTOR_PACK_AUD = 5;
export const TUTOR_PACK_CREDITS = 50;

export function activeKeys(billing: unknown) {
  const record = billing && typeof billing === "object" ? billing as { entitlements?: unknown } : null;
  const items = Array.isArray(record?.entitlements) ? (record.entitlements as { key?: unknown; active?: unknown }[]) : [];
  return new Set(items.filter((item) => item?.active !== false && typeof item.key === "string").map((item) => item.key as string));
}
