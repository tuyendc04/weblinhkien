package com.shop.webbanhang.controller;

import com.shop.webbanhang.model.UserProfile;
import com.shop.webbanhang.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin
public class UserProfileController {

    @Autowired
    private UserProfileRepository profileRepo;

    @GetMapping("/{userId}")
    public UserProfile getProfile(@PathVariable int userId) {
        return profileRepo.findByUserId(userId);
    }
}