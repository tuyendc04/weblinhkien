package com.shop.webbanhang.service;

import com.shop.webbanhang.model.Product;
import com.shop.webbanhang.repository.CategoryRepository;
import com.shop.webbanhang.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.text.DecimalFormat;

@Service
public class ChatService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    public String reply(String message) {

        String msg = message.toLowerCase();
        // tổng sản phẩm
        if (msg.contains("bao nhiêu sản phẩm") || msg.contains("tổng sản phẩm") || msg.contains("số sản phẩm trong shop")) {
            long total = productRepository.count();
            return "Hiện tại shop có " + total + " sản phẩm.";
        }

        // số lượng danh mục
        if (msg.contains("bao nhiêu danh mục") || msg.contains("danh mục") || msg.contains("loại sản phẩm")) {
            long total = categoryRepository.count();
            return "Shop hiện có " + total + " danh mục.";
        }

        // liệt kê sản phẩm
        if (msg.contains("liệt kê sản phẩm")) {
            List<Product> products = productRepository.findAll();
            StringBuilder sb = new StringBuilder();
            sb.append("Một số sản phẩm:\n");
            int limit = Math.min(products.size(), 5);
            for (int i = 0; i < limit; i++) {
                Product p = products.get(i);
                sb.append("- ").append(p.getName()).append(" : ").append(p.getPrice()).append("đ\n");
            }
            return sb.toString();
        }

        // liệt kê các cpu hiện có
        if (msg.contains("liệt kê cpu")||msg.contains("cpu")) {
            List<Product> list = productRepository.findAll();
            StringBuilder sb = new StringBuilder(
                    "Các CPU hiện có:\n"
            );
            for (Product p : list) {
                if (p.getCategoryId() == 1) {
                    sb.append("- ")
                            .append(p.getName())
                            .append(" : ")
                            .append(p.getPrice())
                            .append("đ\n");
                }
            }
            return sb.toString();
        }

        // liệt ke cac Mainboard hiện có
        if (msg.contains("liệt kê mainboard") || msg.contains("mainboard") || msg.contains(" các mainboard")) {
            List<Product> list = productRepository.findAll();
            StringBuilder sb = new StringBuilder("Các Mainboard hiện có:\n");
            for (Product p : list) {
                if (p.getCategoryId() == 2) {
                    sb.append("- ")
                            .append(p.getName())
                            .append(" : ")
                            .append(p.getPrice())
                            .append("đ\n");
                }
            }
            return sb.toString();
        }

        // liệt ke cac RAM hiện có
        if (msg.contains("ram") ||msg.contains("liệt kê ram")) {
            List<Product> list = productRepository.findAll();
            StringBuilder sb = new StringBuilder("Các RAM hiện có:\n");
            for (Product p : list) {
                if (p.getCategoryId() == 3) {
                    sb.append("- ")
                            .append(p.getName())
                            .append(" : ")
                            .append(p.getPrice())
                            .append("đ\n");
                }
            }
            return sb.toString();
        }

        // liệt ke cac Ổ cứng hiện có
        if (msg.contains("ssd") ||msg.contains("liệt kê ssd") || msg.contains("hdd") || msg.contains("ổ cứng")) {
            List<Product> list = productRepository.findAll();
            StringBuilder sb = new StringBuilder("Các ổ cứng hiện có:\n");
            for (Product p : list) {
                if (p.getCategoryId() == 4) {
                    sb.append("- ")
                            .append(p.getName())
                            .append(" : ")
                            .append(p.getPrice())
                            .append("đ\n");
                }
            }
            return sb.toString();
        }

        // liệt ke các vga hiện có
        if (msg.contains("gpu") ||msg.contains("vga") ||msg.contains("card màn hình") ||msg.contains("liệt kê vga") || msg.contains("gpu") || msg.contains("liệt kê card màn hình")) {
            List<Product> list = productRepository.findAll();
            StringBuilder sb = new StringBuilder("Các VGA hiện có:\n");
            for (Product p : list) {
                if (p.getCategoryId() == 5) {
                    sb.append("- ")
                            .append(p.getName())
                            .append(" : ")
                            .append(p.getPrice())
                            .append("đ\n");
                }
            }
            return sb.toString();
        }

        // liệt ke các Case hiện có
        if (msg.contains("case") ||msg.contains("liệt kê case") || msg.contains("vỏ máy tính")) {
            List<Product> list = productRepository.findAll();
            StringBuilder sb = new StringBuilder("Các case hiện có:\n");
            for (Product p : list) {
                if (p.getCategoryId() == 6) {
                    sb.append("- ")
                            .append(p.getName())
                            .append(" : ")
                            .append(p.getPrice())
                            .append("đ\n");
                }
            }
            return sb.toString();
        }

        // tìm theo tên
        List<Product> products = productRepository.findAll();
        for (Product p : products) {
            if (msg.contains(p.getName().toLowerCase())) {
                return "Sản phẩm " + p.getName() + " có giá " + p.getPrice() + "đ";
            }
        }

