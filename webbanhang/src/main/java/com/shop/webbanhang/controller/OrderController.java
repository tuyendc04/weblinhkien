package com.shop.webbanhang.controller;

import com.shop.webbanhang.model.*;
import com.shop.webbanhang.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
public class OrderController {

    @Autowired
    private OrderRepository orderRepo;

    @Autowired
    private OrderDetailRepository detailRepo;

    @Autowired
    private ProductRepository productRepo;

    @Autowired
    private CartRepository cartRepo;

    //Tạo đơn hàng
    @PostMapping
    public String createOrder(@RequestBody Map<String, Object> data) {
        try {
            int userId = ((Number) data.get("userId")).intValue();
            String fullName = (String) data.get("fullName");
            String phone = (String) data.get("phone");
            String address = (String) data.get("address");
            String paymentMethod = (String) data.get("paymentMethod");

            List<?> rawIds = (List<?>) data.get("cartIds");

            if (rawIds == null || rawIds.isEmpty()) {
                return "Chưa chọn sản phẩm";
            }
            List<Integer> cartIds = rawIds.stream()
                    .map(o -> ((Number) o).intValue())
                    .toList();

            List<Cart> carts = cartRepo.findAllById(cartIds);

            if (carts.isEmpty()) {
                return "Giỏ hàng rỗng";
            }
            double total = 0;
            for (Cart c : carts) {
                Product p = productRepo.findById(c.getProductId()).orElse(null);
                if (p != null) {
                    total += p.getPrice() * c.getQuantity();
                }
            }
            Order order = new Order();
            order.setUserId(userId);
            order.setFullName(fullName);
            order.setPhone(phone);
            order.setAddress(address);
            order.setPaymentMethod(paymentMethod);
            order.setStatus("pending");
            order.setTotal(total);
            order = orderRepo.save(order);
            for (Cart c : carts) {
                Product p = productRepo.findById(c.getProductId()).orElse(null);
                if (p == null) continue;
                OrderDetail d = new OrderDetail();
                d.setOrderId(order.getId());
                d.setProductId(p.getId());
                d.setProductName(p.getName());
                d.setPrice(p.getPrice());
                d.setQuantity(c.getQuantity());
                detailRepo.save(d);
            }
            cartRepo.deleteAll(carts);
            return "Đặt hàng thành công";
        } catch (Exception e) {
            e.printStackTrace();
            return "Lỗi server";
        }
    }
    //Lấy danh sách đơn
    @GetMapping
    public List<Order> getAll() {
        return orderRepo.findAll();
    }

    //Lấy chi tiết đơn
    @GetMapping("/{orderId}")
    public List<OrderDetail> getDetails(@PathVariable int orderId) {
        return detailRepo.findByOrderId(orderId);
    }
    //Cập nhật trạng thái
    @PutMapping("/status/{id}")
    public Order updateStatus(@PathVariable int id, @RequestBody Map<String, String> data) {

        Order order = orderRepo.findById(id).orElse(null);

        if (order != null) {
            order.setStatus(data.get("status"));
            return orderRepo.save(order);
        }
        return null;
    }
    @GetMapping("/single/{id}")
    public Order getOne(@PathVariable int id) {
        return orderRepo.findById(id).orElse(null);
    }

    //Thêm API lấy đơn theo user (cho user xem đơn của mình)
    @GetMapping("/user/{userId}")
    public List<Order> getByUser(@PathVariable int userId) {
        return orderRepo.findByUserId(userId);
    }
}