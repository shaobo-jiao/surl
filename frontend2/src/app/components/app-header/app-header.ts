import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavLink } from '../nav-link/nav-link';

@Component({
  selector: 'app-header',
  imports: [RouterLink, NavLink],
  templateUrl: './app-header.html',
})
export class AppHeader {}
