import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminProductService } from '../../services/admin-product';

@Component({
  selector: 'app-manage-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './manage-products.component.html',
  styleUrl: './manage-products.component.css',
})
export class ManageProductsComponent implements OnInit {
  public adminService = inject(AdminProductService);

  searchTerm = signal('');

  ngOnInit() {
    this.adminService.getAdminProducts(
      this.adminService.searchTerm(), 
      undefined, 
      this.adminService.pageNumber()
    );
  }


 onSearch(event: any) {
    const value = event.target.value;
    this.adminService.searchTerm.set(value); 
    this.adminService.getAdminProducts(value, undefined, 1);
  }


 onPageChange(newPage: number) {
    this.adminService.pageNumber.set(newPage);
    this.adminService.getAdminProducts(this.adminService.searchTerm(), undefined, newPage);
  }
  get pageNumbers(): number[] {
    const pages = [];
    for (let i = 1; i <= this.adminService.totalPages(); i++) {
      pages.push(i);
    }
    return pages;
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.adminService.deleteProduct(id).subscribe({
        next: () => {
          this.adminService.getAdminProducts(
            this.searchTerm(),
            undefined,
            this.adminService.pageNumber()
          );
        },
        error: (err) => {
          alert('Error while deleting product');
          console.error(err);
        }
      });
    }
  }
}