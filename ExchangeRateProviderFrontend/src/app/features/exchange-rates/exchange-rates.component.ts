import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DecimalPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { ExchangeRateService } from '../../core/services/exchange-rate.service';
import { ExchangeRate } from '../../models/exchange-rate.model';
import {
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  SortDirection,
  SortableColumn,
  clampPage,
  filterExchangeRates,
  getTotalPages,
  paginateExchangeRates,
  sortExchangeRates,
} from './exchange-rate-table.utils';

@Component({
  selector: 'app-exchange-rates',
  imports: [DecimalPipe, ReactiveFormsModule],
  templateUrl: './exchange-rates.component.html',
  host: { class: 'block h-full min-h-0' },
})
export class ExchangeRatesComponent implements OnInit {
  private readonly service = inject(ExchangeRateService);
  private readonly destroyRef = inject(DestroyRef);

  readonly pageSizeOptions = PAGE_SIZE_OPTIONS;
  readonly searchControl = new FormControl('', { nonNullable: true });

  allRates: ExchangeRate[] = [];
  loading = false;
  error = '';
  searchQuery = '';

  sortColumn: SortableColumn = 'country';
  sortDirection: SortDirection = 'asc';
  currentPage = 1;
  pageSize = DEFAULT_PAGE_SIZE;

  ngOnInit(): void {
    this.setupSearch();
    this.loadRates();
  }

  get filteredRates(): ExchangeRate[] {
    return filterExchangeRates(this.allRates, this.searchQuery);
  }

  get sortedRates(): ExchangeRate[] {
    return sortExchangeRates(
      this.filteredRates,
      this.sortColumn,
      this.sortDirection,
    );
  }

  get paginatedRates(): ExchangeRate[] {
    return paginateExchangeRates(
      this.sortedRates,
      this.currentPage,
      this.pageSize,
    );
  }

  get totalFiltered(): number {
    return this.filteredRates.length;
  }

  get totalPages(): number {
    return getTotalPages(this.totalFiltered, this.pageSize);
  }

  get pageStart(): number {
    if (this.totalFiltered === 0) {
      return 0;
    }
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get pageEnd(): number {
    if (this.totalFiltered === 0) {
      return 0;
    }
    return Math.min(this.currentPage * this.pageSize, this.totalFiltered);
  }

  get hasActiveSearch(): boolean {
    return this.searchQuery.trim().length > 0;
  }

  get showTable(): boolean {
    return !this.loading && this.allRates.length > 0;
  }

  get showNoSearchResults(): boolean {
    return (
      !this.loading &&
      this.allRates.length > 0 &&
      this.totalFiltered === 0 &&
      !this.error
    );
  }

  loadRates(): void {
    this.loading = true;
    this.error = '';

    this.service.getRates().subscribe({
      next: (data) => {
        this.allRates = data;
        this.loading = false;
        this.currentPage = 1;
      },
      error: () => {
        this.error = 'Failed to load exchange rates. Please try again.';
        this.loading = false;
      },
    });
  }

  onSort(column: SortableColumn): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.currentPage = 1;
  }

  sortIcon(column: SortableColumn): string {
    if (this.sortColumn !== column) {
      return '↕';
    }
    return this.sortDirection === 'asc' ? '↑' : '↓';
  }

  sortAriaSort(column: SortableColumn): 'ascending' | 'descending' | 'none' {
    if (this.sortColumn !== column) {
      return 'none';
    }
    return this.sortDirection === 'asc' ? 'ascending' : 'descending';
  }

  onPageSizeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.pageSize = Number(select.value);
    this.currentPage = 1;
  }

  goToPage(page: number): void {
    this.currentPage = clampPage(page, this.totalPages);
  }

  goToPreviousPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  goToNextPage(): void {
    this.goToPage(this.currentPage + 1);
  }

  clearSearch(): void {
    this.searchControl.setValue('');
  }

  private setupSearch(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((value) => {
        this.searchQuery = value;
        this.currentPage = 1;
      });
  }
}
