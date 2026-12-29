import { Component } from '@angular/core';
import { ShortUrlList } from './components/short-url-list/short-url-list';

@Component({
  selector: 'app-root',
  imports: [ShortUrlList],
  templateUrl: './app.html',
})
export class App {}
