package com.shop.webbanhang.controller;

import org.springframework.web.bind.annotation.*;
import com.shop.webbanhang.model.User;
import com.shop.webbanhang.repository.UserRepository;
import com.shop.webbanhang.model.UserProfile;
import com.shop.webbanhang.repository.UserProfileRepository;
import java.util.Map;

@RestController
@CrossOrigin
public class AuthController {

    private final UserRepository userRepo;
    private final UserProfileRepository profileRepo;
    public AuthController(UserRepository userRepo, UserProfileRepository profileRepo) {
        this.userRepo = userRepo;
        this.profileRepo = profileRepo;
    }
    // đăng ký
    @PostMapping("/api/register")
    public String register(@RequestBody Map<String, String> data) {

        try {
            // check trùng username
            if (userRepo.findByUsername(data.get("username")) != null) {
                return "Username đã tồn tại";
            }

            //USERS
            User user = new User();
            user.setUsername(data.get("username"));
            user.setPassword(data.get("password"));
            user.setRole("USER");

            user = userRepo.save(user);

            //PROFILE
            UserProfile profile = new UserProfile();
            profile.setUserId(user.getId());
            profile.setFullName(data.get("fullName"));
            profile.setPhone(data.get("phone"));
            profile.setEmail(data.get("email"));
            profile.setAddress(data.get("address"));

            if (data.get("birthDate") != null && !data.get("birthDate").isEmpty()) {
                profile.setBirthDate(java.sql.Date.valueOf(data.get("birthDate")));
            }

            profileRepo.save(profile);

            return "Đăng ký thành công";

        } catch (Exception e) {
            e.printStackTrace();
            return "Lỗi đăng ký";
        }
    }

    //  đăng nhập
    @PostMapping("/api/login")
    public User login(@RequestBody User user) {
        User u = userRepo.findByUsername(user.getUsername());
        if (u == null) {
            return null;
        }
        if (!u.getPassword().equals(user.getPassword())) {
            return null;
        }
        if (!u.isEnabled()) {
            return null;
        }
        return u;
    }
}