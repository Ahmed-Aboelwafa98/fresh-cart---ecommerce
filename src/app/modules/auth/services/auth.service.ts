import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from "jwt-decode";
import { User } from '../models/user';
import { json } from 'stream/consumers';
import { Token } from '../models/token.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient, private router: Router) { }

  // decoded:Token = {} as Token
  // loggedIn: boolean = false

  register(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + 'auth/signup', data)
  }

  login(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + 'auth/signin', data)
  }

  decodeToken(): Token | null {
    try {
      return jwtDecode(this.getToken()!);
    } catch (error) {
      this.logout()
      return null
    }
  }

  saveToken(token: string): void {
    if (typeof window != 'undefined') {
      localStorage.setItem('token', token)
      // this.loggedIn = true
    }
  }

  getToken(): string | null {
    if (typeof window != 'undefined') {
      // this.loggedIn = false
      return localStorage.getItem('token')
    }
    // this.loggedIn = false
    return null
  }

  saveUser(user: User) {
    if (typeof window != 'undefined') {
      localStorage.setItem('userData', JSON.stringify(user))
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken()
  }

  logout() {
    if (typeof window != 'undefined') {
      this.router.navigate(['/visitor'])
      localStorage.clear()
    }
  }

  submitVerifyEmail(data: object): Observable<any> {
    return this.http.post(environment.apiUrl + `auth/forgotPasswords`, data)
  }

  submitVerifyCode(data: object): Observable<any> {
    return this.http.post(environment.apiUrl + `auth/verifyResetCode`, data)
  }

  submitResetPassword(data: object): Observable<any> {
    return this.http.put(environment.apiUrl + `auth/resetPassword`, data)
  }
}
