import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class UpdateUserService {

  constructor(private readonly http: HttpClient) { }

  updateUserData(data: any): Observable<any> {
    return this.http.put(environment.apiUrl + 'users/updateMe/', data)
  }

  changePassword(data: any): Observable<any> {
    return this.http.put(environment.apiUrl + 'users/changeMyPassword', data)
  }
}
