import { Component, signal } from '@angular/core';
import { NavBar } from './shared/components/nav-bar/nav-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [NavBar],
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('tileExpertApp');
}
