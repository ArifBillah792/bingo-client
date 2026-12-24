// Where each role lands after login
export const dashboardPaths = {
  customer: "/dashboard",
  operator: "/operator/dashboard",
  admin: "/admin/dashboard",
};

export const profilePaths = {
  customer: "/dashboard/profile",
  operator: "/operator/profile",
  admin: "/admin/profile",
};

export const requestPickupPath = "/dashboard/request-pickup";

// Every page of a role is inside one folder
const roleFolders = { customer: "/dashboard", operator: "/operator", admin: "/admin" };

// The page to open after login. "next" comes from /login?next=..., and anyone can
// change that URL. So it is used only when it is a page of this role on our own site.
export function getLandingPath(role, next) {
  const isOwnPage = typeof next === "string" && next.startsWith(`${roleFolders[role]}/`);
  return isOwnPage ? next : dashboardPaths[role];
}

// Keeps ?next= when moving between /login, /register and Google.
// Example: withNext("/login", "/dashboard/requests")
export function withNext(path, next) {
  return typeof next === "string" ? `${path}?next=${encodeURIComponent(next)}` : path;
}
