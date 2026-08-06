/** Input for cancelling an order (status → cancelled + reason in notes). */
export interface CancelOrderDTO {
  reason: string;
  updatedBy: string | null;
}
