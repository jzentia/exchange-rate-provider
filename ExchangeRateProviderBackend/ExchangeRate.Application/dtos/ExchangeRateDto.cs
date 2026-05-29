using System;
using System.Collections.Generic;
using System.Text;

namespace ExchangeRate.Application.dtos
{
    public class ExchangeRateDto
    {
        public string Currency { get; set; } = string.Empty;

        public decimal Rate { get; set; }

        public int Amount { get; set; }

        public string CurrencyCode { get; set; } = string.Empty;
        public string Country { get; set; } = string.Empty;
        public int Order { get; set; }
    }
}
