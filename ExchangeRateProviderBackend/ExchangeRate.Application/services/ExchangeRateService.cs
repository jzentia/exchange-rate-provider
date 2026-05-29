using ExchangeRate.Application.dtos;
using ExchangeRate.Application.interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace ExchangeRate.Application.services
{
    public class ExchangeRateService
    {
        private readonly IExchangeRateProvider _provider;

        public ExchangeRateService(IExchangeRateProvider provider)
        {
            _provider = provider;
        }

        public Task<List<ExchangeRateDto>> GetRatesAsync()
        {
            return _provider.GetRatesAsync();
        }
    }
}
