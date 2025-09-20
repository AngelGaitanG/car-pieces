import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('../app/features/home/home.component').then((mod) => mod.HomeComponent),
    },
    {
        path: 'products',
        loadComponent: () => import('./features/products/products.component').then((mod) => mod.ProductsComponent),
    },
    {
        path: 'product/:id',
        loadComponent: () => import('./features/product-detail/product-detail.component').then((mod) => mod.ProductDetailComponent),
    },
    {
        path: 'auth',
        loadComponent: () => import('./shared/auth-layout/auth-layout.component').then((mod) => mod.AuthLayoutComponent),
        children: [
            {
                path: 'login',
                loadComponent: () => import('./features/auth/login/login.component').then((mod) => mod.LoginComponent)
            },
            {
                path: 'register',
                loadComponent: () => import('./features/auth/register/register.component').then((mod) => mod.RegisterComponent)
            },
            {
                path: '',
                redirectTo: 'login',
                pathMatch: 'full'
            }
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];
