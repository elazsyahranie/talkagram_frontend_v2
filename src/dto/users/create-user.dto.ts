export interface CreateUserDto {
  first_name: string;
  middle_name: string;
  last_name: string;
  username: string;
  email: string;
  phone: string;
  password: string;
  role: 'Admin' | 'User';
  // about: string; // Nanti dulu aja
  profile?: File;
  header?: File;
}
