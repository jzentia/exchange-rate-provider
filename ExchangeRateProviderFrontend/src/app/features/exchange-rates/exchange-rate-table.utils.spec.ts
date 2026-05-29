import { ExchangeRate } from '../../models/exchange-rate.model';
import {
  DEFAULT_PAGE_SIZE,
  filterExchangeRates,
  getTotalPages,
  paginateExchangeRates,
  sortExchangeRates,
} from './exchange-rate-table.utils';

const sampleRates: ExchangeRate[] = [
  {
    country: 'Australia',
    currency: 'dollar',
    amount: 1,
    code: 'AUD',
    rate: 15.1,
  },
  {
    country: 'Eurozone',
    currency: 'euro',
    amount: 1,
    code: 'EUR',
    rate: 25.5,
  },
  {
    country: 'Japan',
    currency: 'yen',
    amount: 100,
    code: 'JPY',
    rate: 16.2,
  },
];

describe('exchange-rate-table.utils', () => {
  describe('filterExchangeRates', () => {
    it('returns all rates when query is empty', () => {
      expect(filterExchangeRates(sampleRates, '')).toEqual(sampleRates);
    });

    it('filters by currency code', () => {
      expect(filterExchangeRates(sampleRates, 'eur')).toEqual([sampleRates[1]]);
    });

    it('filters by currency name', () => {
      expect(filterExchangeRates(sampleRates, 'yen')).toEqual([sampleRates[2]]);
    });
  });

  describe('sortExchangeRates', () => {
    it('sorts by code ascending', () => {
      const sorted = sortExchangeRates(sampleRates, 'code', 'asc');
      expect(sorted.map((r) => r.code)).toEqual(['AUD', 'EUR', 'JPY']);
    });

    it('sorts by rate descending', () => {
      const sorted = sortExchangeRates(sampleRates, 'rate', 'desc');
      expect(sorted.map((r) => r.rate)).toEqual([25.5, 16.2, 15.1]);
    });
  });

  describe('paginateExchangeRates', () => {
    it('returns the first page', () => {
      const page = paginateExchangeRates(sampleRates, 1, 2);
      expect(page.length).toBe(2);
      expect(page[0].code).toBe('AUD');
    });

    it('returns the second page', () => {
      const page = paginateExchangeRates(sampleRates, 2, 2);
      expect(page.length).toBe(1);
      expect(page[0].code).toBe('JPY');
    });
  });

  describe('getTotalPages', () => {
    it('calculates pages for default page size', () => {
      const many = Array.from({ length: 25 }, (_, i) => ({
        ...sampleRates[0],
        code: `C${i}`,
      }));
      expect(getTotalPages(many.length, DEFAULT_PAGE_SIZE)).toBe(3);
    });
  });
});
