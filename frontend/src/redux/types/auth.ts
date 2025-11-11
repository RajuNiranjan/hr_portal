export interface User {
  id: string;
  username: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
}

export interface AuthResponse {
  user: User;
  access_token: string;
  refreshToken: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}
