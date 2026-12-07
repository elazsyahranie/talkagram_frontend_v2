import axiosInstance from '../axios';

// import type { User } from "../types/user.types";
import type { LoginUserResponse } from '../../dto/users/login-user-response.dto';
import type { LoginUserDto } from '../../dto/users/login-user.dto';

export const usersLogIn = async (
  requestBody: LoginUserDto,
): Promise<LoginUserResponse> => {
  const response = await axiosInstance.post<LoginUserResponse>(
    '/users/login',
    requestBody,
  );
  return response.data;
};
