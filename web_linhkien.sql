CREATE DATABASE if not exists web_linhkien;
USE web_linhkien;
-- tắt khóa ngoài tạm thời để thay mới dữ liệu rồi bật lại khóa ngoài
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS cart;
DROP TABLE IF EXISTS order_details;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS user_profiles;

SET FOREIGN_KEY_CHECKS = 1;

-- 1. bảng tai khoan users/admin
CREATE TABLE if not exists users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'USER'
);
ALTER TABLE users
ADD COLUMN enabled BOOLEAN DEFAULT true;

insert into users(username,password,role) values
('tuyentk','tuyen12345','ADMIN'),
('nguyenvana','abc12345','USER');

-- 2.bang chi tiet tai khoan USER_PROFILES
CREATE TABLE user_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    full_name VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    address TEXT,
    birth_date DATE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

INSERT INTO user_profiles (user_id, full_name, phone, email, address, birth_date)
VALUES (1, 'Tạ Khắc Tuyển', '0987654321', 'tuyentk@gmail.com', 'Nghệ An', '2004-09-22'),
(2, 'Nguyễn Văn A', '0912345678', 'vana@gmail.com', 'Hà Nội', '2000-08-20');

-- 3.bang danh muc CATEGORIES

CREATE TABLE if not exists categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);
-- Thêm dữ liệu categories
INSERT INTO  categories (id,name) VALUES 
(1,'CPU'),
(2,'MainBoard'),
(3,'Ram'),
(4,'Ổ cứng'),
(5,'Card Màn Hình'),
(6,'Case Máy Tính');

SELECT * FROM categories;
-- 4. bang san pham products
CREATE TABLE if not exists products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    price DOUBLE NOT NULL,
    image VARCHAR(255),
    description TEXT,
    category_id INT,
    FOREIGN KEY (category_id) 
        REFERENCES categories(id)
        ON DELETE SET NULL
);

