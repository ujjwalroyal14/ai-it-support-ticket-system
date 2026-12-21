package com.support.ticketmanagement.service;

import com.support.ticketmanagement.dto.CommentResponse;
import com.support.ticketmanagement.dto.CreateCommentRequest;
import com.support.ticketmanagement.entity.Comment;
import com.support.ticketmanagement.entity.Ticket;
import com.support.ticketmanagement.entity.User;
import com.support.ticketmanagement.repository.CommentRepository;
import com.support.ticketmanagement.repository.TicketRepository;
import com.support.ticketmanagement.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommentService {

    private final CommentRepository commentRepository;
    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;

    public CommentService(
            CommentRepository commentRepository,
            TicketRepository ticketRepository,
            UserRepository userRepository
    ) {
        this.commentRepository = commentRepository;
        this.ticketRepository = ticketRepository;
        this.userRepository = userRepository;
    }

    public CommentResponse addComment(
            Long ticketId,
            CreateCommentRequest request,
            String userEmail
    ) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Comment comment = Comment.builder()
                .message(request.message())
                .ticket(ticket)
                .user(user)
                .build();

        return CommentResponse.from(commentRepository.save(comment));
    }

    public List<CommentResponse> getComments(Long ticketId) {
        if (!ticketRepository.existsById(ticketId)) {
            throw new RuntimeException("Ticket not found");
        }

        return commentRepository
                .findByTicketIdOrderByCreatedAtAsc(ticketId)
                .stream()
                .map(CommentResponse::from)
                .toList();
    }
}