import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthData, LoginResponse } from '../components/test/models/auth.model';
import { AuthAdapter } from './adapters';
import { map, Observable } from  'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly baseUrl = "https://localhost:4000/auth";
  http: HttpClient = inject(HttpClient);

  login(user: AuthData): Observable<string> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, user).pipe(map(AuthAdapter));
  }
}
