export type UserRole =
  | 'ADMIN'
  | 'TECHNICAL_SUPPORT_AGENT'
  | 'CUSTOMER';

export interface CurrentUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
}