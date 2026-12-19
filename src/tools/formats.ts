// Pi's schema validator does not expose TypeBox's format registry to
// extensions, so keep the scheme allow-list as an explicit runtime guard.
export function isAllowedHttpUrl(value: unknown): value is string {
	if (typeof value !== "string" || !URL.canParse(value)) return false;
	const parsed = new URL(value);
	return parsed.protocol === "http:" || parsed.protocol === "https:";
}
