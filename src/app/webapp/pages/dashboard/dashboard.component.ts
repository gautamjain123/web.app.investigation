import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { SuspectService } from '../../common/services/suspect.service';
import { AuthService } from '../../common/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  suspects: any[] = [];

  highRiskCount = 0;
  mediumRiskCount = 0;
  lowRiskCount = 0;

  currentTime: string = '';

  constructor(
    private router: Router,
    private suspectService: SuspectService,
    @Inject(PLATFORM_ID) private platformId: Object,
      private authService: AuthService

  ) {}

  ngOnInit(): void {
    this.suspects = this.suspectService.getSuspects();
    this.calculateStats();

    // ✅ Only run clock in browser
    if (isPlatformBrowser(this.platformId)) {
      this.startClock();
    }
  }

  calculateStats(): void {
    this.highRiskCount = this.suspects.filter(s => s.risk === 'High').length;
    this.mediumRiskCount = this.suspects.filter(s => s.risk === 'Medium').length;
    this.lowRiskCount = this.suspects.filter(s => s.risk === 'Low').length;
  }

  startClock(): void {
    setInterval(() => {
      const now = new Date();
      this.currentTime = now.toLocaleTimeString();
    }, 1000);
  }

  openSuspect(id: number): void {
    this.router.navigate(['/suspect', id]);
    
  }
logout(): void {
  const confirmLogout = confirm('Are you sure you want to terminate this secure session?');

  if (confirmLogout) {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
}