# CSATTT Study Web – PTIT

Website cá nhân hỗ trợ ôn tập môn **Cơ sở An toàn thông tin (CSATTT) – PTIT**, chạy trực tiếp trên `localhost`, hoạt động hoàn toàn offline sau khi cài đặt và không sử dụng bất kỳ API hay dịch vụ AI bên ngoài nào.

## 1. Hướng dẫn chạy website

Mở Terminal / PowerShell tại thư mục `csattt-study-web` và chạy:

```bash
npm install
npm run dev
```

Sau đó mở trình duyệt tại địa chỉ hiển thị trên terminal (mặc định: `http://localhost:5173`).

> Lưu ý: Nếu đã chạy `npm install` rồi, những lần sau chỉ cần chạy `npm run dev`.

## 2. Cấu trúc dữ liệu & Cách cập nhật

- **`src/data/chapters.json`**: Kiến thức tóm tắt, khái niệm, nội dung cần ghi nhớ và bảng so sánh của 6 chương theo slide giảng dạy của TS. Hoàng Xuân Dậu (PTIT).
- **`src/data/questions.json`**: Ngân hàng 615 câu hỏi (586 câu trích từ 2 file đề tham khảo + 29 câu biên soạn bổ sung từ slide giáo trình).
- **`public/pdfs/`**: Bản sao các file PDF gốc để trình xem PDF.js tích hợp mở trực tiếp đúng trang trích dẫn.

### Thêm câu hỏi mới vào `src/data/questions.json`

Mở `src/data/questions.json` và thêm một đối tượng JSON theo mẫu sau:

```json
{
  "id": "Q0616",
  "chapter": 4,
  "topic": "Mã hóa bất đối xứng (RSA/PKC)",
  "type": "mcq",
  "origin": "extracted",
  "question": "Nội dung câu hỏi...",
  "options": ["Phương án A", "Phương án B", "Phương án C", "Phương án D"],
  "correctIndex": 0,
  "explanation": "Giải thích đáp án (nếu có)...",
  "source": {
    "file": "Tên file PDF nguồn",
    "pdfUrl": "/pdfs/chuong-4.pdf",
    "page": 72
  }
}
```

- `type`: `"mcq"` (trắc nghiệm), `"true_false"` (đúng/sai), hoặc `"essay"` (tự luận – dùng thêm trường `"sampleAnswer"` và đặt `"correctIndex": -1`).
- `origin`: `"extracted"` (trích từ đề gốc) hoặc `"compiled"` (biên soạn lại từ giáo trình).

## 3. Lưu tiến độ học tập

Toàn bộ tiến độ (câu đã làm, câu sai, câu yêu thích, mục đã học/đánh dấu, lịch sử thi thử, chế độ sáng/tối) được lưu trong `localStorage` của trình duyệt (key: `csattt_ptit_study_progress_v1`). Có thể xóa dữ liệu để bắt đầu lại bất cứ lúc nào bằng nút **Xóa dữ liệu học tập** ở góc dưới Sidebar.
