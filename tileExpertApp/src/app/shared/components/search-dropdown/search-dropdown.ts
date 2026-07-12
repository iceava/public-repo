import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  HostListener,
  inject,
  model,
  output,
} from '@angular/core';

@Component({
  selector: 'tile-expert-search-dropdown',
  imports: [],
  templateUrl: './search-dropdown.html',
  styleUrl: './search-dropdown.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchDropdown {
  focus = model(false);

  dropDownEmitEvent = output<boolean>();

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as Element;

    if (target && !target.closest('tile-expert-search-dropdown')) {
      this.focus.set(false);
    }
  }

  protected closeMobileSearch() {
    this.focus.set(false);
    this.dropDownEmitEvent.emit(false);
  }
}
