package com.hopcart.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    @Autowired
    private CartRepository repository;

    public List<CartItem> getAllItems() {
        return repository.findAll();
    }

    @SuppressWarnings("null")
    public CartItem addItem(CartItem item) {
        return repository.save(item);
    }

    public CartItem updateItem(Long id, CartItem updatedItem) {

        @SuppressWarnings("null")
        CartItem item = repository.findById(id).orElseThrow();

        item.setQuantity(updatedItem.getQuantity());
        item.setSize(updatedItem.getSize());

        return repository.save(item);
    }

    @SuppressWarnings("null")
    public void deleteItem(Long id) {
        repository.deleteById(id);
    }

    public double getTotal() {

        return repository.findAll()
                .stream()
                .mapToDouble(item -> item.getPrice() * item.getQuantity())
                .sum();
    }
}