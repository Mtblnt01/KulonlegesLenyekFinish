import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CreaturesService } from '../creatures';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-creature-create',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create.html',
  styleUrls: ['./create.css']
})
export class Create {

  success = false;
  error = '';
  selectedFile: File | null = null;

  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private creatures: CreaturesService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: [''],
      category_id: [''],
      description: [''],
      origin: [''],
      danger_level: [5],
      is_magical: [false]
    });
  }

  onSubmit() {
    const formData = {
      name: this.form.value.name || '',
      category_id: this.form.value.category_id ? parseInt(this.form.value.category_id) : null,
      description: this.form.value.description || '',
      origin: this.form.value.origin || '',
      danger_level: this.form.value.danger_level || 5,
      is_magical: this.form.value.is_magical || false
    };

    console.log('Creating creature with data:', formData);

    this.creatures.create(formData).subscribe({
      next: (response) => {
        console.log('Creature created:', response);
        this.success = true;
        setTimeout(() => {
          this.router.navigate(['/creatures']);
        }, 1200);
      },
      error: (error) => {
        console.error('Error creating creature:', error);
        this.error = 'Hiba történt a létrehozás során: ' + (error.error?.message || error.message);
      }
    });
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input?.files?.[0] ?? null;
  }
}
