export interface RegisterFormModel {
  username: string;
  password: string;
  confirmPassword: string;
}

export const EMPTY_REGISTER_FORM: RegisterFormModel = {
  username: '',
  password: '',
  confirmPassword: '',
};
