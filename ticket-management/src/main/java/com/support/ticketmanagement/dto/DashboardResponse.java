package com.support.ticketmanagement.dto;

public record DashboardResponse(
        long totalTickets,
        long openTickets,
        long assignedTickets,
        long inProgressTickets,
        long resolvedTickets,
        long closedTickets,
        long reopenedTickets,
        double averageResolutionHours
) {
}