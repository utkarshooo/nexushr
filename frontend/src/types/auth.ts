export type Role = "ADMIN" | "HR" | "MANAGER" | "EMPLOYEE";

export interface AuthUser {
  email: string;
  role: Role;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  expiresInMs: number;
  email: string;
  role: Role;
}

export interface Me {
  email: string;
  role: Role;
  fullName: string;
}

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}
