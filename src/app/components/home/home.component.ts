import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, Location } from '@angular/common';
import { HeroComponent } from '../hero/hero.component';
import { ProductsComponent } from '../products/products.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroComponent, ProductsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  private router = inject(Router);
  private location = inject(Location);

  ngOnInit() {
   
    const options = { 
      root: null, 
      threshold: 0.2, 
      rootMargin: "-80px 0px -30% 0px" 
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        console.log(`Section ${entry.target.id} is intersecting: ${entry.isIntersecting}`);
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          this.updateUrlSilently(id);
        }
      });
    }, options);

    const sections = document.querySelectorAll('#home-section, #products-section');
    sections.forEach((section) => observer.observe(section));
  }

  private updateUrlSilently(id: string | null) {
    
    const urlTree = this.router.createUrlTree([], { 
      fragment: id === 'home-section' ? undefined : id!, 
      queryParamsHandling: 'preserve' 
    });

    const url = this.router.serializeUrl(urlTree);
    
    this.location.go(url);
  }
}