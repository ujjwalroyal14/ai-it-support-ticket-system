package com.support.ticketmanagement.service;

import com.support.ticketmanagement.entity.TicketCategory;
import com.support.ticketmanagement.entity.TicketPriority;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class TicketPredictionService {

    private final HttpClient httpClient;

    public TicketPredictionService() {
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();
    }

    public Prediction predict(String title, String description) {
        String requestJson = String.format(
                "{\"title\":\"%s\",\"description\":\"%s\"}",
                escapeJson(title),
                escapeJson(description)
        );

        byte[] requestBytes = requestJson.getBytes(
                java.nio.charset.StandardCharsets.UTF_8
        );

        HttpRequest request = HttpRequest.newBuilder()
                .version(HttpClient.Version.HTTP_1_1)
                .uri(URI.create("http://127.0.0.1:8000/predict"))
                .timeout(Duration.ofSeconds(15))
                .header("Content-Type", "application/json")
                .header("Accept", "application/json")
                .POST(HttpRequest.BodyPublishers.ofByteArray(requestBytes))
                .build();

        try {
            HttpResponse<String> response = httpClient.send(
                    request,
                    HttpResponse.BodyHandlers.ofString()
            );

            if (response.statusCode() < 200
                    || response.statusCode() >= 300) {
                throw new RuntimeException(
                        "ML service returned HTTP "
                                + response.statusCode()
                                + ": "
                                + response.body()
                );
            }

            String category = extractJsonValue(
                    response.body(),
                    "category"
            );

            String priority = extractJsonValue(
                    response.body(),
                    "priority"
            );

            return new Prediction(
                    TicketCategory.valueOf(category),
                    TicketPriority.valueOf(priority)
            );

        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new RuntimeException(
                    "ML service request was interrupted",
                    exception
            );
        } catch (Exception exception) {
            throw new RuntimeException(
                    "Could not connect to ML service: "
                            + exception.getMessage(),
                    exception
            );
        }
    }

    private String escapeJson(String value) {
        if (value == null) {
            return "";
        }

        return value
                .replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r")
                .replace("\t", "\\t");
    }

    private String extractJsonValue(String json, String fieldName) {
        Pattern pattern = Pattern.compile(
                "\"" + fieldName + "\"\\s*:\\s*\"([^\"]+)\""
        );

        Matcher matcher = pattern.matcher(json);

        if (!matcher.find()) {
            throw new RuntimeException(
                    "ML response does not contain field: "
                            + fieldName
            );
        }

        return matcher.group(1);
    }

    public record Prediction(
            TicketCategory category,
            TicketPriority priority
    ) {
    }
}