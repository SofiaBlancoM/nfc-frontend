import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  username = '';
  password = '';
  error: string | null = null;

  onLogin() {
    if (this.username === 'admin' && this.password === '1234') {
      localStorage.setItem('token', 'fake-token');
      this.error = null;
    } else {
      this.error = 'Credenciales incorrectas';
    }
  }
}
