import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { LucideTrash } from '@lucide/angular';
import { ShortUrl } from '../../models/short-url';

@Component({
  selector: 'app-short-url-card',
  imports: [DatePipe, DecimalPipe, LucideTrash],
  styleUrl: './short-url-card.css',
  templateUrl: './short-url-card.html',
})
export class ShortUrlCard {
  readonly shortUrl = input.required<ShortUrl>();
  readonly deleteRequested = output<ShortUrl>();

  protected requestDelete(): void {
    this.deleteRequested.emit(this.shortUrl());
  }
}
