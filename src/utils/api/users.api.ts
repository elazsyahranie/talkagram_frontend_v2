import axiosInstance from '../axios';

// import type { User } from "../types/user.types";
import type { LoginUserResponse } from '../../dto/users/login-user-response.dto';
import type { LoginUserDto } from '../../dto/users/login-user.dto';
import type { CreateUserDto } from '../../dto/users/create-user.dto';
import type { CreateUserResponse } from '../../dto/users/create-user-response.dto';

export const usersRegister = async (
  requestBody: CreateUserDto,
): Promise<CreateUserResponse> => {
  const response = await axiosInstance.post<CreateUserResponse>(
    '/users/',
    requestBody,
  );
  return response.data;
};

export const usersLogIn = async (
  requestBody: LoginUserDto,
): Promise<LoginUserResponse> => {
  const response = await axiosInstance.post<LoginUserResponse>(
    '/users/login',
    requestBody,
  );
  return response.data;
};
