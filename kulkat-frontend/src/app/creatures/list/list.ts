import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CreaturesService } from '../creatures';
import { Router } from '@angular/router';

@Component({
  selector: 'app-creature-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List implements OnInit {

  creatures: any[] = [];
  loading = true;

  constructor(
    private creaturesService: CreaturesService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCreatures();
  }

  loadCreatures(): void {
    this.loading = true;
    this.creaturesService.getAll().subscribe({
      next: (response: any) => {
        console.log('API Response:', response);
        // A backend 'data' objektumban adja vissza a lényeket
        this.creatures = response.data || response;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading creatures:', error);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  view(id: number) {
    this.router.navigate(['/creatures', id]);
  }

  edit(id: number) {
    this.router.navigate(['/creatures', id, 'edit']);
  }

  createNew() {
    this.router.navigate(['/creatures/new']);
  }
}
