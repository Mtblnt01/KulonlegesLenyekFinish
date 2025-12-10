import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CreaturesService } from '../creatures';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-creature-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {

  creature: any = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private creatures: CreaturesService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('Loading creature with ID:', id);

    this.creatures.get(id).subscribe({
      next: (response: any) => {
        console.log('Creature API response:', response);
        // A backend 'data' objektumban adja vissza a lényt
        this.creature = response.data || response;
        console.log('Creature data:', this.creature);
        this.loading = false;
        console.log('Loading set to false:', this.loading);
        // Manuálisan triggereljük a change detection-t
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading creature:', error);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  edit() {
    this.router.navigate(['/creatures', this.creature.id, 'edit']);
  }

  openGallery() {
    this.router.navigate(['/creatures', this.creature.id, 'gallery']);
  }

  delete() {
    if (!confirm('Biztos törlöd?')) return;

    this.creatures.delete(this.creature.id).subscribe(() => {
      this.router.navigate(['/creatures']);
    });
  }
}
