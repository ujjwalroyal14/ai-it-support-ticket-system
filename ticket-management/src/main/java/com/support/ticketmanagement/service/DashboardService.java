package com.support.ticketmanagement.service;

import com.support.ticketmanagement.dto.DashboardResponse;
import com.support.ticketmanagement.entity.Ticket;
import com.support.ticketmanagement.entity.TicketStatus;
import com.support.ticketmanagement.repository.TicketRepository;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class DashboardService {

    private final TicketRepository ticketRepository;

    public DashboardService(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    public DashboardResponse getSummary() {
        List<Ticket> tickets = ticketRepository.findAll();

        double averageResolutionHours = tickets.stream()
                .filter(ticket -> ticket.getResolvedAt() != null)
                .mapToLong(ticket -> Duration.between(
                        ticket.getCreatedAt(),
                        ticket.getResolvedAt()
                ).toHours())
                .average()
                .orElse(0.0);

        return new DashboardResponse(
                tickets.size(),
                ticketRepository.countByStatus(TicketStatus.OPEN),
                ticketRepository.countByStatus(TicketStatus.ASSIGNED),
                ticketRepository.countByStatus(TicketStatus.IN_PROGRESS),
                ticketRepository.countByStatus(TicketStatus.RESOLVED),
                ticketRepository.countByStatus(TicketStatus.CLOSED),
                ticketRepository.countByStatus(TicketStatus.REOPENED),
                averageResolutionHours
        );
    }
}