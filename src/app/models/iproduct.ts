export interface IProductVariant {
    id: number;
    sku: string;
    priceDelta: number;
    finalPrice: number;
    stockQuantity: number;
    images: IProductImage[];
}


export interface IProduct {
    id: number;
    name: string;
    description?: string;
    basePrice: number;
    categoryId: number;
    categoryName: string;
    mainImageUrl?: string;
    variants: IProductVariant[];
    images: IProductImage[];
    quantity?: number; 
}
export interface IProductImage {
    url: string;
    isMain: boolean;
    altText?: string;
}

