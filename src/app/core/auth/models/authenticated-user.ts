export interface AuthenticatedUser {
  auth0Id: string;
  name?: string;
  email?: string;
  picture?: string;
  emailVerified?: boolean;
}
