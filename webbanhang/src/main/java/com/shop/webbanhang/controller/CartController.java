package com.shop.webbanhang.controller;

import com.shop.webbanhang.model.Cart;
import com.shop.webbanhang.model.Product;
import com.shop.webbanhang.repository.CartRepository;
import com.shop.webbanhang.repository.ProductRepository;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/cart")
public class CartController {

    private final CartRepository cartRepo;
    private final ProductRepository productRepo;

    public CartController(CartRepository cartRepo, ProductRepository productRepo) {
        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
    }
    // 1. Lấy giỏ hàng theo user
    @GetMapping("/{userId}")
    public List<Map<String, Object>> getCart(@PathVariable int userId) {
        List<Cart> carts = cartRepo.findByUserId(userId);
        List<Map<String, Object>> result = new ArrayList<>();
        for (Cart c : carts) {
            Product p = productRepo.findById(c.getProductId()).orElse(null);

            Map<String, Object> item = new HashMap<>();
            item.put("id", c.getId());
            item.put("quantity", c.getQuantity());
            if (p != null) {
                Map<String, Object> product = new HashMap<>();
                product.put("id", p.getId());
                product.put("name", p.getName());
                product.put("price", p.getPrice());
                product.put("image", p.getImage());

                item.put("product", product);
            }
            result.add(item);
        }
        return result;
    }

    // 2. Thêm vào giỏ
    @PostMapping
    public Cart addToCart(@RequestBody Cart cart) {
        Cart existing = cartRepo.findByUserIdAndProductId(
                cart.getUserId(),
                cart.getProductId()
        );
        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + cart.getQuantity());
            return cartRepo.save(existing);
        }

        return cartRepo.save(cart);
    }
    // 3. Cập nhật số lượng
    @PutMapping("/{id}")
    public Cart updateQuantity(@PathVariable int id, @RequestBody Cart cart) {

        Cart old = cartRepo.findById(id).orElse(null);

        if (old != null) {
            old.setQuantity(cart.getQuantity());
            return cartRepo.save(old);
        }

        return null;
    }
    //Xóa 1 sp
    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id) {
        cartRepo.deleteById(id);
    }
    //Xóa toàn bộ
    @DeleteMapping("/clear/{userId}")
    public void clearCart(@PathVariable int userId) {
        List<Cart> list = cartRepo.findByUserId(userId);
        cartRepo.deleteAll(list);
    }
}