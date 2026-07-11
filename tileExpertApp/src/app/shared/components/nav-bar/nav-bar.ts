import { Component } from '@angular/core';
import { SearchDropdown } from '../search-dropdown/search-dropdown';

@Component({
  selector: 'tile-expert-nav-bar',
  imports: [SearchDropdown],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  isSearch = false;
}
