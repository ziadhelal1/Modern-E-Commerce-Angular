import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import AOS from 'aos';



@Component({
  selector: 'app-root',
  imports: [HeaderComponent,FooterComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 ngOnInit() {
    AOS.init({
      duration: 800, 
      once: true,      
      easing: 'ease-in-out'
    });
  }
  protected readonly title = signal('E-CommerceApp');
}
