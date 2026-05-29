using ExchangeRate.Application.services;
using Microsoft.AspNetCore.Mvc;

namespace ExchangeRate.API.Controllers
{
    [ApiController]
    [Route("api/exchange-rates")]
    public class ExchangeRatesController : ControllerBase
    {
        private readonly ExchangeRateService _service;

        public ExchangeRatesController(ExchangeRateService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var result = await _service.GetRatesAsync();
            return Ok(result);
        }
    }
}