        // CPU AMD hay Intel
        if (msg.contains("amd hay intel") || msg.contains("nên mua cpu nào")) {
            return """
                    AMD mạnh về đa nhiệm và gaming giá tốt.
                    Intel ổn định và tối ưu hiệu năng đơn nhân.
                    Nếu chơi game + học tập: Ryzen 5 hoặc Core i5 là lựa chọn tốt.
                    """;
        }

        // sản phẩm rẻ nhất
        if (msg.contains("rẻ nhất")) {
            Product p = productRepository.findAll()
                    .stream()
                    .min((a, b) ->
                            Double.compare(a.getPrice(), b.getPrice()))
                    .orElse(null);
            if (p != null) {
                DecimalFormat df = new DecimalFormat("#,###");
                return "Sản phẩm rẻ nhất là " + p.getName() + " giá " + df.format(p.getPrice()) + "đ";
            }
        }

        // sản phẩm đắt nhất
        if (msg.contains("đắt nhất")) {
            Product p = productRepository
                    .findAll()
                    .stream()
                    .max((a, b) ->
                            Double.compare(a.getPrice(), b.getPrice()))
                    .orElse(null);
            if (p != null) {
                DecimalFormat df = new DecimalFormat("#,###");
                return "Sản phẩm đắt nhất là "
                        + p.getName()
                        + " giá "
                        + df.format(p.getPrice())
                        + "đ";
            }
        }
        // thanh toán như thế nào
        if (msg.contains("thanh toán như thế nào") || msg.contains("how payment") || msg.contains("trả tiền như thế nào")) {
            return """
                    Shop hỗ trợ:
                    - Thanh toán khi nhận hàng (COD)
                    - hoặc bạn có thể quét mã qrcode khi đặt hàng
                    """;
        }
        // thanh toán
        if (msg.contains("thanh toán") || msg.contains("payment") || msg.contains("trả tiền")) {
            return """
                    Shop hỗ trợ:
                    - Thanh toán khi nhận hàng (COD)
                    - Chuyển khoản ngân hàng
                    """;
        }

        // thời gian bảo hành
        if (msg.contains("thời gian bảo hành")) {
            return """
                    Sản phẩm được bảo hành trong vòng 3 tháng kể từ ngày mua.
                    """;
        }

        // bảo hành
        if (msg.contains("bảo hành")) {
            return """
                    Sản phẩm được bảo hành chính hãng tùy theo từng hãng sản xuất.
                    """;
        }
        // shop mở cửa lúc nào
        if (msg.contains("mở cửa") || msg.contains("giờ làm việc")) {
            return """
                    Shop hoạt động từ:
                    8h00 - 22h00 tất cả các ngày trong tuần.
                    """;
        }
        // ship cod không
        if (msg.contains("cod") || msg.contains("ship cod") || msg.contains("thanh toán khi nhận hàng")) {
            return """
                    Shop hỗ trợ thanh toán COD khi nhận hàng.
                    """;
        }

        // có giao hàng toàn quốc không
        if (msg.contains("toàn quốc") || msg.contains("giao hàng toàn quốc") || msg.contains("phạm vi")) {
            return """
                    Shop hỗ trợ giao hàng trên toàn quốc.
                    """;
        }

        // đổi trả
        if (msg.contains("đổi trả")) {
            return """
                    Shop hỗ trợ đổi trả nếu sản phẩm lỗi do nhà sản xuất.
                    """;
        }

        // theo dõi đơn hàng
        if (msg.contains("giao hàng trong bao lâu")) {
            return """
                    Sản phẩm được giao trong vòng 7 ngày.
                    """;
        }

        // liên hệ
        if (msg.contains("liên hệ") || msg.contains("hotline") || msg.contains("hỗ trợ")) {
            return """
                    Hotline: 0123456789
                    Email: support@shop.com
                    """;
        }

        // khuyến mãi
        if (msg.contains("khuyến mãi") || msg.contains("giảm giá")) {
            return """
                    Shop thường xuyên có chương trình giảm giá và ưu đãi theo từng thời điểm.
                    """;
        }
        // reset mật khẩu
        if (msg.contains("quên mật khẩu")) {
            return """
                    Bạn có thể liên hệ hotline để được hỗ trợ cấp lại mật khẩu.
                    """;
        }
        // shop ở đâu
        if (msg.contains("địa chỉ shop")) {
            return """
                    Shop Linh Kiện Hùng Anh - Hà Nội.
                    """;
        }

        return """
                Xin lỗi, tôi chưa hiểu câu hỏi của bạn.
                
                Tôi có thể hỗ trợ:
                - Tìm kiếm sản phẩm
                - Xem giá sản phẩm
                - Tư vấn linh kiện
                - Thông tin bảo hành
                - Thanh toán và giao hàng
                
                Ví dụ:
                - Liệt kê CPU
                - Sản phẩm rẻ nhất
                - Thanh toán như thế nào
                """;
    }
}