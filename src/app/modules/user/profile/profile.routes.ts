import { Routes } from "@angular/router";
import path from "path";

export const PROFILE_ROUTES: Routes = [
    {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.component').then((c) => c.ProfileComponent),
        children: [
            {
                path: 'update-data',
                loadComponent: () => import('./pages/update-data/update-data.component').then((c) => c.UpdateDataComponent),
                title: 'Update Data'
            },
            {
                path: 'update-password',
                loadComponent: () => import('./pages/update-password/update-password.component').then((c) => c.UpdatePasswordComponent),
                title: 'Update Password'
            }
        ],
        title: 'Profile'
    },
    // {
    //     path: 'update-data',
    //     loadComponent: () => import('./pages/update-data/update-data.component').then((c) => c.UpdateDataComponent),
    //     title: 'Update Data'
    // },
    // {
    //     path: 'update-password',
    //     loadComponent: () => import('./pages/update-password/update-password.component').then((c) => c.UpdatePasswordComponent),
    //     title: 'Update Password'
    // }
]