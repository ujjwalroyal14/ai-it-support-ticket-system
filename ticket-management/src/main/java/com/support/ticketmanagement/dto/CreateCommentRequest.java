package com.support.ticketmanagement.dto;

import jakarta.validation.constraints.NotBlank;

public record CreateCommentRequest(
        @NotBlank(message = "Message is required")
        String message
) {
}