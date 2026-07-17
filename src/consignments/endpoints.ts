const CANCEL_COURIER = (clientId: number, consignmentId: number) => ({
  path: `/clients/${clientId}/consignments/cancel-courier/${consignmentId}`,
  method: "PUT" as const,
});

interface CancelCourierRequestBody {
  reasonCodeId: number;
}

export { CANCEL_COURIER, type CancelCourierRequestBody };
