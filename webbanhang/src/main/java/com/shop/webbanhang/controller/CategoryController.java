package com.shop.webbanhang.controller;

import com.shop.webbanhang.model.Category;
import com.shop.webbanhang.repository.CategoryRepository;
import com.shop.webbanhang.repository.ProductRepository;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@CrossOrigin
@RequestMapping("/api/categories")
public class CategoryController {
    private final CategoryRepository repo;
    private final ProductRepository productRepo;
    public CategoryController(CategoryRepository repo, ProductRepository productRepo) {
        this.repo = repo;
        this.productRepo = productRepo;
    }
    // Lấy tất cả + số lượng sản phẩm
    @GetMapping
    public List<Map<String, Object>> getAll() {
        List<Category> list = repo.findAll();
        List<Map<String, Object>> result = new ArrayList<>();
        for (Category c : list) {
            Map<String, Object> item = new HashMap<>();
            item.put("id", c.getId());
            item.put("name", c.getName());
            long count = productRepo.countByCategoryId(c.getId());
            item.put("totalProducts", count);
            result.add(item);
        }
        return result;
    }
    // Thêm
    @PostMapping
    public Category add(@RequestBody Category c) {
        return repo.save(c);
    }
    // Sửa
    @PutMapping("/{id}")
    public Category update(@PathVariable int id, @RequestBody Category c) {
        Category old = repo.findById(id).orElse(null);
        if (old != null) {
            old.setName(c.getName());
            return repo.save(old);
        }
        return null;
    }
    // Xoá
    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id) {
        repo.deleteById(id);
    }

}