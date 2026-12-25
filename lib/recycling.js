// Joins the weighed categories of a request with their recycling records.
// status: "PROCESSED", "PENDING", or "NOTHING" when 0 kg was collected.
export function getRecyclingRows(request) {
  const records = request.recyclingRecords ?? [];

  return request.items.map(({ categoryId, categoryName, actualWeight }) => {
    const record = records.find((record) => record.categoryId === categoryId);
    const status = actualWeight === 0 ? "NOTHING" : (record?.status ?? "PENDING");
    return { categoryId, categoryName, actualWeight, status, record };
  });
}

// Adds weights as whole numbers, which avoids 0.1 + 0.2 = 0.30000000000000004
export const sumWeights = (weights) =>
  weights.reduce((sum, weight) => sum + Math.round(weight * 100), 0) / 100;
