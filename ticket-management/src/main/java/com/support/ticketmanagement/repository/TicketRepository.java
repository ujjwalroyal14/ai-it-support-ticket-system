package com.support.ticketmanagement.repository;

import com.support.ticketmanagement.entity.Ticket;
import com.support.ticketmanagement.entity.TicketStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, Long> {

    List<Ticket> findByCreatedById(Long userId);

    List<Ticket> findByAssignedToId(Long userId);

    long countByStatus(TicketStatus status);
}