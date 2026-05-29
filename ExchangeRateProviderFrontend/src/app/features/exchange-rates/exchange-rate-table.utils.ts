import { ExchangeRate } from '../../models/exchange-rate.model';

export type SortableColumn = 'country'| 'code' | 'currency' | 'amount' | 'rate';
export type SortDirection = 'asc' | 'desc';

export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

export function filterExchangeRates(
  rates: ExchangeRate[],
  query: string,
): ExchangeRate[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return rates;
  }

  return rates.filter(
    (rate) =>
      rate.code.toLowerCase().includes(normalized) ||
      rate.currency.toLowerCase().includes(normalized),
  );
}

export function sortExchangeRates(
  rates: ExchangeRate[],
  column: SortableColumn,
  direction: SortDirection,
): ExchangeRate[] {
  const sorted = [...rates].sort((a, b) => {
    switch (column) {
      case 'country':
        return a.country.localeCompare(b.country, undefined, {sensitivity: 'base'})
      case 'code':
        return a.code.localeCompare(b.code, undefined, { sensitivity: 'base' });
      case 'currency':
        return a.currency.localeCompare(b.currency, undefined, {
          sensitivity: 'base',
        });
      case 'amount':
        return a.amount - b.amount;
      case 'rate':
        return a.rate - b.rate;
      default:
        return 0;
    }
  });

  return direction === 'desc' ? sorted.reverse() : sorted;
}

export function paginateExchangeRates<T>(
  items: T[],
  page: number,
  pageSize: number,
): T[] {
  const safePage = Math.max(1, page);
  const start = (safePage - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export function getTotalPages(totalItems: number, pageSize: number): number {
  if (totalItems === 0) {
    return 1;
  }
  return Math.ceil(totalItems / pageSize);
}

export function clampPage(page: number, totalPages: number): number {
  return Math.min(Math.max(1, page), totalPages);
}
