import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth/login'; // Replace with your backend API URL
  private tokenKey = 'auth_token';
  private roleKey = 'user_role';

  constructor(
    private http: HttpClient,
    private router: Router,
    private cookieService: CookieService
  ) {}

  // Login method: sends credentials to backend and stores token/role in cookies
  login(
    email: string,
    password: string
  ): Observable<{ token: string; role: string }> {
    return this.http
      .post<{ token: string; role: string }>(this.apiUrl, { email, password })
      .pipe(
        tap((response) => {
          this.setToken(response.token);
          this.setRole(response.role);
          // Redirect based on role
          if (response.role === 'admin') {
            this.router.navigate(['/admin/dashboard']);
          } else if (response.role === 'student') {
            this.router.navigate(['/user/profile']);
          }
        })
      );
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getToken(); // True if token exists
  }

  // Get stored token from cookie
  getToken(): string | null {
    return this.cookieService.get(this.tokenKey) || null;
  }

  // Get stored role from cookie
  getUserRole(): string | null {
    return this.cookieService.get(this.roleKey) || null;
  }

  // Set token in cookie
  setToken(token: string): void {
    // Set cookie with options: expires in 7 days, secure, sameSite
    this.cookieService.set(this.tokenKey, token, {
      expires: 7, // 7 days
      path: '/', // Accessible across the app
      secure: true, // Only sent over HTTPS (set to false for local dev without HTTPS)
      sameSite: 'Strict', // Prevent CSRF
    });
  }

  // Set role in cookie
  setRole(role: string): void {
    this.cookieService.set(this.roleKey, role, {
      expires: 7,
      path: '/',
      secure: true,
      sameSite: 'Strict',
    });
  }

  // Logout: delete cookies and redirect to home
  logout(): void {
    this.cookieService.delete(this.tokenKey, '/');
    this.cookieService.delete(this.roleKey, '/');
    this.router.navigate(['/home']);
  }
}
