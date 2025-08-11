import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { z } from 'zod';
import { ButtonComponent, TextInputComponent } from '../../../components';
import { FormValidationService } from '../../../services/form/form-service.service';
import { AuthHook } from '../../../queries/auth/auth.hooks';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../services/auth.service';

const contactSchema = z.object({
  email: z.string().email('Invalid email format').nonempty('Email is required'),
  password: z
    .string()
    .min(3, 'Minimum 3 characters required')
    .nonempty('Name is required'),
});

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TextInputComponent,
    ButtonComponent,
  ],
  templateUrl: `./login.component.html`,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  private auth = inject(AuthHook);
  private toast = inject(ToastrService);
  public validationService = inject(FormValidationService); // Public for template access

  contactForm = this.fb.group({
    email: [''],
    password: [''],
  });

  showPassword = signal(false);
  isSubmitting = signal(false);
  loginError = signal('');

  constructor() {
    (this.contactForm as any).schema = contactSchema;
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((value) => !value);
  }

  onSubmit(): void {
    console.log('Add');

    this.contactForm.markAllAsTouched();
    const isValid = this.validationService.validateAllFields(
      contactSchema,
      this.contactForm
    );

    if (!isValid) {
      this.loginError.set('Please fix the errors above before submitting.');
      // this.isSubmitting = false;
      return;
    }

    this.auth.login.mutate(this.contactForm.value, {
      onError: (err: any) => {
        this.toast.error(err?.error?.message, 'Error');
      },
      onSuccess: (user) => {
        this.authService.setToken(user?.access_token);
        this.authService.setRole(user?.role);
        this.contactForm.reset();
        this.router.navigate(['/dashboard']);
        this.toast.success('Logged in Successfully', 'Logged in');
      },
    });
  }
}
