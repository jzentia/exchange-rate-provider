import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ExchangeRate } from '../../models/exchange-rate.model';
import { map, Observable } from 'rxjs';

/** Shape returned by the .NET API (camelCase JSON). */
interface ExchangeRateApiDto {
  country: string;
  currency: string;
  amount: number;
  currencyCode: string;
  rate: number;
  order?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ExchangeRateService {
  private readonly apiUrl =
    environment.apiUrl + environment.exchangeRatesPath;

  constructor(private http: HttpClient) {}

  getRates(): Observable<ExchangeRate[]> {
    return this.http
      .get<ExchangeRateApiDto[]>(this.apiUrl)
      .pipe(map((rates) => rates.map((dto) => this.toExchangeRate(dto))));
  }

  private toExchangeRate(dto: ExchangeRateApiDto): ExchangeRate {
    return {
      country: dto.country,
      currency: dto.currency,
      amount: dto.amount,
      code: dto.currencyCode,
      rate: dto.rate,
      order: dto.order,
    };
  }
}
