package com.shop.webbanhang.repository;

import com.shop.webbanhang.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ProductRepository extends JpaRepository<Product, Integer> {
    List<Product> findByCategoryId(int categoryId);
    long countByCategoryId(int categoryId);
}