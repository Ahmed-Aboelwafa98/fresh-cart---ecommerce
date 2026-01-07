import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http: HttpClient) { }

  getAllProducts(pageNumber: number = 1): Observable<any> {
    return this.http.get(environment.apiUrl + `products?page=${pageNumber}`)
  }

  getProductById(id: string): Observable<any> {
    return this.http.get(environment.apiUrl + 'products/' + id)
  }

  getProductByCategoryId(categoryId: string): Observable<any> {
    return this.http.get(environment.apiUrl + `products?category[in]=${categoryId}`)
  }

  getProductByBrandId(brandId: string): Observable<any> {
    return this.http.get(environment.apiUrl + `products?brand=${brandId}`)
  }
}
