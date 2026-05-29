using ExchangeRate.Application.dtos;
using ExchangeRate.Application.interfaces;
using ExchangeRate.Infrastructure.httpclients;
using System;
using System.Collections.Generic;
using System.Text;

namespace ExchangeRate.Infrastructure.providers
{
    public class CnbExchangeRateProvider : IExchangeRateProvider
    {
        private readonly CnbAPIClients _client;

        public CnbExchangeRateProvider(CnbAPIClients client)
        {
            _client = client;
        }

        public async Task<List<ExchangeRateDto>> GetRatesAsync()
        {
            try
            {
                var response = await _client.GetRatesAsync();

                if (response?.rates == null)
                    return new List<ExchangeRateDto>();

                return response.rates.Select(x => new ExchangeRateDto
                {
                    CurrencyCode = x.CurrencyCode,
                    Currency = x.Currency,
                    Rate = x.Rate,
                    Amount = x.Amount,
                    Country = x.Country,
                    Order = x.Order
                }).ToList();
            }
            catch (Exception ex)
            {
                throw new Exception("Failed to fetch CNB exchange rates", ex);
            }
        }   
    }
}
