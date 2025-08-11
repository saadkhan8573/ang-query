import { Injectable, inject } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
} from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  private router = inject(Router);
  private authService = inject(AuthService);

  // Define role-to-route mappings
  private roleRedirectMap: { [key: string]: string } = {
    admin: '/dashboard',
    student: '/user/profile',
    // Add more roles and routes here as needed (e.g., 'teacher': '/teacher/courses')
  };

  // Default redirect for unknown roles or unauthenticated users
  private defaultRedirect = '/home';

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    // Check if the user is authenticated
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: state.url }, // Preserve the intended URL
      });
      return false;
    }

    // Get the user's role
    const userRole = this.authService.getUserRole();
    // Get expected roles from route data
    const expectedRoles = route.data['roles'] as string[] | undefined;

    // If no roles are specified, allow access (e.g., for home route)
    if (!expectedRoles || expectedRoles.length === 0) {
      return true;
    }

    // Check if user's role matches one of the expected roles
    if (userRole && expectedRoles.includes(userRole)) {
      return true; // Role matches, allow access
    }

    // Redirect based on user's role or to default if role is unknown
    const redirectRoute = userRole
      ? this.roleRedirectMap[userRole] || this.defaultRedirect
      : this.defaultRedirect;

    this.router.navigate([redirectRoute]);
    return false; // Deny access to the requested route
  }
}
