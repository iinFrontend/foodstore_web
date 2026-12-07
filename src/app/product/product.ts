import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Food, Foodservice } from '../shared/foodservice';

@Component({
  imports: [FormsModule],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
  host: { '(document:keydown.escape)': 'closeModal()' },
})
export class Product implements OnInit {
  private foodService = inject(Foodservice);

  foods = signal<Food[]>([]);
  showModal = signal(false);
  saving = signal(false);
  error = signal('');

  newFood = this.emptyFood();

  ngOnInit() {
    this.load();
  }

  load() {
    this.foodService.getAll().subscribe((res: any) => {
      const list = Array.isArray(res) ? res : (res.data ?? res.products ?? []);
      this.foods.set(list);
    });
  }

  remove(id: number) {
    this.foodService.delete(id).subscribe(() => this.load());
  }

  openModal() {
    this.newFood = this.emptyFood();
    this.error.set('');
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }

  save() {
    this.saving.set(true);
    this.error.set('');

    this.foodService.create(this.newFood).subscribe({
      next: () => {
        this.saving.set(false);
        this.closeModal();
        this.load();
      },
      error: () => {
        this.saving.set(false);
        this.error.set('Could not save the product. Please try again.');
      },
    });
  }

  private emptyFood() {
    return { name: '', description: '', price: 0, unit: '' };
  }
}