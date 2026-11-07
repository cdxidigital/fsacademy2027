//#region node_modules/.nitro/vite/services/ssr/assets/company-V0tDfksX.js
function activeKeys(billing) {
	const record = billing && typeof billing === "object" ? billing : null;
	const items = Array.isArray(record?.entitlements) ? record.entitlements : [];
	return new Set(items.filter((item) => item?.active !== false && typeof item.key === "string").map((item) => item.key));
}
function asCompany(value) {
	return value === "couple" || value === "group" ? value : "solo";
}
function seatsFor(company) {
	if (company === "couple") return 2;
	if (company === "group") return 6;
	return 1;
}
//#endregion
export { asCompany as n, seatsFor as r, activeKeys as t };
