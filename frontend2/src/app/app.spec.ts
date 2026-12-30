import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { API_BASE_URL } from './config/api-base-url';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: API_BASE_URL, useValue: '/api' }],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});
