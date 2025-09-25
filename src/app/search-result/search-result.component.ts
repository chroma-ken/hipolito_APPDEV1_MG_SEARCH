import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-search-result',
  imports: [CommonModule],
  templateUrl: './search-result.component.html',
  styleUrl: './search-result.component.css'
})
export class SearchResultComponent {
  title = '';
  description = '';
  url = '';


  constructor(private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      this.title = params['title'];
      this.description = params['description'];
      this.url = params ['url'];
    });
  }

}
