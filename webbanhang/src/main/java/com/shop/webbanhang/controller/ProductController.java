package com.shop.webbanhang.controller;

import com.shop.webbanhang.model.Product;
import com.shop.webbanhang.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.*;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    @GetMapping
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @GetMapping("/{id}")
    public Product getById(@PathVariable int id) {
        return productRepository.findById(id).orElse(null);
    }

    @GetMapping("/category/{id}")
    public List<Product> getByCategory(@PathVariable int id) {
        return productRepository.findByCategoryId(id);
    }

    //  Thêm sản phẩm
    @PostMapping
    public Product add(@RequestBody Product product) {
        return productRepository.save(product);
    }
    @PostMapping("/upload")

    public String uploadFile(@RequestParam("file") MultipartFile file) {
        try {
            String folder = "uploads/";
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path path = Paths.get(folder + fileName);
            Files.createDirectories(path.getParent());
            Files.write(path, file.getBytes());
            return fileName;
        } catch (IOException e) {
            e.printStackTrace();
            return "error";
        }
    }

    @PutMapping("/{id}")
    public Product update(@PathVariable int id, @RequestBody Product p) {
        Product old = productRepository.findById(id).orElse(null);
        if (old != null) {
            old.setName(p.getName());
            old.setPrice(p.getPrice());
            old.setDescription(p.getDescription());
            old.setCategoryId(p.getCategoryId());
            if (p.getImage() != null && !p.getImage().isEmpty()) {
                old.setImage(p.getImage());
            }
            return productRepository.save(old);
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable int id) {
        productRepository.deleteById(id);
    }
}