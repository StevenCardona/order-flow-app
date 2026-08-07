/** Sort direction for paginated list queries. */
export type SortDirection = 'asc' | 'desc';

/**
 * ORM-agnostic sort instruction.
 * Field names are domain/API values; persistence maps them to the store.
 */
export interface SortSpec {
  field: string;
  direction: SortDirection;
}
