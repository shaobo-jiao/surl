import {
  maxLength,
  minLength,
  pattern,
  required,
  schema,
  validate,
} from '@angular/forms/signals';
import type { RegisterFormModel } from './register-form-model';

export const usernameSchema = schema<string>((username) => {
  required(username, { message: 'Username is required.' });
  minLength(username, 6, {
    message: 'Username must be at least 6 characters.',
  });
  maxLength(username, 50, {
    message: 'Username must be at most 50 characters.',
  });
  pattern(username, /^[a-zA-Z0-9._-]+$/, {
    message:
      'Username can only contain letters, numbers, underscores, dots and hyphens.',
  });
});

export const passwordSchema = schema<string>((password) => {
  required(password, { message: 'Password is required.' });
  minLength(password, 12, {
    message: 'Password must be at least 12 characters.',
  });
  maxLength(password, 50, {
    message: 'Password must be at most 50 characters.',
  });
  pattern(password, /[A-Z]/, {
    message: 'Password must contain an uppercase letter.',
  });
  pattern(password, /[a-z]/, {
    message: 'Password must contain a lowercase letter.',
  });
  pattern(password, /[0-9]/, {
    message: 'Password must contain a number.',
  });
  pattern(password, /[^a-zA-Z0-9]/, {
    message: 'Password must contain a special character.',
  });
  pattern(password, /^\S+$/, {
    message: 'Password must not contain whitespace.',
  });
});

export const confirmPasswordSchema = schema<string>((confirmPassword) => {
  required(confirmPassword, {
    message: 'Please confirm your password.',
  });
});

export const passwordsMatchSchema = schema<RegisterFormModel>((path) => {
  validate(path.confirmPassword, ({ value, valueOf }) => {
    if (value() !== valueOf(path.password)) {
      return {
        kind: 'passwordMismatch',
        message: 'Passwords do not match.',
      };
    }

    return null;
  });
});
