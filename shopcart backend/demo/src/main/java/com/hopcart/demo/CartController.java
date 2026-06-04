package com.hopcart.demo;

import com.hopcart.demo.CartItem;
import com.hopcart.demo.CartRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

 @SuppressWarnings("unused")
@RestController
 @CrossOrigin("*")
 public class CartController {

     @Autowired
     private CartRepository cartRepository;

     /* =========================
        SAVE PRODUCT
     ========================= */

     // @PostMapping("/add-to-cart")
     // public CartItem saveCartItem(
     //         @RequestBody CartItem cartItem
     // ) {

     //     return cartRepository.save(cartItem);
    // }


//      @PostMapping("/add-to-cart")
//  public CartItem saveCartItem(@RequestBody CartItem cartItem) {
//      return cartRepository.save(cartItem);
//  }


@PostMapping("/cart")
public CartItem addToCart(@RequestBody CartItem item) {
    System.out.println("Price = " + item.getPrice());
    return cartRepository.save(item);
}

     /* =========================
        GET PRODUCTS
     ========================= */

     @GetMapping("/cart")
     public List<CartItem> getCartItems() {

         return cartRepository.findAll();
    }
}



