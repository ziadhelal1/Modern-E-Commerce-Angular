import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { AdminProductService } from '../../services/admin-product';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ICategory } from '../../models/icategory';
import { IProduct, IProductVariant, IProductImage } from '../../models/iproduct'; // تأكد من المسار

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private adminService = inject(AdminProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  categories = signal<ICategory[]>([]);
  productForm: FormGroup;
  isEditMode = false;
  productId: number | null = null;
  isLoading = signal(false);

  constructor() {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      basePrice: [0, [Validators.required, Validators.min(1)]],
      categoryId: [null, Validators.required],
      productImages: this.fb.array([]),
      variants: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.adminService.getCategories().subscribe({
      next: (data: any) => this.categories.set(data.items || data),
      error: () => alert('Failed to load categories')
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.productId = +id;
      this.loadProductData(this.productId);
    } else {
      this.addProductImage();
      this.addVariant();
    }
  }

  onFileSelected(event: any, control: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        control.setValue(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }

 
  createVariantGroup(variant: IProductVariant | null = null): FormGroup {
    const imageUrlsArray = variant?.images && variant.images.length > 0
      ? variant.images.map((img: IProductImage) => this.fb.control(img.url))
      : [this.fb.control('')];

    return this.fb.group({
      sku: [variant?.sku || '', Validators.required],
      priceDelta: [variant?.priceDelta || 0],
      stockQuantity: [variant?.stockQuantity || 0, [Validators.min(0)]],
      imageUrls: this.fb.array(imageUrlsArray)
    });
  }

  // Getters
  get variants(): FormArray { return this.productForm.get('variants') as FormArray; }
  get productImages(): FormArray { return this.productForm.get('productImages') as FormArray; }
  getVariantImages(index: number): FormArray {
    return this.variants.at(index).get('imageUrls') as FormArray;
  }

  addProductImage() { this.productImages.push(this.fb.control('')); }
  removeProductImage(index: number) { this.productImages.removeAt(index); }
  
  addVariant() { this.variants.push(this.createVariantGroup()); }
  removeVariant(index: number) { if (this.variants.length > 1) this.variants.removeAt(index); }

  addVariantImage(vIndex: number) { this.getVariantImages(vIndex).push(this.fb.control('')); }
  removeVariantImage(vIndex: number, iIndex: number) { this.getVariantImages(vIndex).removeAt(iIndex); }

  loadProductData(id: number) {
    this.isLoading.set(true);
    this.adminService.getProductById(id).subscribe({
      next: (response: any) => {
        const product: IProduct = response.dto || response; 

        this.productForm.patchValue({
          name: product.name,
          description: product.description,
          basePrice: product.basePrice,
          categoryId: product.categoryId
        });

        if (product.images && product.images.length > 0) {
          this.productImages.clear();
          product.images.forEach((img: IProductImage) => {
            this.productImages.push(this.fb.control(img.url));
          });
        }

        if (product.variants && product.variants.length > 0) {
          this.variants.clear();
          product.variants.forEach((v: IProductVariant) => {
            this.variants.push(this.createVariantGroup(v));
          });
        }
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const formValue = this.productForm.value;

    const productDto = {
      id: Number(this.productId) || 0,
      Name: formValue.name,
      Description: formValue.description,
      BasePrice: Number(formValue.basePrice),
      CategoryId: Number(formValue.categoryId),
      ImageUrls: formValue.productImages.filter((url: string) => url && url.trim() !== ''),
      Variants: formValue.variants.map((v: any) => ({
        Sku: v.sku,
        PriceDelta: Number(v.priceDelta),
        StockQuantity: Number(v.stockQuantity),
        ImageUrls: v.imageUrls.filter((url: string) => url && url.trim() !== '')
      }))
    };

    const command = this.isEditMode ? { id: this.productId, dto: productDto } : { dto: productDto };
    const request = this.isEditMode 
      ? this.adminService.updateProduct(this.productId!, command) 
      : this.adminService.createProduct(command);

    request.subscribe({
      next: () => this.onSuccess(),
      error: () => { this.isLoading.set(false); alert('Operation failed'); }
    });
  }

  private onSuccess() {
    alert(this.isEditMode ? 'Product Updated!' : 'Product Created!');
    this.router.navigate(['/admin/products']);
  }
}