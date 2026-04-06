import { Component, OnInit } from '@angular/core';
import { ActivatedRoute ,RouterModule} from '@angular/router';

@Component({
  selector: 'app-payment-success',
  imports: [RouterModule],
  templateUrl: './payment-success.component.html',
  styleUrl: './payment-success.component.css',
})
export class PaymentSuccessComponent implements OnInit {
  orderId: string | null = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    
    this.orderId = this.route.snapshot.paramMap.get('id');
  }
}
