
using ExchangeRate.Application.interfaces;
using ExchangeRate.Application.services;
using ExchangeRate.Infrastructure.httpclients;
using ExchangeRate.Infrastructure.providers;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen();

builder.Services.AddHttpClient<CnbAPIClients>();

// Configuration
var cnbUrl = builder.Configuration["ExternalApis:CnbBaseUrl"];

// HttpClient (Infrastructure)
builder.Services.AddHttpClient<CnbAPIClients>(client =>
{
    client.BaseAddress = new Uri(cnbUrl);
});

builder.Services.AddScoped<IExchangeRateProvider, CnbExchangeRateProvider>();
builder.Services.AddScoped<ExchangeRateService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy =>
        {
            policy.AllowAnyOrigin()
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

// Swagger middleware
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowAngular");

app.MapControllers();

app.Run();