-- Thêm dữ liệu products (KHÔNG set id)
INSERT INTO  products (name, price, image, description, category_id) VALUES
('CPU AMD Ryzen 5 5500', 2490000, 'CPUAMDRyzen55500.webp', 'CPU AMD Ryzen 5 5500 - Cải tiến hiệu suất, hạn chế tối đa độ trễ
CPU AMD Ryzen 5 5500 đánh dấu một bước ngoặt mới trong quá trình phát triển của thương hiệu AMD. Dòng CPU AMD này mang đến bộ cấu hình vượt trội có thể đáp ứng mọi nhu cầu làm việc, cũng như trải nghiệm các tựa game đồ họa với mức đồ họa cao. Nâng cấp hiệu suất cùng mức xung nhịp vượt trội
Dòng CPU AMD Ryzen 5 5500 sở hữu đến 6 nhân, 12 luồng và kết hợp với xung nhịp cơ bản đạt 3.6GHz. Với hầu hết mọi tựa game trên thị trường hiện nay, CPU có thể xử lý một cách nhanh chóng và hiệu quả. Hơn nữa, dòng CPU thế hệ mới này đã ghi điểm tuyệt đối khi sở hữu tốc độ ép xung đạt đến 4.2GHz. ', 1), 
('CPU Intel Core i5 14600KF', 3800000, 'cpuintelcorei5.png', 'CPU Intel Core i5 14600KF có hiệu năng mạnh mẽ với tốc độ lên đến 5.4GHz 14 nhân 20 luồng cùng bộ nhớ cache lên đến 24MB và tương thích LGA 1700. Xây dựng trên tiến trình tiên tiến 10nm, chip CPU Intel đồng bộ được với các loại main mới. Với TDP 125W và có tốc độ nhanh hơn 16% so với thế hệ trước đó, mang lại khả năng xử lý đa nhiệm mượt mà.  ', 1),
('CPU AMD Ryzen 9 9950X', 6690000, 'CPU_AMD_Ryzen_9_9950X.png', ' CPU AMD Ryzen 9 9950X được ưu ái sở hữu 32 luồng và 16 nhân, đem tới khả năng xử lý mạnh mẽ, lý tưởng cho cả nhu cầu chơi game lẫn xử lý công việc. Với tốc độ cơ bản 4.3 GHz và Max Boost lên tới 5.7 GHz, CPU này có thể xử lý các tác vụ đa nhiệm phức tạp một cách mượt mà. Đặc biệt, tiến trình 4nm tiên tiến của chip CPU AMD này còn giúp giảm nhiệt độ và tiêu thụ điện năng, cải thiện độ bền và hiệu suất tổng thể của hệ thống. ', 1),

('Mainboard MSI B760M Gaming WIFI DDR5', 800000, 'mainboard.webp', 'Mainboard MSI B760M Gaming WIFI DDR5 tương thích với CPU Intel thế hệ 12, 13, 14, mang đến khả năng tối ưu hiệu suất, giúp trải nghiệm game mượt mà. Sản phẩm tích hợp bộ nhớ DDR5 tốc độ cao lên đến 8000+MHz, kết nối đa dạng và giải pháp mạng hiện đại. Mainbousersard sở hữu hệ thống tản nhiệt hiện đại giúp duy trì độ ổn định lâu dài', 2), 
('Mainboard MSI Pro H610M-S DDR4', 1690000, 'mainboard-msi-pro-h610m-s-ddr4_6.webp', 'Mainboard MSI Pro H610M-S DDR4 được trang bị socket LGA 1700, chipset Intel H610 để hỗ trợ đa dạng các dòng CPU Intel Core, Intel Celeron và Pentium Gold. Mẫu mainboard Intel này còn hỗ trợ các tiêu chuẩn bộ nhớ M.2, SATA cùng đa dạng các dòng RAM DDR4. Kèm theo đó là thiết kế tiện lợi để người dùng dễ dàng lắp đặt bo mạch chủ theo nhu cầu.', 2),

('RAM Laptop Kingston 1.2V 8GB 3200MHz KVR32S22S8/8', 500000, 'ram.webp', 'RAM Kingston Sodimm 1.2V 8GB 3200MHz CL22 – dung lượng 8GB và tốc độ xử lí tốt và tiết kiệm năng lượng Vấn đề về bộ nhớ luôn là điều được rất nhiều người laptop quan tâm và đôi khi phải đau đầu do máy không đủ dung lượng cho nhu cầu sử dụng. Khi đó, rất nhiều người nghĩ đến biện pháp trang bị thêm bộ nhớ RAM cho laptop của mình và thanh RAM Kingston Sodimm 1.2V 8GB 3200MHz CL22 là một linh kiện laptop tuyệt vời nhờ vào dung lượng cao và khả năng xử lí tốt', 3),
('Mainboard Asrock B760M Pro RS/D4', 2890000, 'Mainboard_Asrock_B760M.webp', 'Mainboard ASRock B760M Pro RS/D4 là một trong những bo mạch chủ chất lượng cao của thương hiệu ASROCK. Linh kiện mainboard được thiết kế cho các dòng vi xử lý Intel thế hệ thứ 12 và 13, vì thế có thể cung cấp cho người dùng hiệu suất tốt và tính ổn định cao. ', 2),
('RAM PC Kingston Fury Beast DDR4 3200MHz 8GB KF432C16BB/8WP', 2490000, 'Kingston_Fury_Beast_DDR4_3200MHz_8GB.webp', 'RAM PC Kingston Fury Beast DDR4 3200MHz 8GB KF432C16BB 8WP được trang bị mức dung lượng lên đến 8GB cùng với XMP 2.0, cho hiệu suất xử lý vượt trội. Sản phẩm sở hữu SPD được lập trình theo chuẩn JEDEC DDR4-2400 CL17-17-17. RAM này dùng chuẩn DDR4 SDRAM, tương thích với nhiều bo mạch chủ hiện nay.  ', 3),
('Ram PC Kingston Fury RGB DDR5 6000MHz 64GB (2*32) KF560C36BBE2AK2-64', 26990000, 'Kingston_Fury_RGB_DDR5_6000MHz_64GB.webp', 'RAM Kingston Fury RGB DDR5 6000MHz 64GB KF560C36BBE2AK2-64 mang đến khả năng đa nhiệm mạnh mẽ với tốc độ bus cao cùng thiết kế tản nhiệt vượt trội. Bộ kit gồm 2 thanh 32GB, hỗ trợ chuẩn DDR5 tiên tiến, giúp xử lý mượt mà các tác vụ đa nhiệm. Sản phẩm còn sở hữu hệ thống đèn RGB bắt mắt, mang đến phong cách nổi bật cho dàn PC. ', 3),

('Ổ cứng di động Sandisk E61 Extreme V2 SSD 1TB USB 3.2', 800000, 'ssd.webp', 'Ổ cứng di động Sandisk E61 Extreme V2 SSD 1TB USB 3.2 inch có được tốc độ truyền dữ liệu rất nhanh, và lưu trữ các tập tin khá an toàn. Đặc biệt mẫu ổ cứng di động này còn đạt tiêu chuẩn chống nước IP55, đem lại sự yên tâm trong quá trình sử dụng', 4),

('VGA MSI GeForce RTX 5060 8GB VENTUS 2X OC', 4500000, 'cardmanhinh.webp', 'VGA MSI GeForce RTX 5060 8GB VENTUS 2X OC với kiến trúc Blackwell, công nghệ DLSS 4 mang lại trải nghiệm game mượt, hình ảnh siêu thực và xử lý ấn tượng. Mẫu VGA MSI này được trang bị hai quạt TORX 5.0, đảm bảo hiệu suất mượt mà khi xử lý những tựa game nặng. Với 3840 nhân CUDA và 8GB GDDR7 128-bit, card đáp ứng tốt game và đồ họa.', 5),

('Case máy tính Xigmatek MYX 3F (3 FAN) M-ATX', 640000, 'Xigmatek_MYX_3F.png', 'Case máy tính Xigmatek MYX 3F 3 Fan M-ATX có kích thước 398 x 195 x 326 mm, được làm từ thép và kính cường lực, hỗ trợ mainboard Micro-ATX và ITX. Case có sẵn 3 quạt Xigmatek X20F 120mm ở mặt trước, hỗ trợ thêm quạt 120mm ở mặt sau và nóc. Dòng case máy tính này còn có 2 mặt kính trong suốt, 4 khe mở rộng và đi kèm nhiều cổng kết nối. ', 6),
('Case máy tính Corsair ICUE 4000D RGB Airflow QL True', 3290000, 'Corsair_ICUE_4000D.png', 'Mainboard ', 6);
-- 5. bảng đơn hàng orders 
CREATE TABLE if not exists orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    order_code VARCHAR(50) UNIQUE, -- mã đơn hàng
    full_name VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    payment_method VARCHAR(50),
    total DOUBLE NOT NUll,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 6.bảng chi tiết đơn hàng order_details 
CREATE TABLE if not exists order_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    product_name VARCHAR(255), -- snapshot tên
    price DOUBLE NOt NUll,              -- giá lúc mua
    quantity INT NOt NUll,              -- số lượng
    FOREIGN KEY (order_id) 
        REFERENCES orders(id)
        ON DELETE CASCADE,
    FOREIGN KEY (product_id) 
        REFERENCES products(id)
        ON DELETE CASCADE
);
-- 7.bảng giỏ hàng cart  

CREATE TABLE if not exists cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    product_id INT,
    quantity INT,
    UNIQUE (user_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

select *from users;
select *from user_profiles;
select*from products;
select*from cart;
select*from orders;
select*from order_details;
SELECT * FROM cart WHERE user_id = 1;
SELECT * FROM products WHERE category_id = 2;