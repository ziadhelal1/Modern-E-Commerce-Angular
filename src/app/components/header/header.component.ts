import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, NavigationEnd, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Location } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  private router = inject(Router);
  private location = inject(Location);
  public cartService = inject(CartService);
  public authService = inject(AuthService);
  private categoryService = inject(CategoryService);
  
  categories = signal<any[]>([]);
  currentFragment = signal<string | null>(null);

  ngOnInit(): void {
    this.loadCategories();
    this.listenToUrlChanges();
  }

  private listenToUrlChanges() {
    this.updateFragment(this.location.path(true));

    this.location.onUrlChange((url) => {
      this.updateFragment(url);
    });

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateFragment(this.router.url);
    });
  }

  private updateFragment(url: string) {
    const fragment = url.split('#')[1] || null;
    this.currentFragment.set(fragment);
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (res) => this.categories.set(res.items),
      error: (err) => console.error('Error fetching categories', err)
    });
  }

  onLogout() {
    this.authService.logout().subscribe();
  }

  isHomeActive(): boolean {
    return this.currentFragment() === null || this.currentFragment() === 'home-section';
  }
}