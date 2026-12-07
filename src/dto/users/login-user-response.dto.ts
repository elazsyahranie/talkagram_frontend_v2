export interface LoginUserResponse {
  data: {
    name: string;
    email: string;
    token: string;
  };
}
