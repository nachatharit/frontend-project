
export function getPublicThemesSiteName(): string {
  const refCode = localStorage.getItem("refcode");
  if (refCode === "moph") return "MOPH_ADMIN";
  return "";
}
