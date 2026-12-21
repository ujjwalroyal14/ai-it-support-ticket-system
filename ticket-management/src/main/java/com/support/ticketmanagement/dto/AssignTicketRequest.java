package com.support.ticketmanagement.dto;

import jakarta.validation.constraints.NotBlank;

public record AssignTicketRequest(
        @NotBlank(message = "Team name is required")
        String team
) {
}