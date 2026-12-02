# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CD-CNTT18A22
- Mã lớp: CD-CNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Chưa xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

- Dữ liệu đầu vào là chuỗi văn bản do người dùng nhập
- những kết quả giao diện cần hiển thị gồm : ô nhập nội dung, nút Lưu, nút Xóa và vùng hiển thị nội dung đã lưu. Lúc đầu hiển thị “Chưa lưu nội dung” ,sau khi nhập nội dung vào bấm lưu thì sẽ hiển thị phía dưới ngay chỗ dòng “Chưa lưu nội dung” sẽ cho ra kết quả nhập trước đó.

### 1.2. Các state và vai trò

- input: Quản lý nội dung người dùng đang nhập, giá trị ban đầu là chuỗi rỗng.
- saved: Quản lý nội dung đã lưu và hiển thị kết quả, giá trị ban đầu là “Chưa lưu nội dung”

### 1.3. Luồng nhập / Lưu / Xóa

- Khi nhập: Cập nhật state input bằng setInput.
- Khi nhấn Lưu: Sử dụng trim() để loại bỏ khoảng trắng đầu và cuối. Nếu nội dung hợp lệ thì cập nhật state saved.
- Khi nhấn Xóa: Đặt input về chuỗi rỗng và saved về “Chưa lưu nội dung”

### 1.4. Đầu vào không hợp lệ và cách xử lý

Khi người dùng để trống ô nhập hoặc chỉ nhập khoảng trắng rồi nhấn Lưu, chương trình kiểm tra bằng trim(). Nếu kết quả là chuỗi rỗng thì không cập nhật state saved, giữ nguyên nội dung đã lưu trước đó

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@thanhphuc79/ghinhonhanh

### Ghi chú triển khai

- Ứng dụng Ghi nhớ nhanh được xây dựng bằng React Native trên Expo Snack, 
- Sử dụng file App.js và useState để quản lý trạng thái
- Chạy ứng dụng bằng chế độ Web Preview
- Ứng dụng có chức năng nhập nội dung, lưu, xóa, loại bỏ khoảng trắng và giữ nguyên kết quả cũ khi dữ liệu không hợp lệ.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Hàm increase() được gọi ngay khi component render thay vì chờ người dùng nhấn nút. Hàm này cập nhật state count, khiến component render lại liên tục và có thể gây lỗi Too many re-renders

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Nhập "  Võ Thành Phúc  ", kết quả ban đầu là "Chưa lưu nội dung"

**Hành động:**

Nhấn nút Lưu

**Kết quả mong đợi:**

Hiển thị "Võ Thành Phúc" sau khi loại bỏ khoảng trắng đầu và cuối

**Kết quả quan sát:**

đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập rỗng, nội dung đã lưu là "Võ Thành Phúc"

**Hành động:**

Nhấn nút Lưu khi ô nhập đang rỗng

**Kết quả mong đợi:**

Không ghi đè kết quả cũ, vẫn hiển thị "Võ Thành Phúc"

**Kết quả quan sát:**

đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập chứa 5 dấu cách, nội dung đã lưu là "Võ Thành Phúc"

**Hành động:**

Nhấn nút Lưu

**Kết quả mong đợi:**

Sau khi sử dụng trim(), chuỗi trở thành rỗng.
Chương trình giữ nguyên kết quả đã lưu trước đó

**Kết quả quan sát:**

đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập và vùng kết quả đang chứa nội dung "Võ Thành Phúc"

**Hành động:**

Nhấn nút Xóa

**Kết quả mong đợi:**

Ô nhập trở thành chuỗi rỗng và vùng kết quả hiển thị "Chưa lưu nội dung"

**Kết quả quan sát:**

đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/vothanhphuc2809-dot/react-native-pretest/tree/main
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
