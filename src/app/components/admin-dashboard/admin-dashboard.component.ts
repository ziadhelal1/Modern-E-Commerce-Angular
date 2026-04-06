import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule,RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent implements OnInit {

  stats = signal({
    totalOrders: 150,
    totalRevenue: 12500,
    pendingOrders: 12,
    outOfStock: 5
  });
  ngOnInit(): void {
  }

}
