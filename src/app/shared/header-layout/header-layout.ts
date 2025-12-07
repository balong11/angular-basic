import { Component } from '@angular/core';
import { RouterLink} from '@angular/router';


@Component({
selector: 'header-layout',
standalone: true,
imports: [RouterLink],
templateUrl: './header-layout.component.html',
styleUrls: ['./header-layout.css']
})
export class HeaderLayoutComponent {}