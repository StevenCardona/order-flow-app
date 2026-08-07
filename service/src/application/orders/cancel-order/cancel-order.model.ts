/** Input for cancelling an order (status → cancelled + reason stored in notes). */
export interface CancelOrderDTO {
  reason: string;
  updatedBy: string | null;
}
