import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice } from '../apiservice';
import { RouterLink, ActivatedRoute } from "@angular/router";

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  // repeat=Array.from({length:6});
  products: any[] = [];
  constructor(private apiservice: Apiservice, private cdr: ChangeDetectorRef, private route: ActivatedRoute) { }
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const searchTerm = params['search'];
      if (searchTerm) {
        this.apiservice.searchProducts(searchTerm).subscribe((data: any) => {
          this.products = data.products;
          this.cdr.detectChanges();
        });
      } else {
        this.apiservice.getProduct().subscribe((data: any) => {
          this.products = data.products;
          this.cdr.detectChanges();
        });
      }
    });
  }
}
