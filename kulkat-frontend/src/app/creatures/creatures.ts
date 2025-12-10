import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CreaturesService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any[]>(`${this.apiUrl}/creatures`);
  }

  get(id: number) {
    return this.http.get<any>(`${this.apiUrl}/creatures/${id}`);
  }

  create(data: any) {
    return this.http.post(`${this.apiUrl}/creatures`, data);
  }

  update(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/creatures/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/creatures/${id}`);
  }

  getGallery(id: number) {
    return this.http.get<any[]>(`${this.apiUrl}/creatures/${id}/gallery`);
  }

  uploadImage(id: number, file: File) {
    const formData = new FormData();
    formData.append('image', file);

    return this.http.post(`${this.apiUrl}/creatures/${id}/gallery`, formData);
  }

  // Képességek kezelése
  attachAbility(creatureId: number, abilityId: number) {
    return this.http.post(`${this.apiUrl}/creatures/${creatureId}/abilities`, { ability_id: abilityId });
  }

  detachAbility(creatureId: number, abilityId: number) {
    return this.http.delete(`${this.apiUrl}/creatures/${creatureId}/abilities/${abilityId}`);
  }
}
