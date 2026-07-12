import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  Injector,
  signal,
  ViewChild,
  WritableSignal,
} from '@angular/core';
import { SearchDropdown } from '../search-dropdown/search-dropdown';

@Component({
  selector: 'tile-expert-nav-bar',
  imports: [SearchDropdown],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavBar {
  isSearch: WritableSignal<boolean> = signal(false);

  @ViewChild(SearchDropdown, { static: false }) dropdown!: SearchDropdown;
  private injector = inject(Injector);

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as Element;
    if (target && target.closest('tile-expert-search-dropdown')) {
      return;
    }
    if (target && target.closest('button')) {
      return;
    }
    if (target && target.closest('nav')) {
      this.isSearch.set(false);
    }
  }

  openMobileSearch() {
    this.isSearch.set(true);
    afterNextRender(
      () => {
        this.dropdown?.focus.set(true);
      },
      { injector: this.injector },
    );
  }
}
