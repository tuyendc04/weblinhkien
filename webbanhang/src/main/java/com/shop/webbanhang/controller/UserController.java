package com.shop.webbanhang.controller;

import com.shop.webbanhang.model.User;
import com.shop.webbanhang.repository.UserRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository repo;

    public UserController(UserRepository repo) {
        this.repo = repo;
    }
    // lấy danh sách
    @GetMapping
    public List<User> getAll() {
        return repo.findAll();
    }
    // xoá
    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id) {
        repo.deleteById(id);
    }
    // khóa / mở tài khoanfr
    @PutMapping("/toggle/{id}")
    public User toggle(@PathVariable int id) {
        User u = repo.findById(id).orElse(null);
        if (u != null) {
            u.setEnabled(!u.isEnabled());
            return repo.save(u);
        }
        return null;
    }
}