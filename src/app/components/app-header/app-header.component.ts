import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
   selector: 'app-header',
   imports: [RouterLink, RouterLinkActive],
   templateUrl: './app-header.component.html',
   styleUrl: './app-header.component.css',
})
export class AppHeaderComponent {
   private readonly authService = inject(AuthService);
   private readonly router = inject(Router);

   userEmail = computed(() => this.authService.getCurrentUserEmail());
   userRole = computed(() => this.authService.getCurrentUserRole());
   isAdmin = computed(() => this.authService.isAdmin());

   logout(): void {
      this.authService.logout();
      this.router.navigateByUrl('/login');
   }
}
