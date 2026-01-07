import { Routes } from "@angular/router";

export const BRANDS_ROUTES: Routes = [
    {
        path: 'brands',
        loadComponent: () => import('./pages/brands/brands.component').then((c) => c.BrandsComponent),
        title: 'Brands'
    },
    {
        path: 'brand-products/:slug/:id',
        loadComponent: () => import('./pages/brand-products/brand-products.component').then((c) => c.BrandProductsComponent),
        title: 'Brands'
    }
]