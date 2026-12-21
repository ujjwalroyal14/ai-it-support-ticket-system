package com.support.ticketmanagement.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendTicketCreatedEmail(
            String recipient,
            Long ticketId,
            String title
    ) {
        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(recipient);
        message.setSubject("Support Ticket Created - #" + ticketId);
        message.setText(
                "Your support ticket has been created successfully.\n\n"
                        + "Ticket ID: " + ticketId + "\n"
                        + "Title: " + title + "\n"
                        + "Status: OPEN\n\n"
                        + "Our support team will review it shortly."
        );

        mailSender.send(message);
    }

    public void sendTicketAssignedEmail(
            String recipient,
            Long ticketId,
            String team
    ) {
        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(recipient);
        message.setSubject("Support Ticket Assigned - #" + ticketId);
        message.setText(
                "Your support ticket has been assigned.\n\n"
                        + "Ticket ID: " + ticketId + "\n"
                        + "Assigned team: " + team
        );

        mailSender.send(message);
    }
}