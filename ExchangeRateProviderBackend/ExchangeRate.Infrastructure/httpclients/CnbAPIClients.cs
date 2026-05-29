using ExchangeRate.Infrastructure.models;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Text;
using System.Text.Json;

namespace ExchangeRate.Infrastructure.httpclients
{
    public class CnbAPIClients
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;

        public CnbAPIClients(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _configuration = configuration;
        }

        public async Task<CnbResponse> GetRatesAsync()
        {
            var endpoint = _configuration["ExternalApis:CnbEndpoint"];

            var response = await _httpClient.GetStringAsync(endpoint);

            var options = new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            };


            return JsonSerializer.Deserialize<CnbResponse>(response, options);
        }
    }
}
