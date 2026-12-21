package com.support.ticketmanagement.dto;

import com.support.ticketmanagement.entity.Ticket;
import com.support.ticketmanagement.entity.TicketCategory;
import com.support.ticketmanagement.entity.TicketPriority;
import com.support.ticketmanagement.entity.TicketStatus;

import java.time.LocalDateTime;

public record TicketResponse(
        Long id,
        String title,
        String description,
        TicketStatus status,
        TicketCategory category,
        TicketPriority priority,
        String createdByEmail,
        String assignedTeam,
        LocalDateTime createdAt,
        LocalDateTime assignedAt,
        LocalDateTime resolvedAt,
        LocalDateTime closedAt
) {
    public static TicketResponse from(Ticket ticket) {
        return new TicketResponse(
                ticket.getId(),
                ticket.getTitle(),
                ticket.getDescription(),
                ticket.getStatus(),
                ticket.getCategory(),
                ticket.getPriority(),
                ticket.getCreatedBy().getEmail(),
                ticket.getAssignedTeam(),
                ticket.getCreatedAt(),
                ticket.getAssignedAt(),
                ticket.getResolvedAt(),
                ticket.getClosedAt()
        );
    }
}