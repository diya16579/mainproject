import { Component } from '@angular/core';
import { RouterLink, Router } from "@angular/router";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  searchTerm: string = '';

  constructor(private router: Router) { }

  onSearch() {
    if (this.searchTerm) {
      this.router.navigate(['/card'], { queryParams: { search: this.searchTerm } });
    }
  }
}
