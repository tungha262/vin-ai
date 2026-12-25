# Luyện thi AI Thực chiến

Web luyện thi năng lực đầu vào, gồm 4 module: A Toán, B Lập trình & dữ liệu, C AI & sản phẩm, D Logic & đạo đức. Web tĩnh, không cần build, tối ưu cho Safari trên iPhone.

- **Thi thử:** đề trộn 60 câu / 90 phút theo tỉ trọng A 15%, B 30%, C 37%, D 18%, hoặc đề nhanh 30 câu / 45 phút. Có đồng hồ, đánh dấu câu, bảng câu, tự nộp khi hết giờ và mã đề để mở lại đúng đề đó.
- **Luyện tập** theo module và chủ đề, biết đúng sai ngay, có lời giải từng bước và lý do từng phương án sai.
- **Ôn cấp tốc:** 40 câu không tính giờ (`#cap-toc`), mỗi câu kèm công thức, lý thuyết và cách giải.
- **Câu sai:** mỗi câu phải làm đúng 2 lần mới rời danh sách.
- **Sổ tay kiến thức** cho 19 chủ đề, công thức hiển thị bằng KaTeX.
- **Tự luận và code:** xem đáp án mẫu và tự chấm theo barem.

## Nguồn câu hỏi

1. **182 câu tự chấm và 6 bài tự luận do Claude soạn**, nằm trong `data/*.js`.
2. **720 câu cộng đồng AI20K Exam Prep** (18 đề, tác giả hieubui2409: <https://github.com/hieubui2409/ai20k-exam-prep>). Web **tải trực tiếp** từ <https://hieubui2409.github.io/ai20k-exam-prep/> mỗi khi mở và lưu đệm 24 giờ, không sao chép vào repo này. Repo gốc chưa có giấy phép (license), nên muốn nhúng đề vào đây cần xin phép tác giả.

## Deploy miễn phí lên GitHub Pages

1. Tạo repo mới trên GitHub, ví dụ `luyen-thi-ai` (Public).
2. Trong thư mục này, chạy:

   ```powershell
   git remote add origin https://github.com/<tài-khoản>/luyen-thi-ai.git
   ```

   ```powershell
   git push -u origin main
   ```

3. Trên GitHub, vào **Settings → Pages → Build and deployment**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**.
4. Sau khoảng 1 phút, web có tại `https://<tài-khoản>.github.io/luyen-thi-ai/`.

Trên iPhone, mở link bằng Safari, bấm **Chia sẻ → Thêm vào MH chính** để dùng như một app toàn màn hình.

## Chạy thử trên máy

```powershell
python -m http.server 8765
```

Sau đó mở <http://localhost:8765>.
