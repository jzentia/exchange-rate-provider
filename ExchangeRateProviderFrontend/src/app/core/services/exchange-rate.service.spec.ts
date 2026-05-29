import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';
import { ExchangeRateService } from './exchange-rate.service';

describe('ExchangeRateService', () => {
  let service: ExchangeRateService;
  let httpMock: HttpTestingController;

  const apiUrl = environment.apiUrl + environment.exchangeRatesPath;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(ExchangeRateService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should map API currencyCode to code', () => {
    service.getRates().subscribe((rates) => {
      expect(rates[0].code).toBe('EUR');
      expect(rates[0].currency).toBe('euro');
    });

    const request = httpMock.expectOne(apiUrl);
    request.flush([
      {
        country: 'Eurozone',
        currency: 'euro',
        amount: 1,
        currencyCode: 'EUR',
        rate: 25.5,
      },
    ]);
  });
});
