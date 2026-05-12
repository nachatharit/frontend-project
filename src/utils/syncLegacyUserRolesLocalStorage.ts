
export function syncLegacyUserRolesLocalStorage(data: Record<string, unknown>): void {
  const role = data?.role || "4";
  const rolesArray = Array.isArray(data?.roles) ? (data.roles as { role?: number }[]) : [];

  let hasSpecialRole = false;
  const checkThemeArr = ["WLC_ADMIN", "KKU_ADMIN", "SPU_ADMIN", "PSU_ADMIN"];
  const theme = (import.meta.env.VITE_USE_THEME as string) ?? "";

  if (checkThemeArr.includes(theme)) {
    hasSpecialRole = rolesArray.some((r) => r.role === 9);
  } else if (theme === "NIEMS_ADMIN") {
    hasSpecialRole = rolesArray.some((r) => r.role === 8);
  }

  let roles = 0;
  if (hasSpecialRole) {
    roles = checkThemeArr.includes(theme) ? 9 : 8;
  } else {
    const hasRole1 = rolesArray.some((r) => r.role == 1);
    const hasRole2 = rolesArray.some((r) => r.role == 2);
    if (hasRole1) roles = 1;
    else if (hasRole2) roles = 2;
    else roles = 0;
  }

  localStorage.setItem("role", String(role));
  localStorage.setItem("roles", String(roles));
}
