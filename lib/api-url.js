// Address of the Express server. Only server code uses it: the browser calls /api instead.
export const apiUrl = process.env.API_URL ?? "http://localhost:5000";
