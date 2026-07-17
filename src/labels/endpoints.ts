const GET_POSTAGE_LABELS = (
  clientId: number,
  warehouseId: number,
  consignmentId: number,
) => ({
  path: `/clients/${clientId}/warehouses/${warehouseId}/consignments/${consignmentId}/postage-labels`,
  method: "GET" as const,
});

export { GET_POSTAGE_LABELS };
