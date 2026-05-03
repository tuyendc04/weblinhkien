# 🛒 Web Bán Linh Kiện (Fullstack)
## 📦 Công nghệ
* Frontend: ReactJS
* Backend: Spring Boot
* Database: MySQL

---
## Cách chạy project

### 1. Clone project

```bash
git clone https://github.com/tuyendc04/weblinhkien.git
cd weblinhkien
```
---

## Backend (Spring Boot)

### Yêu cầu:

* Java 17+
* MySQL

### Chạy:

```bash
cd webbanhang
```
 Tạo database:

```sql
CREATE DATABASE web_linhkien;
```

 Import file:

* `web_linhkien.sql`

 Cấu hình database trong:

```bash
src/main/resources/application.properties
```

 Run:

```bash
mvn spring-boot:run
```

✔ API chạy: http://localhost:8080

---

## Frontend (React)

### Yêu cầu:

* NodeJS

### Chạy:

```bash
cd webbanhang-frontend
npm install
npm start
```

✔ Web chạy: http://localhost:3000

---

## ⚠️ Lưu ý

* Backend phải chạy trước frontend
* Kiểm tra MySQL đã bật

---

##  Tác giả

Tạ Khắc Tuyển
