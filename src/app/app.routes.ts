import { Routes } from '@angular/router';

import { ProductsComponent } from './components/products/products.component';
import { CartComponent } from './components/cart/cart.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './guards/auth-guard';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { RegisterComponent } from './components/register/register.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { VerifyEmailComponent } from './components/verify-email/verify-email.component';
import { MyOrdersComponent } from './components/my-orders/my-orders.component';
import { OrderSuccessComponent } from './components/order-success/order-success.component';
import { PaymentStatusComponent } from './components/payment-status/payment-status.component';
import { PaymentSuccessComponent } from './components/payment-success/payment-success.component';
import { OrderDetailsComponent } from './components/order-details/order-details.component';
import { PaymentFailedComponent } from './components/payment-failed/payment-failed.component';
import { adminGuard } from './guards/admin-guard';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { ManageProductsComponent } from './components/manage-products/manage-products.component';
import { ManageOrdersComponent } from './components/manage-orders/manage-orders.component';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  
  { path: 'cart', component: CartComponent },
  // {path: 'products', component: ProductsComponent },
  { path: 'product/:id', component: ProductDetailsComponent },
  { path: 'order-success/:id', component: OrderSuccessComponent },
  { path: 'my-orders', component: MyOrdersComponent },
  { path: 'paypal-success', component: PaymentStatusComponent },
  { path: 'payment-failed', component: PaymentFailedComponent },
  { path: 'payment-success/:id', component: PaymentSuccessComponent },
  {path:'order-details/:id', component: OrderDetailsComponent },


  { 
    path: 'admin', 
    canActivate: [adminGuard],
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
       { path: 'products', component: ManageProductsComponent },
      { path: 'orders', component: ManageOrdersComponent },
      { path: 'product/form/:id', component: ProductFormComponent }, 
      { path: 'product/form', component: ProductFormComponent },
    ]
  },
  { path: 'unauthorized', component: UnauthorizedComponent },
  {
    
    path: 'checkout',
    component: CheckoutComponent,
    canActivate: [authGuard]
  },
  {
    path: 'auth', 
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'verify-email', component: VerifyEmailComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path: 'reset-password', component: ResetPasswordComponent },
      
    ]
  },
  { path: '', component:HomeComponent },
  { path: '**', redirectTo: '' }
];