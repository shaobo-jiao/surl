import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { ShortUrl } from '../../models/short-url';

@Component({
  selector: 'app-short-url-card',
  imports: [DatePipe, DecimalPipe],
  styleUrl: './short-url-card.css',
  templateUrl: './short-url-card.html',
})
export class ShortUrlCard {
  readonly shortUrl = input.required<ShortUrl>();
}
