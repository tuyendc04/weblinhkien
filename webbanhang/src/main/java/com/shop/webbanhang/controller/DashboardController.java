package com.shop.webbanhang.controller;

import com.shop.webbanhang.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class DashboardController {
    @Autowired
    private OrderRepository orderRepo;

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboard() {
        Map<String, Object> data = new HashMap<>();
        data.put("totalRevenue", orderRepo.getTotalRevenue());
        data.put("totalOrders", orderRepo.countOrders());
        data.put("soldProducts", orderRepo.countSoldProducts());
        data.put("chart", orderRepo.revenueByMonth());
        return data;
    }
}