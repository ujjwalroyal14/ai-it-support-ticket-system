package com.support.ticketmanagement.dto;

import com.support.ticketmanagement.entity.Comment;

import java.time.LocalDateTime;

public record CommentResponse(
        Long id,
        String message,
        String userEmail,
        LocalDateTime createdAt
) {
    public static CommentResponse from(Comment comment) {
        return new CommentResponse(
                comment.getId(),
                comment.getMessage(),
                comment.getUser().getEmail(),
                comment.getCreatedAt()
        );
    }
}