package iocode.web.app.service;

import com.fasterxml.jackson.databind.JsonNode;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

@Component
@RequiredArgsConstructor
@Getter
public class ExchangeRateService {

    private final RestTemplate restTemplate;

    private Map<String, Double> rates = new HashMap<>();

    private final Set<String> CURRENCIES = Set.of(
            "USD", "EUR", "GBP", "JPY", "NGN", "INR"
    );

    @Value("${currencyApiKey}")
    private String apiKey;

    // ✅ SAFE API CALL
    public void getExchangeRate() {
        try {
            String url = "https://api.currencyapi.com/v3/latest?apikey=" + apiKey;

            var response = restTemplate.getForEntity(url, JsonNode.class);
            var body = response.getBody();

            if (body == null || body.get("data") == null) {
                throw new RuntimeException("Invalid API response");
            }

            var data = body.get("data");

            for (var currency : CURRENCIES) {
                if (data.has(currency)) {
                    rates.put(currency, data.get(currency).get("value").doubleValue());
                }
            }

            System.out.println("Updated Rates: " + rates);

        } catch (Exception e) {
            System.out.println("Error fetching exchange rates: " + e.getMessage());
        }
    }

    // ✅ REQUIRED METHOD (FIX)
    public Map<String, Double> getRates() {
        return rates;
    }
}