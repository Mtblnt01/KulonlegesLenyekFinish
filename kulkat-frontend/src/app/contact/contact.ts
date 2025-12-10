import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  sendMessage(data: { name: string; email: string; subject: string; message: string }) {
    return this.http.post(`${this.apiUrl}/contact`, data);
  }
}
