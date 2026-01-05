import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http: HttpClient) { }
  getProduct() {
    return this.http.get("https://dummyjson.com/products")
  }
  getSingleProduct(id: string) {
    return this.http.get('https://dummyjson.com/products/' + id);
  }

  searchProducts(query: string) {
    return this.http.get(`https://dummyjson.com/products/search?q=${query}`);
  }
}
