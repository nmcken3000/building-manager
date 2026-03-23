// Credentials the user submits on the login form
export interface LoginCredentials {
  username: string;
  password: string;
}

// Shape of the token response returned by the auth API
export interface AuthUser {
  access_token: string;
  token_type: string;
  expires_in: number;
}

// Shape of the auth slice in the Redux store
export interface AuthState {
  user: AuthUser | null;
  loggedIn: boolean;
  error: string | null;
  loading: boolean;
}
