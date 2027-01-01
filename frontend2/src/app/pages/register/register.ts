import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { apply, form, FormField, FormRoot } from '@angular/forms/signals';
import type { FieldState, FieldTree, ValidationError } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { LucideLoaderCircle } from '@lucide/angular';
import { firstValueFrom } from 'rxjs';
import type { ProblemDetails } from '../../models/problem-details';
import { AuthService } from '../../services/auth';
import { EMPTY_REGISTER_FORM } from './register-form-model';
import type { RegisterFormModel } from './register-form-model';
import {
  confirmPasswordSchema,
  passwordsMatchSchema,
  passwordSchema,
  usernameSchema,
} from './register-schemas';

@Component({
  selector: 'app-register',
  imports: [FormField, FormRoot, RouterLink, LucideLoaderCircle],
  templateUrl: './register.html',
})
export class Register {
  private readonly authService = inject(AuthService);

  private readonly registerModel = signal<RegisterFormModel>({ ...EMPTY_REGISTER_FORM });
  protected readonly registrationComplete = signal(false);

  protected readonly registerForm = form(
    this.registerModel,
    (path) => {
      apply(path.username, usernameSchema);
      apply(path.password, passwordSchema);
      apply(path.confirmPassword, confirmPasswordSchema);
      apply(path, passwordsMatchSchema);
    },
    {
      submission: {
        action: async (field) => {
          const { username, password } = field().value();

          try {
            await firstValueFrom(this.authService.register({ username, password }));
            this.registerForm().reset({ ...EMPTY_REGISTER_FORM });
            this.registrationComplete.set(true);
            return null;
          } catch (error) {
            return this.toSubmissionErrors(error, field);
          }
        },
        onInvalid: (field) => {
          field().errorSummary()[0]?.fieldTree().focusBoundControl();
        },
      },
    },
  );

  protected fieldError(field: FieldState<string>): string | null {
    if (!field.touched() || !field.invalid()) return null;

    return field.errors()[0]?.message ?? 'Invalid value.';
  }

  private toSubmissionErrors(
    error: unknown,
    formTree: FieldTree<RegisterFormModel>,
  ): ValidationError.WithOptionalFieldTree[] {
    const fallback = {
      kind: 'serverError',
      message: 'Unable to register right now. Please try again.',
    };

    if (
      !(error instanceof HttpErrorResponse) ||
      typeof error.error !== 'object' ||
      error.error === null
    ) {
      return [fallback];
    }

    const problem = error.error as ProblemDetails;
    const formError: ValidationError.WithOptionalFieldTree = {
      ...fallback,
      message: problem.detail ?? problem.title ?? fallback.message,
    };

    if (problem.code !== undefined) {
      return [formError];
    }

    const fieldTrees: Partial<Record<string, FieldTree<string>>> = {
      username: formTree.username,
      password: formTree.password,
    };
    const fieldErrors = Object.entries(problem.errors ?? {}).flatMap(
      ([fieldName, messages]) => {
        const fieldTree = fieldTrees[fieldName];

        return messages.map((message) =>
          fieldTree
            ? { kind: 'serverError', message, fieldTree }
            : { kind: 'serverError', message },
        );
      },
    );

    return fieldErrors.length > 0 ? fieldErrors : [formError];
  }
}
