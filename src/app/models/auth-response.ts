export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  username: string;
  email: string;
}

export interface User {
  username: string;
  email: string;
  
}