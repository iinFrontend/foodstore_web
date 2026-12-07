import { Service } from '@angular/core';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Food {
  id?: number;
  name: string;
  description: string;
  price: number;
  unit: string;
}

export type NewFood = Omit<Food, 'id'>;
@Service()
export class Foodservice {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8000/api/products';

  getAll(): Observable<Food[]> {
    return this.http.get<Food[]>(this.baseUrl);
  }

  create(food: NewFood): Observable<Food> {
    return this.http.post<Food>(this.baseUrl, food);
  }

  update(id: number, food: Partial<NewFood>): Observable<Food> {
    return this.http.put<Food>(`${this.baseUrl}/${id}`, food);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
