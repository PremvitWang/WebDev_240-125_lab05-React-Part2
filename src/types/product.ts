export interface Category {
    id: number;
    name: string;
}

export interface Product {
    id: number ;
    name: string ;
    price: number ;
    stock: number ;
    isActive: boolean ;
    category: Category ; 
}

export interface CategorySummary {
    categoryId: number;
    categoryName: string;
    productCount: number;
    totalStockValue: number;
}