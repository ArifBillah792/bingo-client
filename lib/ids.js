// The form of the ids in our URLs. A wrong one can never exist, so its page shows the 404 page.
// The server checks them again.
export const isObjectId = (id) => /^[0-9a-f]{24}$/i.test(id);
export const isTranId = (id) => /^[A-Z0-9-]{1,30}$/.test(id);
