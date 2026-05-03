package com.shop.webbanhang.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.shop.webbanhang.model.User;

public interface UserRepository extends JpaRepository<User, Integer> {
    User findByUsername(String username);

}