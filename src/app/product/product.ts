import { Component, inject, OnInit, signal } from '@angular/core';
import { Foodservice, Food } from '../shared/foodservice';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Products implements OnInit {
  private foodService = inject(Foodservice);
  foods = signal<Food[]>([]);

  ngOnInit() {
    this.load();
  }

  load() {
  this.foodService.getAll().subscribe((res: any) => {
    const list = Array.isArray(res) ? res : res.data ?? res.products ?? [];
    this.foods.set(list);
  });
  }

  remove(id: number) {
    this.foodService.delete(id).subscribe(() => this.load());
  }
}