import { Injectable, signal } from '@angular/core';

export type UserRole = 'passenger' | 'admin';

@Injectable({ providedIn: 'root' })
export class AuthService {
   private readonly tokenKey = 'flightbooking.authToken';
   private readonly emailKey = 'flightbooking.userEmail';
   private readonly roleKey = 'flightbooking.userRole';
   isLoggedIn = signal<boolean>(this.hasStoredSession());
   currentRole = signal<UserRole>(this.getStoredRole());

   login(email: string, password: string, role: UserRole): boolean {
      if (!email || password.length < 4) {
         return false;
      }

      localStorage.setItem(this.tokenKey, `mock-token-${Date.now()}`);
      localStorage.setItem(this.emailKey, email);
      localStorage.setItem(this.roleKey, role);
      this.isLoggedIn.set(true);
      this.currentRole.set(role);
      return true;
   }

   logout(): void {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.emailKey);
      localStorage.removeItem(this.roleKey);
      this.isLoggedIn.set(false);
      this.currentRole.set('passenger');
   }

   getCurrentUserEmail(): string | null {
      return localStorage.getItem(this.emailKey);
   }

   isAuthenticated(): boolean {
      return this.isLoggedIn();
   }

   isAdmin(): boolean {
      return this.currentRole() === 'admin';
   }

   getCurrentUserRole(): UserRole {
      return this.currentRole();
   }

   private hasStoredSession(): boolean {
      return !!localStorage.getItem(this.tokenKey);
   }

   private getStoredRole(): UserRole {
      const storedRole = localStorage.getItem(this.roleKey);
      if (storedRole === 'admin') {
         return 'admin';
      }

      return 'passenger';
   }
}
