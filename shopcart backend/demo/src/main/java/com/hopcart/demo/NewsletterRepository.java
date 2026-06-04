package com.hopcart.demo;

import com.hopcart.demo.Newsletter;

import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.stereotype.Repository;

@SuppressWarnings("unused")
@Repository
public interface NewsletterRepository
extends JpaRepository<Newsletter, Long> {

}