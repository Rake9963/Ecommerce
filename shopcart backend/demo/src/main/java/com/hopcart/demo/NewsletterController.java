package com.hopcart.demo;

import com.hopcart.demo.Newsletter;

import com.hopcart.demo.NewsletterRepository;

import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

@SuppressWarnings("unused")
@RestController

@RequestMapping("/api/newsletter")

@CrossOrigin("*")

public class NewsletterController {

    private final NewsletterRepository newsletterRepository;

    public NewsletterController(
            NewsletterRepository newsletterRepository) {

        this.newsletterRepository = newsletterRepository;
    }

    @PostMapping
    public Newsletter saveEmail(
            @RequestBody @NonNull Newsletter newsletter) {

        return newsletterRepository.save(newsletter);
    }
}