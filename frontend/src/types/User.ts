export type User = {
  id: number;
  fullName: string;
  email: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};
