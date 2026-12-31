import { Component } from '@angular/core';
import { ShortUrlList } from '../../components/short-url-list/short-url-list';

@Component({
  selector: 'app-home',
  imports: [ShortUrlList],
  templateUrl: './home.html',
})
export class Home {}
