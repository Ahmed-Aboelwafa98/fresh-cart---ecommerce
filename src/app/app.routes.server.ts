import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'product-details/:slug/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'address/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'order-details/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'category-products/:slug/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'brand-products/:slug/:id',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
