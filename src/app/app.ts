import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderLayoutComponent } from './shared/header-layout/header-layout';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderLayoutComponent, ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-basic-project');

  
}
