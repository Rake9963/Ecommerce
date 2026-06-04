package com.hopcart.demo;

import com.hopcart.demo.CartItem;

import org.springframework.data.jpa.repository.JpaRepository;

@SuppressWarnings("unused")
public interface CartRepository
        extends JpaRepository<CartItem, Long> {
}