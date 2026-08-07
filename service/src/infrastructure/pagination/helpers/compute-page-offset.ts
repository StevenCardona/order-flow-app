/**
 * Computes the offset for a 1-based page index.
 *
 * @param page - Current page (1-based).
 * @param pageSize - Items per page.
 * @returns Number of records to skip before taking the current page.
 */
export const computePageOffset = (page: number, pageSize: number): number =>
  (page - 1) * pageSize;
