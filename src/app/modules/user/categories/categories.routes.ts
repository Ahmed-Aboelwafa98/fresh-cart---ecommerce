import { Routes } from "@angular/router";

export const CATEGORIES_ROUTES: Routes = [
    {
        path: 'categories',
        loadComponent: () => import('./pages/category/category.component').then((c) => c.CategoryComponent),
        title: 'Categories'
    },
    {
        path: 'category-products/:slug/:id',
        loadComponent: () => import('./pages/category-products/category-products.component').then((c) => c.CategoryProductsComponent),
        title: 'Categories'
    }
]