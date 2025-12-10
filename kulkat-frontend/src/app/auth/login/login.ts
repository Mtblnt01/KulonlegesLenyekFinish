import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  error = '';
  
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['admin@example.com', [Validators.required, Validators.email]], 
      password: ['password123', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.error = 'Kérlek töltsd ki az összes mezőt!';
      return;
    }

    this.error = '';
    const payload = this.form.value as { email: string; password: string };

    console.log('Login attempt with:', payload);

    this.auth.login(payload).subscribe({
      next: (res: any) => {
        console.log('Login successful:', res);
        // Az AuthService már kezeli a token mentését
        // Navigálás a creatures oldalra
        this.router.navigate(['/creatures']);
      },
      error: (error) => {
        console.error('Login error:', error);
        this.error = 'Hibás email vagy jelszó!';
      }
    });
  }
}
