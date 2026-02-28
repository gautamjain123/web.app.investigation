import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../webapp/common/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username = '';
  password = '';
  error = false;

  constructor(private router: Router, private authService: AuthService
  ) { }
  ngOnInit() {
    if (typeof window !== 'undefined') {
      if (localStorage.getItem('isLoggedIn') === 'true') {
        this.router.navigate(['/dashboard']);
      }
    }
  }
  login(): void {

    console.log('Login clicked');
    console.log('Username:', this.username);
    console.log('Password:', this.password);

    const success = this.authService.login(this.username, this.password);

    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = true;
    }
  }
}
