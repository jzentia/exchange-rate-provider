import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ExchangeRate } from '../../models/exchange-rate.model';
import { ExchangeRateService } from '../../core/services/exchange-rate.service';
import { ExchangeRatesComponent } from './exchange-rates.component';

describe('ExchangeRatesComponent', () => {
  let component: ExchangeRatesComponent;
  let fixture: ComponentFixture<ExchangeRatesComponent>;
  let serviceSpy: jasmine.SpyObj<ExchangeRateService>;

  const mockRates: ExchangeRate[] = Array.from({ length: 15 }, (_, index) => ({
    country: `Country ${index}`,
    currency: `currency-${index}`,
    amount: index + 1,
    code: `C${String(index).padStart(2, '0')}`,
    rate: 10 + index,
  }));

  beforeEach(async () => {
    serviceSpy = jasmine.createSpyObj('ExchangeRateService', ['getRates']);

    await TestBed.configureTestingModule({
      imports: [ExchangeRatesComponent],
      providers: [{ provide: ExchangeRateService, useValue: serviceSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(ExchangeRatesComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    serviceSpy.getRates.and.returnValue(of(mockRates));
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should render rates in the table when data loads', () => {
    serviceSpy.getRates.and.returnValue(of(mockRates));
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain('C00');
    expect(element.textContent).toContain('currency-0');
  });

  it('should paginate with default page size of 10', () => {
    serviceSpy.getRates.and.returnValue(of(mockRates));
    fixture.detectChanges();

    expect(component.paginatedRates.length).toBe(10);
    expect(component.totalPages).toBe(2);
  });

  it('should filter rates after debounced search', fakeAsync(() => {
    serviceSpy.getRates.and.returnValue(of(mockRates));
    fixture.detectChanges();

    component.searchControl.setValue('C14');
    tick(400);
    fixture.detectChanges();

    expect(component.totalFiltered).toBe(1);
    expect(component.paginatedRates[0].code).toBe('C14');
  }));

  it('should sort rates when a sortable header is clicked', () => {
    serviceSpy.getRates.and.returnValue(of(mockRates));
    fixture.detectChanges();

    component.onSort('rate');
    expect(component.sortColumn).toBe('rate');
    expect(component.sortDirection).toBe('asc');
    expect(component.paginatedRates[0].rate).toBe(10);

    component.onSort('rate');
    expect(component.sortDirection).toBe('desc');
    expect(component.paginatedRates[0].rate).toBe(24);
  });

  it('should show an error message when the API call fails', () => {
    serviceSpy.getRates.and.returnValue(
      throwError(() => new Error('Network error')),
    );
    fixture.detectChanges();

    expect(component.error).toContain('Failed to load');
    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain('Failed to load');
  });

  it('should show empty state when no rates are returned', () => {
    serviceSpy.getRates.and.returnValue(of([]));
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain('No exchange rate data');
  });

  it('should show no-results message when search matches nothing', fakeAsync(() => {
    serviceSpy.getRates.and.returnValue(of(mockRates));
    fixture.detectChanges();

    component.searchControl.setValue('zzz-no-match');
    tick(400);
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain('No currencies match your search');
  }));
});
