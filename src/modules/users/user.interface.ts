export interface IUser {
  name: string;
  email: string;
  password: string;
  role?: string;
  age?: number | null;
}

export interface PUser {
  name: string;
  email: string;
  password: string;
  age?: number | null;
  is_Active: boolean;
}
