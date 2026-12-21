package com.support.ticketmanagement.service;

import com.support.ticketmanagement.dto.AssignTicketRequest;
import com.support.ticketmanagement.dto.UpdateTicketStatusRequest;
import com.support.ticketmanagement.dto.CreateTicketRequest;
import com.support.ticketmanagement.dto.TicketResponse;
import com.support.ticketmanagement.dto.UpdateTicketStatusRequest;
import com.support.ticketmanagement.entity.Ticket;
import com.support.ticketmanagement.entity.TicketStatus;
import com.support.ticketmanagement.entity.User;
import com.support.ticketmanagement.repository.TicketRepository;
import com.support.ticketmanagement.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TicketService {

    private final EmailService emailService;
    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final TicketPredictionService predictionService;

    public TicketResponse assignTicket(
            Long ticketId,
            AssignTicketRequest request
    ) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        if (ticket.getStatus() != TicketStatus.OPEN) {
            throw new IllegalArgumentException(
                    "Only OPEN tickets can be assigned"
            );
        }

        ticket.setAssignedTeam(request.team());
        ticket.setStatus(TicketStatus.ASSIGNED);
        ticket.setAssignedAt(java.time.LocalDateTime.now());

        Ticket savedTicket = ticketRepository.save(ticket);

        try {
            emailService.sendTicketAssignedEmail(
                    savedTicket.getCreatedBy().getEmail(),
                    savedTicket.getId(),
                    savedTicket.getAssignedTeam()
            );
        } catch (Exception exception) {
            System.out.println(
                    "Email could not be sent: " + exception.getMessage()
            );
        }

        return TicketResponse.from(savedTicket);
    }

    public TicketResponse updateStatus(
            Long ticketId,
            UpdateTicketStatusRequest request,
            String userEmail
    ) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        TicketStatus currentStatus = ticket.getStatus();
        TicketStatus newStatus = request.status();

        validateTransition(currentStatus, newStatus);

        ticket.setStatus(newStatus);

        if (newStatus == TicketStatus.ASSIGNED
                && ticket.getAssignedAt() == null) {
            ticket.setAssignedAt(java.time.LocalDateTime.now());
        }

        if (newStatus == TicketStatus.RESOLVED
                && ticket.getResolvedAt() == null) {
            ticket.setResolvedAt(java.time.LocalDateTime.now());
        }

        if (newStatus == TicketStatus.CLOSED
                && ticket.getClosedAt() == null) {
            ticket.setClosedAt(java.time.LocalDateTime.now());
        }

        return TicketResponse.from(ticketRepository.save(ticket));
    }

    private void validateTransition(
            TicketStatus currentStatus,
            TicketStatus newStatus
    ) {
        boolean valid = switch (currentStatus) {
            case OPEN -> newStatus == TicketStatus.ASSIGNED;
            case ASSIGNED -> newStatus == TicketStatus.IN_PROGRESS;
            case IN_PROGRESS -> newStatus == TicketStatus.RESOLVED;
            case RESOLVED -> newStatus == TicketStatus.CLOSED;
            default -> false;
        };

        if (!valid) {
            throw new IllegalArgumentException(
                    "Invalid ticket transition from "
                            + currentStatus + " to " + newStatus
            );
        }
    }

    public TicketService(
        TicketRepository ticketRepository,
        UserRepository userRepository,
        TicketPredictionService predictionService,
        EmailService emailService
    ) {
        this.ticketRepository = ticketRepository;
        this.userRepository = userRepository;
        this.predictionService = predictionService;
        this.emailService = emailService;
    }

    public TicketResponse createTicket(
            CreateTicketRequest request,
            String userEmail
    ) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        TicketPredictionService.Prediction prediction =
                predictionService.predict(
                        request.title(),
                        request.description()
                );

        Ticket ticket = Ticket.builder()
                .title(request.title())
                .description(request.description())
                .createdBy(user)
                .status(TicketStatus.OPEN)
                .category(prediction.category())
                .priority(prediction.priority())
                .build();

        Ticket savedTicket = ticketRepository.save(ticket);

        try {
            emailService.sendTicketCreatedEmail(
                    user.getEmail(),
                    savedTicket.getId(),
                    savedTicket.getTitle()
            );
        } catch (Exception exception) {
            System.out.println(
                    "Email could not be sent: " + exception.getMessage()
            );
        }

        return TicketResponse.from(savedTicket);
    }

    public List<TicketResponse> getMyTickets(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ticketRepository.findByCreatedById(user.getId())
                .stream()
                .map(TicketResponse::from)
                .toList();
    }
}