import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, UserRole } from '../../services/auth.service';

@Component({
   selector: 'app-login-page',
   imports: [ReactiveFormsModule],
   templateUrl: './login-page.component.html',
   styleUrl: './login-page.component.css',
})
export class LoginPageComponent {
   private readonly formBuilder = inject(FormBuilder);
   private readonly authService = inject(AuthService);
   private readonly router = inject(Router);

   loginError = signal<string | null>(null);

   loginForm = this.formBuilder.group({
      role: ['passenger' as UserRole, [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]],
   });

   submit(): void {
      if (this.loginForm.invalid) {
         this.loginForm.markAllAsTouched();
         return;
      }

      const { email, password, role } = this.loginForm.getRawValue();
      const selectedRole = (role ?? 'passenger') as UserRole;
      const isValid = this.authService.login(email ?? '', password ?? '', selectedRole);

      if (!isValid) {
         this.loginError.set('Login failed. Please check your email and password.');
         return;
      }

      this.loginError.set(null);
      this.router.navigateByUrl('/flights');
   }
}
