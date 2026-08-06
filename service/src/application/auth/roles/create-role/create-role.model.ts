/** Create-role payload from the HTTP request / API input. */
export interface CreateRoleDTO {
  name: string;
  description: string | null;
  createdBy: string | null;
}
