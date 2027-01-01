import { delay } from 'msw';
import { http, HttpResponse } from 'msw/http';
import type { RegisterRequest } from '../../app/models/register-request';

const registeredUsernames = new Set<string>();
let nextUserId = 1;

function validateUsername(username: string): string[] {
  if (!username) return ['Username is required.'];

  const errors: string[] = [];
  if (username.length < 6) {
    errors.push('Username must be at least 6 characters.');
  }
  if (username.length > 50) {
    errors.push('Username must be at most 50 characters.');
  }
  if (!/^[a-zA-Z0-9._-]+$/.test(username)) {
    errors.push(
      'Username can only contain letters, numbers, underscores, dots and hyphens.',
    );
  }
  return errors;
}

function validatePassword(password: string): string[] {
  if (!password) return ['Password is required.'];

  const errors: string[] = [];
  if (password.length < 12) {
    errors.push('Password must be at least 12 characters.');
  }
  if (password.length > 50) {
    errors.push('Password must be at most 50 characters.');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain an uppercase letter.');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain a lowercase letter.');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain a number.');
  }
  if (!/[^a-zA-Z0-9]/.test(password)) {
    errors.push('Password must contain a special character.');
  }
  if (/\s/.test(password)) {
    errors.push('Password must not contain whitespace.');
  }
  return errors;
}

function validateRegisterRequest(
  username: string,
  password: string,
): Record<string, string[]> {
  const errors: Record<string, string[]> = {};

  const usernameErrors = validateUsername(username);
  if (usernameErrors.length > 0) errors['username'] = usernameErrors;

  const passwordErrors = validatePassword(password);
  if (passwordErrors.length > 0) errors['password'] = passwordErrors;

  return errors;
}

export const authHandlers = [
  http.post('/api/auth/register', async ({ request }) => {
    await delay(300);

    let username = '';
    let password = '';
    try {
      const body = (await request.json()) as Partial<RegisterRequest> | null;
      username = String(body?.username ?? '');
      password = String(body?.password ?? '');
    } catch {
      return HttpResponse.json(
        {
          title: 'Invalid request body',
          status: 400,
          detail: 'The request body must be valid JSON.',
        },
        { status: 400 },
      );
    }

    const errors = validateRegisterRequest(username, password);
    if (Object.keys(errors).length > 0) {
      return HttpResponse.json(
        {
          title: 'One or more validation errors occurred.',
          status: 400,
          errors,
        },
        { status: 400 },
      );
    }

    if (registeredUsernames.has(username)) {
      return HttpResponse.json(
        {
          title: 'Username already exists',
          status: 400,
          code: 'auth_duplicate_username',
          detail: 'The username already exists in system.',
        },
        { status: 400 },
      );
    }

    registeredUsernames.add(username);

    return HttpResponse.json(
      {
        id: nextUserId++,
        username,
        email: null,
        createdAt: new Date().toISOString(),
      },
      { status: 201 },
    );
  }),
];
