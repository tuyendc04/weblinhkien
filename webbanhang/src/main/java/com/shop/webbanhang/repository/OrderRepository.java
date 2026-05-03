package com.shop.webbanhang.repository;

import com.shop.webbanhang.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Integer> {
    // Tổng doanh thu hoàn thành
    @Query("SELECT SUM(o.total) FROM Order o WHERE o.status = 'completed'")
    Double getTotalRevenue();

    // Tổng số đơn
    @Query("SELECT COUNT(o) FROM Order o")
    Long countOrders();

    // Tổng sản phẩm đã bán
    @Query("SELECT SUM(d.quantity) FROM OrderDetail d")
    Long countSoldProducts();

    @Query("""
        SELECT MONTH(o.createdAt), SUM(o.total)
        FROM Order o
        WHERE o.status = 'completed'
        GROUP BY MONTH(o.createdAt)
    """)
    List<Object[]> revenueByMonth();
    List <Order> findByUserId(int userId);

}