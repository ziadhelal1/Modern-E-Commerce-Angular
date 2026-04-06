import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-failed',
  imports: [CommonModule, RouterModule],
  templateUrl: './payment-failed.component.html',
  styleUrl: './payment-failed.component.css',
})
export class PaymentFailedComponent implements OnInit {
  orderId: string | null = null;

 constructor(private route: ActivatedRoute) {}
 ngOnInit() {
    
    this.orderId = this.route.snapshot.queryParamMap.get('orderId');
  }

}
