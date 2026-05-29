using ExchangeRate.Application.dtos;
using System;
using System.Collections.Generic;
using System.Text;

namespace ExchangeRate.Application.interfaces
{
    public interface IExchangeRateProvider
    {
        Task<List<ExchangeRateDto>> GetRatesAsync();
    }
}
