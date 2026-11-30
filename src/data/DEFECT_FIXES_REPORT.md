# Báo cáo Chỉnh sửa Lỗi Câu hỏi & Phương án Trả lời (Web Port 5174)

- **Tổng số câu trong bộ đề:** 553 câu (giữ nguyên thứ tự và vị trí)
- **Số câu đã chỉnh sửa:** **47** câu (giữ nguyên 506 câu không có lỗi)
- **Kiểm tra toàn vẹn sau chỉnh sửa:** **0 lỗi** (100% câu trắc nghiệm có đúng 4 phương án phân biệt, không trùng lặp, không khuyết, duy nhất 1 đáp án đúng)

## Danh sách chi tiết 47 câu đã chỉnh sửa

### `Q0011` (Chương 2)
- **Lý do sửa:** Đề gốc có 2 phương án đều đúng theo Slide Chương 2 trang 41 (phương án A và B) và phương án C gần trùng với B/D. Đã thay phương án A và C bằng phương án nhiễu sai rõ ràng để giữ duy nhất đáp án đúng B.
- **Trường thay đổi:** `options[0], options[2], explanation, verificationStatus`
- **Câu hỏi:** Một trong các biện pháp cụ thể cho quản lý, khắc phục các lỗ hổng bảo mật và tăng cường khả năng đề kháng cho hệ thống là:
- **Phương án gốc:** A. Định kỳ cập nhật thông tin về các lỗ hổng từ các trang web chính thức | B. Định kỳ cập nhật các bản vá và nâng cấp hệ điều hành | C. Định kỳ nâng cấp hệ thống phần mềm | D. Định kỳ nâng cấp hệ thống phần cứng
- **Phương án mới:** A. Chỉ cập nhật thông tin lỗ hổng từ các diễn đàn không chính thức khi hệ thống đã bị tấn công | B. Định kỳ cập nhật các bản vá và nâng cấp hệ điều hành | C. Tắt toàn bộ tính năng cập nhật phần mềm để tránh làm gián đoạn dịch vụ | D. Định kỳ nâng cấp hệ thống phần cứng
- **Đáp án đúng sau chỉnh sửa:** **B. Định kỳ cập nhật các bản vá và nâng cấp hệ điều hành**

### `Q0018` (Chương 3)
- **Lý do sửa:** Lỗi trích xuất PDF khiến 3 phương án B, C, D bị gộp chung vào index 1. Đã tách lại đúng 4 phương án gốc theo file PDF và đặt đáp án đúng là index 2.
- **Trường thay đổi:** `options[1], options[2], options[3], correctIndex, explanation, verificationStatus`
- **Câu hỏi:** Trên thực tế, có thể giảm khả năng bị tấn công nếu có thể...
- **Phương án gốc:** A. Triệt tiêu được hết các nguy cơ | B. Triệt tiêu được hết các mối đe dọa Giảm thiểu các lỗ hổng bảo mật Kiểm soát chặt chẽ người dùng
- **Phương án mới:** A. Triệt tiêu được hết các nguy cơ | B. Triệt tiêu được hết các mối đe dọa | C. Giảm thiểu các lỗ hổng bảo mật | D. Kiểm soát chặt chẽ người dùng
- **Đáp án đúng sau chỉnh sửa:** **C. Giảm thiểu các lỗ hổng bảo mật**

### `Q0029` (Chương 2)
- **Lý do sửa:** Lỗi trích xuất PDF gộp phương án B và C vào chung index 1 và lỗi chính tả OCR ("biển" -> "biến"). Đã tách lại đủ 4 phương án, sửa chính tả và cập nhật correctIndex sang 3.
- **Trường thay đổi:** `options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi:** Khi khai thác lỗi tràn bộ đệm, tin tặc thường chèn mã độc, gây tràn và ghi đè để sửa đổi thành phần nào sau đây của bộ nhớ Ngăn xếp để chuyển hướng nhằm thực hiện mã độc của mình:
- **Phương án gốc:** A. Các biển đầu vào của hàm | B. Bộ đệm hoặc biển cục bộ của hàm Con trỏ khung ngăn xếp (sfp) | C. Địa chỉ trở về của hàm
- **Phương án mới:** A. Các biến đầu vào của hàm | B. Bộ đệm hoặc biến cục bộ của hàm | C. Con trỏ khung ngăn xếp (sfp) | D. Địa chỉ trở về của hàm
- **Đáp án đúng sau chỉnh sửa:** **D. Địa chỉ trở về của hàm**

### `Q0040` (Chương 1)
- **Lý do sửa:** Lỗi trích xuất PDF gộp đáp án đúng (phương án A gốc) vào phần câu hỏi khiến đề chỉ còn 3 phương án nhiễu và correctIndex = -1. Đã tách đáp án A ra khỏi câu hỏi, sửa lỗi chính tả "đàm bảo" -> "đảm bảo" và đặt correctIndex = 0.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3], correctIndex, explanation, verificationStatus`
- **Câu hỏi gốc:** Các lớp phòng vệ điển hình để đàm bảo ATTT và an toàn HTTT: Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Integrity).
- **Câu hỏi mới:** Các lớp phòng vệ điển hình để đảm bảo ATTT và an toàn HTTT là:
- **Phương án gốc:** A. Lớp bảo vệ vật lý (Physical Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Integrity). | B. Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp mạng riêng ảo (Virtual Private Network), Lớp an ninh hệ thống (System Integrity). | C. Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Security).
- **Phương án mới:** A. Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Integrity). | B. Lớp bảo vệ vật lý (Physical Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Integrity). | C. Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp mạng riêng ảo (Virtual Private Network), Lớp an ninh hệ thống (System Integrity). | D. Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Security).
- **Đáp án đúng sau chỉnh sửa:** **A. Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Integrity).**

### `Q0050` (Chương 2)
- **Lý do sửa:** Đề gốc có cả phương án A và B đều là biện pháp phòng chống lỗi không kiểm tra đầu vào trên Slide Chương 2 trang 31. Đã thay phương án B bằng phương án nhiễu sai rõ ràng để đảm bảo duy nhất đáp án A đúng.
- **Trường thay đổi:** `options[1], explanation, verificationStatus`
- **Câu hỏi:** Đâu là biện pháp được sử dụng để phòng chống lỗi không kiểm tra đầu vào:
- **Phương án gốc:** A. Kiểm tra tất cả các dữ liệu đầu vào, đặc biệt dữ liệu nhập từ người dùng và từ các nguồn không tin cậy. | B. Tạo các bộ lọc để lọc bỏ 1 số ký tự đặc biệt của các ngôn ngữ trong các trường hợp cần thiết mà kẻ tấn công có thể sử dụng. | C. Luôn chạy các chương trình ứng dụng với quyền tối thiểu – vừa đủ để thực thi các tác vụ | D. Sử dụng giải thuật mã hóa/giải mã, hàm băm yếu, lạc hậu, hoặc có lỗ hổng (DES, MD4, MD5, ...)
- **Phương án mới:** A. Kiểm tra tất cả các dữ liệu đầu vào, đặc biệt dữ liệu nhập từ người dùng và từ các nguồn không tin cậy. | B. Cho phép thực thi trực tiếp các ký tự đặc biệt và từ khóa SQL từ dữ liệu người dùng nhập vào mà không cần lọc. | C. Luôn chạy các chương trình ứng dụng với quyền tối thiểu – vừa đủ để thực thi các tác vụ | D. Sử dụng giải thuật mã hóa/giải mã, hàm băm yếu, lạc hậu, hoặc có lỗ hổng (DES, MD4, MD5, ...)
- **Đáp án đúng sau chỉnh sửa:** **A. Kiểm tra tất cả các dữ liệu đầu vào, đặc biệt dữ liệu nhập từ người dùng và từ các nguồn không tin cậy.**

### `Q0052` (Chương 2)
- **Lý do sửa:** Lỗi trích xuất PDF gộp 2 phương án C ("Mã máy") và D ("Mã Hợp ngữ") vào chung index 2. Đã tách lại thành 4 phương án riêng biệt với đáp án đúng là index 2 ("Mã máy").
- **Trường thay đổi:** `options[2], options[3], explanation, verificationStatus`
- **Câu hỏi:** Trong tấn công khai thác lỗi tràn bộ đệm, tin tặc thường sử dụng shellcode. Shellcode đó là dạng:
- **Phương án gốc:** A. Mã Java | B. Mã C/C++ | C. Mã máy Mã Hợp ngữ
- **Phương án mới:** A. Mã Java | B. Mã C/C++ | C. Mã máy | D. Mã Hợp ngữ
- **Đáp án đúng sau chỉnh sửa:** **C. Mã máy**

### `Q0056` (Chương 5)
- **Lý do sửa:** Lỗi trích xuất PDF gộp phương án nhiễu A ("Intrusion Detector System") vào cuối câu hỏi. Đã tách lại phương án A và cập nhật correctIndex sang 2.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi gốc:** Đâu là tên viết đúng của Hệ thống phát hiện đột nhập/xâm nhập? Intrusion Detector System
- **Câu hỏi mới:** Đâu là tên viết đúng của Hệ thống phát hiện đột nhập/xâm nhập?
- **Phương án gốc:** A. Intrusion Detecting System | B. Intrusion Detection System | C. Instruction Detection System
- **Phương án mới:** A. Intrusion Detector System | B. Intrusion Detecting System | C. Intrusion Detection System | D. Instruction Detection System
- **Đáp án đúng sau chỉnh sửa:** **C. Intrusion Detection System**

### `Q0068` (Chương 2)
- **Lý do sửa:** Lỗi trích xuất PDF gộp phương án A và B vào index 0, đồng thời cắt mất chữ ở phương án D ("Tất cả các đáp"). Đã tách đủ 4 phương án, hoàn thiện phương án D và cập nhật correctIndex sang 3.
- **Trường thay đổi:** `options[0], options[1], options[2], options[3], correctIndex, explanation, verificationStatus`
- **Câu hỏi:** Các loại điểm yếu của hệ thống là
- **Phương án gốc:** A. Có điểm yếu đã biết và đã được khắc phục Có điểm yếu đã biết và chưa được khắc phục | B. Có điểm yếu chưa biết/chưa được phát hiện | C. Tất cả các đáp
- **Phương án mới:** A. Có điểm yếu đã biết và đã được khắc phục | B. Có điểm yếu đã biết và chưa được khắc phục | C. Có điểm yếu chưa biết/chưa được phát hiện | D. Tất cả các đáp án trên
- **Đáp án đúng sau chỉnh sửa:** **D. Tất cả các đáp án trên**

### `Q0081` (Chương 3)
- **Lý do sửa:** Lỗi trích xuất PDF gộp phương án nhiễu A ("SQLCheck") vào cuối câu hỏi. Đã tách lại đủ 4 phương án và cập nhật correctIndex sang 2.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi gốc:** Đây là một công cụ kiểm tra lỗ hổng tấn công chèn mã SQL trên các website: SQLCheck
- **Câu hỏi mới:** Đây là một công cụ kiểm tra lỗ hổng tấn công chèn mã SQL trên các website:
- **Phương án gốc:** A. SQL Server | B. SQLmap | C. SQLite
- **Phương án mới:** A. SQLCheck | B. SQL Server | C. SQLmap | D. SQLite
- **Đáp án đúng sau chỉnh sửa:** **C. SQLmap**

### `Q0085` (Chương 3)
- **Lý do sửa:** Lỗi trích xuất PDF gộp phương án C (đáp án đúng) và phương án D vào chung index 2. Đã tách lại thành 4 phương án độc lập với đáp án đúng ở index 2.
- **Trường thay đổi:** `options[2], options[3], explanation, verificationStatus`
- **Câu hỏi:** Một trong các phương thức lây lan thường gặp của sâu mạng là:
- **Phương án gốc:** A. Lây lan thông qua sao chép các file | B. Lây lan thông qua dịch vụ POP | C. Lây lan thông qua khả năng thực thi từ xa Lây lan thông qua Microsoft Office
- **Phương án mới:** A. Lây lan thông qua sao chép các file | B. Lây lan thông qua dịch vụ POP | C. Lây lan thông qua khả năng thực thi từ xa | D. Lây lan thông qua Microsoft Office
- **Đáp án đúng sau chỉnh sửa:** **C. Lây lan thông qua khả năng thực thi từ xa**

### `Q0091` (Chương 3)
- **Lý do sửa:** Lỗi đánh số và trích xuất từ PDF gốc làm mất câu dẫn đề ("Macro viruses là loại viruses thường lây nhiễm vào…") và đẩy phương án A lên làm câu hỏi. Đã khôi phục nguyên văn câu dẫn đề từ PDF, tách đủ 4 phương án và cập nhật correctIndex sang 3.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3], correctIndex, explanation, verificationStatus`
- **Câu hỏi gốc:** Các file tài liệu của bộ phần mềm Open Office
- **Câu hỏi mới:** Macro viruses là loại viruses thường lây nhiễm vào:
- **Phương án gốc:** A. Các file tài liệu của bộ phần mềm Microsoft Exchange | B. Các file tài liệu của bộ phần mềm Microsoft SQL | C. Các file tài liệu của bộ phần mềm Microsoft Office
- **Phương án mới:** A. Các file tài liệu của bộ phần mềm Open Office | B. Các file tài liệu của bộ phần mềm Microsoft Exchange | C. Các file tài liệu của bộ phần mềm Microsoft SQL | D. Các file tài liệu của bộ phần mềm Microsoft Office
- **Đáp án đúng sau chỉnh sửa:** **D. Các file tài liệu của bộ phần mềm Microsoft Office**

### `Q0103` (Chương 3)
- **Lý do sửa:** Lỗi trích xuất PDF gộp phương án C và phương án D (đáp án đúng) vào chung index 2. Đã tách thành 4 phương án riêng biệt và cập nhật correctIndex sang 3.
- **Trường thay đổi:** `options[2], options[3], correctIndex, explanation, verificationStatus`
- **Câu hỏi:** Tấn công kiểu Social Engineering có thể cho phép tin tặc:
- **Phương án gốc:** A. Đánh cắp toàn bộ dữ liệu trên máy chủ | B. Phá hỏng máy chủ | C. Đánh cắp thông tin nhạy cảm trong cơ sở dữ liệu máy chủ Đánh cắp thông tin nhạy cảm của người dùng
- **Phương án mới:** A. Đánh cắp toàn bộ dữ liệu trên máy chủ | B. Phá hỏng máy chủ | C. Đánh cắp thông tin nhạy cảm trong cơ sở dữ liệu máy chủ | D. Đánh cắp thông tin nhạy cảm của người dùng
- **Đáp án đúng sau chỉnh sửa:** **D. Đánh cắp thông tin nhạy cảm của người dùng**

### `Q0116` (Chương 3)
- **Lý do sửa:** Lỗi trích xuất PDF gộp phương án nhiễu B ("Để mật khẩu ở dạng bản rõ") với đáp án đúng C vào chung index 1, kèm lỗi chính tả ở câu hỏi và phương án A. Đã tách lại đủ 4 phương án, sửa chính tả và cập nhật correctIndex sang 2.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3], correctIndex, verificationStatus`
- **Câu hỏi gốc:** Đâu là một nguyên nhân dẫn dến bị tấn công bằng mã độc
- **Câu hỏi mới:** Đâu là một nguyên nhân dẫn đến bị tấn công bằng mã độc?
- **Phương án gốc:** A. Xậm phạm vào bộ nhớ riêng cảu ứng dụng | B. Để mật khẩu ở dạng bản rõ Dữ liệu đầu vào từ người dùng hoặc từ các nguồn khác không được kiểm tra hoặc kiểm tra không kỹ lưỡng | C. Sử dụng thủ tục bắt tay ba bước
- **Phương án mới:** A. Xâm phạm vào bộ nhớ riêng của ứng dụng | B. Để mật khẩu ở dạng bản rõ | C. Dữ liệu đầu vào từ người dùng hoặc từ các nguồn khác không được kiểm tra hoặc kiểm tra không kỹ lưỡng | D. Sử dụng thủ tục bắt tay ba bước
- **Đáp án đúng sau chỉnh sửa:** **C. Dữ liệu đầu vào từ người dùng hoặc từ các nguồn khác không được kiểm tra hoặc kiểm tra không kỹ lưỡng**

### `Q0120` (Chương 3)
- **Lý do sửa:** Lỗi trích xuất PDF gộp 2 phương án B và C vào chung index 1. Đã tách thành 4 phương án đầy đủ và cập nhật correctIndex sang 3.
- **Trường thay đổi:** `options[1], options[2], options[3], correctIndex`
- **Câu hỏi:** Đâu không phải là cách phòng chống SYN floods
- **Phương án gốc:** A. Sử dụng kỹ thuật lọc | B. Giảm thời gian chờ Sử dụng Firewall và proxy | C. Sử dụng mật khẩu mạnh
- **Phương án mới:** A. Sử dụng kỹ thuật lọc | B. Giảm thời gian chờ | C. Sử dụng Firewall và proxy | D. Sử dụng mật khẩu mạnh
- **Đáp án đúng sau chỉnh sửa:** **D. Sử dụng mật khẩu mạnh**

### `Q0127` (Chương 3)
- **Lý do sửa:** Lỗi trích xuất PDF gộp phương án A gốc vào cuối phần câu hỏi. Đã tách phương án A ra khỏi câu hỏi, sửa lỗi diễn đạt nhỏ ở phương án C và cập nhật correctIndex sang 1.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi gốc:** Tìm phát biểu sai trong các phát biểu sau về vòng đời của virus Giai đoạn “nằm im”: Virus trong giai đoạn không được kích hoạt và có thể được kích hoạt nhờ một sự kiện nào đó
- **Câu hỏi mới:** Tìm phát biểu sai trong các phát biểu sau về vòng đời của virus:
- **Phương án gốc:** A. Giai đoạn phát tán: Virus kiểm soát những chương trình mà nó đã tiếp xúc | B. Giai đoạn kích hoạt: virus được kích hoạt để thực thi các tác vụ đã thiết được định sẵn. Virus cũng thường được kích hoạt dựa trên một sự kiện nào đó | C. Giai đoạn thực hiện: thực thi các tác vụ. Một số virus có thể vô hại, nhưng một số khác có thể xoá dữ liệu, chương trình...
- **Phương án mới:** A. Giai đoạn “nằm im”: Virus trong giai đoạn không được kích hoạt và có thể được kích hoạt nhờ một sự kiện nào đó | B. Giai đoạn phát tán: Virus kiểm soát những chương trình mà nó đã tiếp xúc | C. Giai đoạn kích hoạt: virus được kích hoạt để thực thi các tác vụ đã được định sẵn. Virus cũng thường được kích hoạt dựa trên một sự kiện nào đó | D. Giai đoạn thực hiện: thực thi các tác vụ. Một số virus có thể vô hại, nhưng một số khác có thể xoá dữ liệu, chương trình...
- **Đáp án đúng sau chỉnh sửa:** **B. Giai đoạn phát tán: Virus kiểm soát những chương trình mà nó đã tiếp xúc**

### `Q0132` (Chương 4)
- **Lý do sửa:** Lỗi toán học trong đề gốc: với p = 5, q = 7 => Φ(n) = 24, cặp gốc (e = 7, d = 23) có 7 × 23 = 161 ≡ 17 (mod 24) ≠ 1 nên không có phương án nào đúng. Đã sửa phương án C thành (e = 7, d = 7) để thỏa mãn duy nhất gcd(e, 24) = 1 và (e × d) mod 24 = 1.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3], explanation, verificationStatus`
- **Câu hỏi gốc:** Trong các cặp khoá sau đây của hệ mật RSA với p=5 ; q=7 , cặp khóa nào có khả năng đúng nhất :
- **Câu hỏi mới:** Trong các cặp khóa sau đây của hệ mật RSA với p = 5; q = 7, cặp khóa nào hợp lệ:
- **Phương án gốc:** A. (e = 12 , d =11) | B. (e = 4 , d =11) | C. ( e = 7 , d =23) | D. ( e = 3 , d =18)
- **Phương án mới:** A. (e = 12, d = 11) | B. (e = 4, d = 11) | C. (e = 7, d = 7) | D. (e = 3, d = 18)
- **Đáp án đúng sau chỉnh sửa:** **C. (e = 7, d = 7)**

### `Q0145` (Chương 4)
- **Lý do sửa:** Lỗi trích xuất PDF gộp 2 phương án nhiễu A và B vào chung index 0. Đã tách lại thành 4 phương án riêng biệt và cập nhật correctIndex sang 3.
- **Trường thay đổi:** `options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi:** Các hộp thay thế s-box trong giải thuật DES có số bit đầu vào và đầu ra tương ứng là:
- **Phương án gốc:** A. Vào 4 bit và ra 4 bit Vào 6 bit và ra 6 bit | B. Vào 8 bit và ra 6 bit | C. Vào 6 bit và ra 4 bit
- **Phương án mới:** A. Vào 4 bit và ra 4 bit | B. Vào 6 bit và ra 6 bit | C. Vào 8 bit và ra 6 bit | D. Vào 6 bit và ra 4 bit
- **Đáp án đúng sau chỉnh sửa:** **D. Vào 6 bit và ra 4 bit**

### `Q0175` (Chương 4)
- **Lý do sửa:** Lỗi trích xuất PDF gộp 2 phương án ở index 1, đồng thời hai ý gốc "Trao đổi khóa dễ dàng hơn" và "Quản lý dễ dàng hơn" đều đúng theo Slide Chương 4 trang 68. Đã gộp thành một đáp án đúng đầy đủ ở index 1, tách phương án sai "Chi phí tính toán thấp hơn" sang index 2 và thay index 3 bằng phương án nhiễu sai "Tốc độ mã hóa và giải mã nhanh hơn".
- **Trường thay đổi:** `options[1], options[2], options[3], correctIndex, explanation, verificationStatus`
- **Câu hỏi:** Ưu điểm của kỹ thuật mã hóa khóa công khai so với mã hóa khóa bí mật là:
- **Phương án gốc:** A. Có độ an toàn cao hơn | B. Trao đổi khóa dễ dàng hơn Chi phí tính toán thấp hơn | C. Quản lý dễ dàng hơn
- **Phương án mới:** A. Có độ an toàn cao hơn | B. Trao đổi và quản lý khóa dễ dàng hơn | C. Chi phí tính toán thấp hơn | D. Tốc độ mã hóa và giải mã nhanh hơn
- **Đáp án đúng sau chỉnh sửa:** **B. Trao đổi và quản lý khóa dễ dàng hơn**

### `Q0178` (Chương 4)
- **Lý do sửa:** Đề gốc gây xung đột đáp án do phương án A mơ hồ (AES không dùng Feistel), phương án B sai toán học (thời gian vét cạn tăng theo hàm mũ 2^k) và lỗi chính tả "thuật tóan". Đã làm rõ phương án A và B thành nhận định sai rõ ràng, sửa chính tả để phương án C là đáp án đúng duy nhất.
- **Trường thay đổi:** `question, options[0], options[1], options[2], explanation, verificationStatus`
- **Câu hỏi gốc:** Các phát biểu sau đây phát biểu nào đúng
- **Câu hỏi mới:** Các phát biểu sau đây phát biểu nào đúng?
- **Phương án gốc:** A. Hầu hết các thuật tóan mã hóa đối xứng đều dựa trên cấu trúc thuật toán Feistel | B. Tấn công thông điệp thì thời gian giải mã tỷ lệ với kích thước khóa | C. Hầu hết các thuật tóan mã hóa khối đều đối xứng | D. Tất cả đều đúng
- **Phương án mới:** A. Tất cả các thuật toán mã hóa đối xứng (kể cả AES và mã hóa dòng) đều dựa trên cấu trúc Feistel | B. Khi tấn công vét cạn, thời gian giải mã tỷ lệ tuyến tính với kích thước khóa | C. Hầu hết các thuật toán mã hóa khối đều là mã hóa đối xứng | D. Tất cả đều đúng
- **Đáp án đúng sau chỉnh sửa:** **C. Hầu hết các thuật toán mã hóa khối đều là mã hóa đối xứng**

### `Q0184` (Chương 4)
- **Lý do sửa:** Lỗi trích xuất PDF gộp 2 phương án nhiễu C và D vào chung index 2. Đã tách lại thành 4 phương án độc lập, giữ nguyên đáp án đúng ở index 1.
- **Trường thay đổi:** `options[2], options[3]`
- **Câu hỏi:** Trong DES mỗi hàm chọn Si được dùng để :
- **Phương án gốc:** A. Biến đổi khối dữ liệu mã 48 bit thành 32 bit | B. Biến đổi khối dữ liệu mã 6 bit thành 4 bit | C. Biến đổi khối dữ liệu mã 16 bit thành 4 bit Biến đổi khối dữ liệu mã 32 bit thành 4 bit
- **Phương án mới:** A. Biến đổi khối dữ liệu mã 48 bit thành 32 bit | B. Biến đổi khối dữ liệu mã 6 bit thành 4 bit | C. Biến đổi khối dữ liệu mã 16 bit thành 4 bit | D. Biến đổi khối dữ liệu mã 32 bit thành 4 bit
- **Đáp án đúng sau chỉnh sửa:** **B. Biến đổi khối dữ liệu mã 6 bit thành 4 bit**

### `Q0198` (Chương 5)
- **Lý do sửa:** Lỗi trích xuất PDF gộp phương án nhiễu A ("Bảo mật cao và độ ổn định cao") vào cuối câu hỏi. Đã tách phương án A ra khỏi câu hỏi và cập nhật correctIndex sang 2.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi gốc:** Ưu điểm của điều khiển truy nhập dựa trên các đặc điểm sinh trắc học là: Bảo mật cao và độ ổn định cao
- **Câu hỏi mới:** Ưu điểm của điều khiển truy nhập dựa trên các đặc điểm sinh trắc học là:
- **Phương án gốc:** A. Bảo mật cao và chi phí thấp | B. Bảo mật cao và luôn đi cùng với chủ thể | C. Bảo mật cao và được hỗ trợ rộng rãi
- **Phương án mới:** A. Bảo mật cao và độ ổn định cao | B. Bảo mật cao và chi phí thấp | C. Bảo mật cao và luôn đi cùng với chủ thể | D. Bảo mật cao và được hỗ trợ rộng rãi
- **Đáp án đúng sau chỉnh sửa:** **C. Bảo mật cao và luôn đi cùng với chủ thể**

### `Q0203` (Chương 2)
- **Lý do sửa:** Lỗi trích xuất PDF tách từ "Acunetix" của đáp án D sang cuối phương án C. Đã khôi phục đúng tên đầy đủ của phương án C ("Nessus vulnerability scanner") và đáp án đúng D ("Acunetix Web Vulnerability Scanner").
- **Trường thay đổi:** `options[2], options[3], explanation, verificationStatus`
- **Câu hỏi:** Đâu là một công cụ có khả năng rà quét các lỗ hổng chèn mã SQL cho các trang web?
- **Phương án gốc:** A. nmap | B. Microsoft Baseline Security Analyzer | C. Nessus vulnerability scanner Acunetix | D. Web Vulnerability Scanner
- **Phương án mới:** A. nmap | B. Microsoft Baseline Security Analyzer | C. Nessus vulnerability scanner | D. Acunetix Web Vulnerability Scanner
- **Đáp án đúng sau chỉnh sửa:** **D. Acunetix Web Vulnerability Scanner**

### `Q0206` (Chương 5)
- **Lý do sửa:** Lỗi trích xuất PDF gộp đáp án đúng B với phương án nhiễu C vào chung index 1. Đã tách thành 4 phương án riêng biệt, giữ đáp án đúng ở index 1.
- **Trường thay đổi:** `options[1], options[2], options[3], verificationStatus`
- **Câu hỏi:** Sự khác biệt chính giữa hệ thống ngăn chặn xâm nhập (IPS) và hệ thống phát hiện xâm nhập (IDS) là:
- **Phương án gốc:** A. IPS phát hiện xâm nhập hiệu quả hơn | B. IPS có khả năng chủ động ngăn chặn xâm nhập IDS phát hiện xâm nhập hiệu quả hơn | C. IDS có khả năng chủ động ngăn chặn xâm nhập
- **Phương án mới:** A. IPS phát hiện xâm nhập hiệu quả hơn | B. IPS có khả năng chủ động ngăn chặn xâm nhập | C. IDS phát hiện xâm nhập hiệu quả hơn | D. IDS có khả năng chủ động ngăn chặn xâm nhập
- **Đáp án đúng sau chỉnh sửa:** **B. IPS có khả năng chủ động ngăn chặn xâm nhập**

### `Q0220` (Chương 5)
- **Lý do sửa:** Lỗi trích xuất PDF gộp hai phương án "1" và "3" thành "1 3" ở index 0. Đã tách thành 4 phương án "1", "2", "3", "4" với đáp án đúng là "2" (index 1).
- **Trường thay đổi:** `options[0], options[2], options[3]`
- **Câu hỏi:** Số lượng nhân tố (factor) xác thực sử dụng trong điều khiển truy nhập dựa trên thẻ thông minh là:
- **Phương án gốc:** A. 1 3 | B. 2 | C. 4
- **Phương án mới:** A. 1 | B. 2 | C. 3 | D. 4
- **Đáp án đúng sau chỉnh sửa:** **B. 2**

### `Q0233` (Chương 5)
- **Lý do sửa:** Lỗi trích xuất PDF gốc làm gộp phương án C và D thành một chuỗi duy nhất (chỉ còn 3 phương án). Đã tách lại đúng 4 phương án theo trang 59 của tài liệu đề gốc.
- **Trường thay đổi:** `options[2], options[3]`
- **Câu hỏi:** Phát hiện tấn công, xâm nhập dựa trên bất thường dựa trên giả thiết:
- **Phương án gốc:** A. Các hành vi tấn công, xâm nhập gây tổn hại nghiêm trọng cho hệ thống | B. Các hành vi tấn công, xâm nhập thường có quan hệ chặt chẽ với các hành vi bất thường | C. Các hành vi tấn công, xâm nhập có quan hệ chặt chẽ với các dịch vụ được cung cấp Các hành vi tấn công, xâm nhập gây ngắt quãng dịch vụ cung cấp cho người dùng
- **Phương án mới:** A. Các hành vi tấn công, xâm nhập gây tổn hại nghiêm trọng cho hệ thống | B. Các hành vi tấn công, xâm nhập thường có quan hệ chặt chẽ với các hành vi bất thường | C. Các hành vi tấn công, xâm nhập có quan hệ chặt chẽ với các dịch vụ được cung cấp | D. Các hành vi tấn công, xâm nhập gây ngắt quãng dịch vụ cung cấp cho người dùng
- **Đáp án đúng sau chỉnh sửa:** **B. Các hành vi tấn công, xâm nhập thường có quan hệ chặt chẽ với các hành vi bất thường**

### `Q0252` (Chương 5)
- **Lý do sửa:** Lỗi trích xuất PDF gốc làm gộp 2 phương án 'N-IDS (Network-based IDS)' và 'H-IDS (Host-based IDS)' vào chung phương án B (chỉ còn 3 phương án). Đã tách lại đủ 4 phương án theo trang 63 đề gốc và cập nhật correctIndex = 2 (H-IDS).
- **Trường thay đổi:** `options[1], options[2], options[3], correctIndex`
- **Câu hỏi:** Hệ thống nào được cài đặt trên Host để cung cấp một tính năng IDS ?
- **Phương án gốc:** A. Network sniffer | B. N-IDS (Network-based IDS) H-IDS (Host-based IDS) | C. VPN
- **Phương án mới:** A. Network sniffer | B. N-IDS (Network-based IDS) | C. H-IDS (Host-based IDS) | D. VPN
- **Đáp án đúng sau chỉnh sửa:** **C. H-IDS (Host-based IDS)**

### `Q0286` (Chương 2)
- **Lý do sửa:** Đề gốc có nhiều phương án đều là vấn đề xác thực/trao quyền hợp lệ (đặc biệt cả A 'Sử dụng mật khẩu đơn giản' và C 'Cơ chế xác thực không đủ mạnh' đều nêu nguyên văn trong Slide Chương 2 tr. 35). Đã chuẩn hóa phương án A theo đúng Slide Chương 2 tr. 35 và thay các phương án nhiễu B, C, D bằng các thực hành bảo mật đúng để chỉ còn duy nhất 1 đáp án đúng.
- **Trường thay đổi:** `options[0], options[1], options[2], options[3]`
- **Câu hỏi:** Một trong các vấn đề với xác thực và trao quyền là:
- **Phương án gốc:** A. Sử dụng mật khẩu đơn giản | B. Tất cả các ứng dụng đều chạy với quyền quản trị | C. Cơ chế xác thực không đủ mạnh | D. Người dùng có quyền truy cập quá nhiều tài nguyên
- **Phương án mới:** A. Sử dụng mật khẩu đơn giản, dễ đoán hoặc dùng mật khẩu trong thời gian dài | B. Áp dụng nguyên tắc đặc quyền tối thiểu cho mọi ứng dụng và người dùng | C. Sử dụng cơ chế xác thực mạnh và mã hóa thông tin xác thực khi truyền | D. Kiểm tra quyền truy nhập chặt chẽ ở phía máy chủ trên từng tài nguyên
- **Đáp án đúng sau chỉnh sửa:** **A. Sử dụng mật khẩu đơn giản, dễ đoán hoặc dùng mật khẩu trong thời gian dài**

### `Q0328` (Chương 4)
- **Lý do sửa:** Câu hỏi gốc hỏi chế độ sinh khối bản mã khác nhau cho các khối bản rõ giống nhau nên có nhiều đáp án đúng (CFB, OFB và cả CBC trong cùng thông điệp theo Slide Chương 4 tr. 23). Đã điều chỉnh câu dẫn sang chế độ duy nhất cho ra khối bản mã giống nhau (ECB) để đảm bảo chỉ có duy nhất 1 đáp án đúng.
- **Trường thay đổi:** `question, correctIndex`
- **Câu hỏi gốc:** Chế độ nào sau đây của mã hóa khối cho phép các khối bản rõ giống nhau sinh ra các khối bản mã khác nhau?
- **Câu hỏi mới:** Chế độ hoạt động nào sau đây của mã hóa khối cho ra các khối bản mã giống nhau khi các khối bản rõ đầu vào giống nhau (các khối mã hoàn toàn độc lập nhau)?
- **Phương án gốc:** A. ECB | B. CBC | C. OFB | D. CFB
- **Phương án mới:** A. ECB | B. CBC | C. OFB | D. CFB
- **Đáp án đúng sau chỉnh sửa:** **A. ECB**

### `Q0329` (Chương 4)
- **Lý do sửa:** Câu hỏi gốc hỏi chung 'kích thước bao nhiêu bit' gây tranh cãi giữa 64 bit (tổng độ dài khóa) và 56 bit (khóa hiệu dụng). Đã làm rõ câu dẫn hỏi trực tiếp số bit khóa thực sử dụng (không tính 8 bit kiểm tra chẵn lẻ) và chuẩn hóa phương án C thành '56 bit' để chỉ có duy nhất 1 đáp án đúng.
- **Trường thay đổi:** `question, options[2]`
- **Câu hỏi gốc:** Khóa sử dụng trong giải thuật DES có kích thước bao nhiêu bit?
- **Câu hỏi mới:** Trong giải thuật DES, số bit khóa thực sử dụng (hiệu dụng, không tính 8 bit kiểm tra chẵn lẻ) là bao nhiêu?
- **Phương án gốc:** A. 64 bit | B. 128 bit | C. 56 bit (hiệu dụng) | D. 192 bit
- **Phương án mới:** A. 64 bit | B. 128 bit | C. 56 bit | D. 192 bit
- **Đáp án đúng sau chỉnh sửa:** **C. 56 bit**

### `Q0332` (Chương 4)
- **Lý do sửa:** Cả 4 phương án gốc đều sai về mặt lý thuyết mật mã vì phương án C ghi nhầm phép XOR là 'phi tuyến tính' (thực tế XOR là phép toán tuyến tính). Đã sửa phương án C theo đúng Giáo trình Đậu Hoàng tr. 77 và đặt correctIndex = 2.
- **Trường thay đổi:** `options[2], correctIndex`
- **Câu hỏi:** Trong mã hóa khối, việc thực hiện phép XOR giữa bản rõ và khóa mã được sử dụng để:
- **Phương án gốc:** A. Hoán vị các bit trong bản rõ | B. Thay thế các bit bằng giá trị tương ứng | C. Kết hợp bản rõ và khóa một cách phi tuyến tính | D. Tạo chuỗi ngẫu nhiên cho bản rõ
- **Phương án mới:** A. Hoán vị các bit trong bản rõ | B. Thay thế các bit bằng giá trị tương ứng | C. Kết hợp từng bit của bản rõ với bit tương ứng của khóa theo phép toán logic tuyến tính | D. Tạo chuỗi ngẫu nhiên cho bản rõ
- **Đáp án đúng sau chỉnh sửa:** **C. Kết hợp từng bit của bản rõ với bit tương ứng của khóa theo phép toán logic tuyến tính**

### `Q0340` (Chương 4)
- **Lý do sửa:** Đề gốc thiếu đáp án đúng về mặt toán học: mã hóa Caesar cho 'WORLD' với k = -3 cho kết quả chính xác là 'TLOIA' (đã kiểm chứng bằng Python), nhưng phương án D gốc bị ghi sai thành 'TLQJA'. Đã sửa phương án D thành 'TLOIA' và đặt correctIndex = 3.
- **Trường thay đổi:** `options[3], correctIndex`
- **Câu hỏi:** Trong mã hóa dịch vòng, nếu khóa k = -3, bản rõ 'WORLD' được mã hóa thành:
- **Phương án gốc:** A. UNQJB | B. TNLIA | C. TOKFC | D. TLQJA
- **Phương án mới:** A. UNQJB | B. TNLIA | C. TOKFC | D. TLOIA
- **Đáp án đúng sau chỉnh sửa:** **D. TLOIA**

### `Q0341` (Chương 4)
- **Lý do sửa:** Đề gốc thiếu đáp án đúng về mặt toán học và có phương án A/D gần trùng nhau: mã hóa Caesar cho 'CRYPTOGRAPHY' với k = 5 cho kết quả chính xác là 'HWDUYTLWFUMD' (đã kiểm chứng bằng Python). Đã sửa phương án D thành 'HWDUYTLWFUMD' và đặt correctIndex = 3.
- **Trường thay đổi:** `options[3], correctIndex`
- **Câu hỏi:** Nếu mã hóa dịch vòng với bản rõ 'CRYPTOGRAPHY' và khóa k = 5, bản mã là:
- **Phương án gốc:** A. FWDUWRJUWMWD | B. HWFYXSHWVWVF | C. HTSYXWLQXQLY | D. HWDUWRJUWMWD
- **Phương án mới:** A. FWDUWRJUWMWD | B. HWFYXSHWVWVF | C. HTSYXWLQXQLY | D. HWDUYTLWFUMD
- **Đáp án đúng sau chỉnh sửa:** **D. HWDUYTLWFUMD**

### `Q0343` (Chương 4)
- **Lý do sửa:** Câu hỏi gốc dùng cụm 'khóa sử dụng' gây nhập nhằng giữa tổng chiều dài khóa 64-bit và độ dài khóa thực sử dụng 56-bit (Slide Chương 4 tr. 42). Đã bổ sung cụm làm rõ '(không tính 8 bit kiểm tra chẵn lẻ)' vào câu hỏi để 56-bit là đáp án đúng duy nhất.
- **Trường thay đổi:** `question`
- **Câu hỏi gốc:** Trong thuật toán DES, khóa sử dụng có độ dài:
- **Câu hỏi mới:** Trong thuật toán DES, độ dài khóa thực sự sử dụng cho quá trình mã hóa (không tính 8 bit kiểm tra chẵn lẻ) là:
- **Phương án gốc:** A. 56-bit | B. 64-bit | C. 128-bit | D. 192-bit
- **Phương án mới:** A. 56-bit | B. 64-bit | C. 128-bit | D. 192-bit
- **Đáp án đúng sau chỉnh sửa:** **A. 56-bit**

### `Q0346` (Chương 4)
- **Lý do sửa:** Đề gốc chứa cả MD5 (A) và SHA-1 (B) đều là hàm băm đã bị phát hiện lỗi đụng độ và không còn được khuyến nghị (Slide Chương 2 tr. 36 và Slide Chương 4 tr. 100). Đã thay phương án B ('SHA-1') bằng 'SHA-512' để chỉ còn duy nhất MD5 là đáp án đúng.
- **Trường thay đổi:** `options[1]`
- **Câu hỏi:** Hàm băm nào không được khuyến nghị sử dụng vì yếu điểm bảo mật?
- **Phương án gốc:** A. MD5 | B. SHA-1 | C. SHA-256 | D. SHA-3
- **Phương án mới:** A. MD5 | B. SHA-512 | C. SHA-256 | D. SHA-3
- **Đáp án đúng sau chỉnh sửa:** **A. MD5**

### `Q0348` (Chương 1)
- **Lý do sửa:** Đề gốc có lỗi chính tả ('trống Hacker'), lỗi diễn đạt ở phương án B ('bảo vệ mạng khi truyền chúng') và gây nhập nhằng với khái niệm An toàn Internet ở phương án C. Đã chuẩn hóa các phương án dựa nguyên văn theo định nghĩa An ninh mạng trong Giáo trình Đậu Hoàng (2016) tr. 19.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi gốc:** An toàn mạng là gì?
- **Câu hỏi mới:** An toàn mạng (an ninh mạng) là gì?
- **Phương án gốc:** A. Là tập hợp các công cụ thiết kế để bảo vệ dữ liệu và trống Hacker | B. Là các phương tiện bảo vệ mạng khi truyền chúng. | C. Là các phương tiện bảo vệ dữ liệu khi truyền chúng trên tập các mạng liên kết với nhau. | D. Là những phần mềm trống Hacker.
- **Phương án mới:** A. Chỉ là tập hợp các phần mềm diệt virus dùng để chống hacker trên máy tính cá nhân. | B. Chỉ là việc mã hóa dữ liệu cục bộ được lưu trữ trên ổ cứng máy chủ. | C. Là việc đảm bảo an toàn cho hệ thống mạng và các thông tin truyền tải trên mạng, chống lại các tấn công, xâm nhập trái phép. | D. Là quá trình thiết kế và lắp đặt cáp truyền dẫn vật lý cho mạng cục bộ.
- **Đáp án đúng sau chỉnh sửa:** **C. Là việc đảm bảo an toàn cho hệ thống mạng và các thông tin truyền tải trên mạng, chống lại các tấn công, xâm nhập trái phép.**

### `Q0350` (Chương 3)
- **Lý do sửa:** Cả 4 phương án trong đề gốc đều là các ví dụ về hiểm họa vô tình nên không có đáp án đúng duy nhất. Đã khái quát hóa phương án A theo Giáo trình Đậu Hoàng (2016) tr. 43 và thay B, C, D bằng các hành vi tấn công cố ý để chỉ còn duy nhất 1 đáp án đúng.
- **Trường thay đổi:** `options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi:** Hiểm họa vô tình là gì?
- **Phương án gốc:** A. Là khi người dùng khởi động hệ thống ở chế độ đặc quyền, có thể tuỳ ý chỉnh sửa hệ thống. Sau đó không chuyển sang chế độ thông thường, vô tình kẻ xấu lợi dụng. | B. Quên không đặt Password. | C. Quên không tắt phần máy. | D. Vô tình để lộ thông tin.
- **Phương án mới:** A. Là mối đe dọa phát sinh ngoài ý muốn hoặc ngẫu nhiên (như thao tác nhầm, quên thoát chế độ đặc quyền, sự cố thiên tai) mà không có chủ đích phá hoại. | B. Là hành vi tin tặc chủ động cài đặt mã độc để đánh cắp dữ liệu mật của hệ thống. | C. Là cuộc tấn công từ chối dịch vụ (DoS) được kẻ tấn công triển khai có chủ đích. | D. Là hành vi cố tình khai thác lỗ hổng bảo mật để chiếm quyền quản trị trái phép.
- **Đáp án đúng sau chỉnh sửa:** **A. Là mối đe dọa phát sinh ngoài ý muốn hoặc ngẫu nhiên (như thao tác nhầm, quên thoát chế độ đặc quyền, sự cố thiên tai) mà không có chủ đích phá hoại.**

### `Q0351` (Chương 3)
- **Lý do sửa:** Cả 4 phương án trong đề gốc đều mô tả các hành vi cố ý gây hại nên có nhiều đáp án đúng. Đã tổng hợp định nghĩa hiểm họa cố ý vào phương án D theo Giáo trình Đậu Hoàng (2016) tr. 43 và thay A, B, C bằng các sự cố vô tình/ngẫu nhiên để chỉ còn duy nhất 1 đáp án đúng.
- **Trường thay đổi:** `options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi:** Hiểm họa cố ý là gì?
- **Phương án gốc:** A. Cố tình gây mất mất dữ liệu. | B. Cố tình lấy cắp dữ liệu. | C. Cố tình để lộ thông tin. | D. Cố tình truy nhập hệ thống trái phép.
- **Phương án mới:** A. Sự cố mất điện đột ngột hoặc thiên tai làm gián đoạn hoạt động của hệ thống. | B. Người dùng vô tình xóa nhầm tệp tin quan trọng trong quá trình thao tác. | C. Lỗi hỏng hóc phần cứng tự nhiên của ổ đĩa cứng sau thời gian dài sử dụng. | D. Là mối đe dọa chủ động, có chủ đích gây hại như truy nhập trái phép, đánh cắp, phá hoại dữ liệu hoặc tấn công hệ thống.
- **Đáp án đúng sau chỉnh sửa:** **D. Là mối đe dọa chủ động, có chủ đích gây hại như truy nhập trái phép, đánh cắp, phá hoại dữ liệu hoặc tấn công hệ thống.**

### `Q0354` (Chương 3)
- **Lý do sửa:** Đề gốc bị trùng lặp nguyên văn giữa phương án A và phương án C. Đã thay phương án C bằng một mô tả tấn công chủ động khác biệt để đảm bảo 4 phương án phân biệt và chỉ có duy nhất đáp án A đúng.
- **Trường thay đổi:** `options[2]`
- **Câu hỏi:** Tấn công bị động là?
- **Phương án gốc:** A. Là quá trình do thám, theo dõi đường truyền để nhận được nội dung bản tin hoặc theo dõi luồng truyền tin. | B. Là thay đổi luồng dữ liệu để: giả mạo một người nào đó, lặp lại bản tin trước, thay đổi bản tin khi truyền, từ chối dịch vụ. | C. Là quá trình do thám, theo dõi đường truyền để nhận được nội dung bản tin hoặc theo dõi luồng truyền tin. | D. Là một thực thể tấn công giả danh một thực thể khác.
- **Phương án mới:** A. Là quá trình do thám, theo dõi đường truyền để nhận được nội dung bản tin hoặc theo dõi luồng truyền tin. | B. Là thay đổi luồng dữ liệu để: giả mạo một người nào đó, lặp lại bản tin trước, thay đổi bản tin khi truyền, từ chối dịch vụ. | C. Là quá trình chèn mã độc hoặc sửa đổi tệp tin hệ thống nhằm chiếm quyền kiểm soát máy chủ. | D. Là một thực thể tấn công giả danh một thực thể khác.
- **Đáp án đúng sau chỉnh sửa:** **A. Là quá trình do thám, theo dõi đường truyền để nhận được nội dung bản tin hoặc theo dõi luồng truyền tin.**

### `Q0375` (Chương 4)
- **Lý do sửa:** Đề gốc bị trùng lặp nguyên văn giữa phương án A và phương án C. Đã thay phương án C bằng mô tả mã hóa khóa bất đối xứng để loại bỏ trùng lặp và giữ duy nhất đáp án A đúng.
- **Trường thay đổi:** `options[2]`
- **Câu hỏi:** Mã đối xứng là gì?
- **Phương án gốc:** A. Là mã một khoá hay mã khóa riêng hay mã khoá thỏa thuận | B. Là cơ sở cho việc nghiên cứu và phát triển thuật toán mã hóa đối xứng | C. Là mã một khoá hay mã khóa riêng hay mã khoá thỏa thuận | D. Là cách xử lý thông tin của thuật toán mã, giải mã, tác động của khóa vào bản mã, độ dài của khóa.
- **Phương án mới:** A. Là mã một khoá hay mã khóa riêng hay mã khoá thỏa thuận | B. Là cơ sở cho việc nghiên cứu và phát triển thuật toán mã hóa đối xứng | C. Là mã hóa sử dụng cặp hai khóa khác nhau gồm khóa công khai để mã hóa và khóa riêng để giải mã | D. Là cách xử lý thông tin của thuật toán mã, giải mã, tác động của khóa vào bản mã, độ dài của khóa.
- **Đáp án đúng sau chỉnh sửa:** **A. Là mã một khoá hay mã khóa riêng hay mã khoá thỏa thuận**

### `Q0377` (Chương 4)
- **Lý do sửa:** Đề gốc bị trùng lặp nguyên văn giữa phương án B và phương án D nên không thể chọn duy nhất 1 đáp án. Đã chuẩn hóa phương án B theo định nghĩa Slide Chương 4 tr. 39 & Giáo trình tr. 72, thay phương án D bằng đặc trưng của mã bất đối xứng, và đặt correctIndex = 1.
- **Trường thay đổi:** `options[0], options[1], options[2], options[3], correctIndex`
- **Câu hỏi:** Đặc trưng của mã đối xứng?
- **Phương án gốc:** A. Là cách xử lý thông tin của thuật toán mã, giải mã, tác động của khóa vào bản mã, độ dài của khóa . | B. Là mã một khoá hay mã khóa riêng hay mã khoá thỏa thuận | C. Là cơ sở cho việc nghiên cứu và phát triển thuật toán mã hóa đối xứng | D. Là mã một khoá hay mã khóa riêng hay mã khoá thỏa thuận
- **Phương án mới:** A. Là cách xử lý thông tin của thuật toán mã, giải mã, tác động của khóa vào bản mã, độ dài của khóa. | B. Sử dụng một khóa duy nhất (khóa riêng/bí mật) cho cả quá trình mã hóa và giải mã. | C. Là cơ sở cho việc nghiên cứu và phát triển thuật toán mã hóa đối xứng. | D. Sử dụng một cặp hai khóa khác nhau gồm khóa công khai để mã hóa và khóa bí mật để giải mã.
- **Đáp án đúng sau chỉnh sửa:** **B. Sử dụng một khóa duy nhất (khóa riêng/bí mật) cho cả quá trình mã hóa và giải mã.**

### `Q0379` (Chương 4)
- **Lý do sửa:** Đề gốc có phương án B và C gần như trùng lặp hoàn toàn và câu hỏi 'Mật mã là gì?' dễ gây nhầm lẫn với riêng khâu mã hóa. Đã làm rõ câu hỏi thành 'Một hệ mật mã (hệ mã hóa) bao gồm gì?' và tách riêng phương án B (chỉ mã hóa), C (chỉ giải mã) để chỉ còn duy nhất đáp án D đúng theo Slide Chương 4 tr. 5.
- **Trường thay đổi:** `question, options[1], options[2]`
- **Câu hỏi gốc:** Mật mã là gì?
- **Câu hỏi mới:** Một hệ mật mã (hệ mã hóa) bao gồm gì?
- **Phương án gốc:** A. Một phương pháp bất kỳ của người quản trị hay người dùng thực hiện với mục đích làm mã hóa văn bản. | B. Quá trình biến đổi thông tin từ dạng đọc được sang dạng không đọc được. | C. Quá trình biến đổi từ dạng đọc được sang dạng không đọc được. | D. Bao gồm 2 quá trình mã hóa và giải mã.
- **Phương án mới:** A. Một phương pháp bất kỳ của người quản trị hay người dùng thực hiện với mục đích làm mã hóa văn bản. | B. Chỉ là quá trình biến đổi thông tin từ dạng đọc được sang dạng không đọc được (mã hóa). | C. Chỉ là quá trình biến đổi bản mã từ dạng không đọc được trở lại dạng đọc được ban đầu (giải mã). | D. Bao gồm 2 quá trình mã hóa và giải mã.
- **Đáp án đúng sau chỉnh sửa:** **D. Bao gồm 2 quá trình mã hóa và giải mã.**

### `Q0383` (Chương 4)
- **Lý do sửa:** Đề gốc dịch sai thuật ngữ ('hai khóa công khai', 'Một hoặc nhiều khóa duy nhất') và cả 4 phương án gần như trùng lặp nhau. Đã viết lại câu hỏi và 4 phương án phân biệt rõ ràng dựa trên Slide Chương 4 tr. 10–11.
- **Trường thay đổi:** `question, options[0], options[1], options[2], options[3]`
- **Câu hỏi gốc:** Số khóa được sử dụng khi mã hóa là?
- **Câu hỏi mới:** Theo phân loại các hệ mã hóa hiện đại, số lượng khóa được sử dụng trong một hệ mã hóa là:
- **Phương án gốc:** A. Một khóa duy nhất – khóa riêng hoặc hai khóa công khai | B. Một hoặc nhiều khóa duy nhất – khóa riêng hoặc hai khóa công khai | C. Một khóa duy nhất – khóa riêng hoặc một khóa công khai | D. Một hoặc nhiều khóa duy nhất – khóa riêng hoặc một khóa công khai
- **Phương án mới:** A. Một khóa bí mật duy nhất (mã hóa đối xứng) hoặc một cặp hai khóa gồm khóa công khai và khóa riêng (mã hóa khóa công khai) | B. Luôn chỉ sử dụng duy nhất một khóa công khai cho cả quá trình mã hóa và giải mã | C. Không cần sử dụng bất kỳ khóa nào trong quá trình mã hóa và giải mã | D. Luôn sử dụng cố định ba khóa độc lập cho mọi thuật toán mã hóa
- **Đáp án đúng sau chỉnh sửa:** **A. Một khóa bí mật duy nhất (mã hóa đối xứng) hoặc một cặp hai khóa gồm khóa công khai và khóa riêng (mã hóa khóa công khai)**

### `Q0398` (Chương 4)
- **Lý do sửa:** Câu hỏi gốc ghi nhầm 'Các loại mã thay thế cổ điển là?' khiến phương án A ('Mã thay thế và mã hoán vị') mâu thuẫn với đề bài vì mã hoán vị không thuộc mã thay thế. Đã sửa câu dẫn thành 'Hai phương pháp cơ bản của mã hóa cổ điển là?' theo Slide Chương 4 tr. 26 và làm rõ các phương án nhiễu.
- **Trường thay đổi:** `question, options[1], options[2], options[3]`
- **Câu hỏi gốc:** Các loại mã thay thế cổ điển là?
- **Câu hỏi mới:** Hai phương pháp cơ bản của mã hóa cổ điển là?
- **Phương án gốc:** A. Mã thay thế và mã hoán vị | B. Mã thay thế | C. Mã hoán vị | D. Tất cả đều sai
- **Phương án mới:** A. Mã thay thế và mã hoán vị | B. Chỉ có mã thay thế | C. Chỉ có mã hoán vị | D. Mã hóa khóa công khai và hàm băm
- **Đáp án đúng sau chỉnh sửa:** **A. Mã thay thế và mã hoán vị**

### `Q0431` (Chương 4)
- **Lý do sửa:** Đề gốc bị trống nội dung ở hai phương án C và D (đều là chuỗi rỗng '" "'). Đã kiểm chứng phép tính 50^12 mod 190 = 20 bằng Python và bổ sung 2 phương án nhiễu số học phân biệt ('30', '40') vào C và D.
- **Trường thay đổi:** `options[2], options[3]`
- **Câu hỏi:** Cho bản rõ x=50 khoá công khai n=190, e=12 khi mã hoá bản rõ x với khoá trên theo hệ RSA ta sẽ thu được bản mã nào sau đây?
- **Phương án gốc:** A. 20 | B. 19 | C. " " | D. " "
- **Phương án mới:** A. 20 | B. 19 | C. 30 | D. 40
- **Đáp án đúng sau chỉnh sửa:** **A. 20**

### `Q0441` (Chương 4)
- **Lý do sửa:** Đề gốc chứa cả RSA (A) và ElGamal (C) đều là hệ mã hóa khóa công khai dùng để mã hóa thông tin theo Slide Chương 4 tr. 69, đồng thời viết sai chính tả 'Diff Hellman'. Đã thay 'EL-Gamal' bằng 'SHA-256' và chuẩn hóa 'Diffie-Hellman' để chỉ còn duy nhất RSA là đáp án đúng.
- **Trường thay đổi:** `options[1], options[2]`
- **Câu hỏi:** Những hệ thống với khoá mở nào sau đây được sử dụng để mã hoá thông tin?
- **Phương án gốc:** A. RSA | B. Diff Hellman | C. EL-Gamal | D. DSS
- **Phương án mới:** A. RSA | B. Diffie-Hellman | C. SHA-256 | D. DSS
- **Đáp án đúng sau chỉnh sửa:** **A. RSA**

### `Q0532` (Chương 2)
- **Lý do sửa:** Đề gốc đưa 'Nessus' vào phương án A trong khi Slide Chương 2 tr. 43 phân loại Nessus thuộc nhóm công cụ rà quét lỗ hổng bảo mật hệ thống (còn Acunetix và IBM AppScan thuộc nhóm ứng dụng web), gây mâu thuẫn với đáp án D ('Tất cả các đáp án trên'). Đã thay 'Nessus' bằng 'SQLMap' (nguyên văn trong danh sách công cụ quét lỗ hổng ứng dụng web của Slide Chương 2 tr. 43) để đáp án D hoàn toàn chính xác.
- **Trường thay đổi:** `options[0]`
- **Câu hỏi:** Công cụ quét lỗ hổng bảo mật web bao gồm:
- **Phương án gốc:** A. Nessus | B. Acunetix | C. IBM AppScan | D. Tất cả các đáp án trên
- **Phương án mới:** A. SQLMap | B. Acunetix | C. IBM AppScan | D. Tất cả các đáp án trên
- **Đáp án đúng sau chỉnh sửa:** **D. Tất cả các đáp án trên**

### `Q0576` (Chương 4)
- **Lý do sửa:** Đề gốc có 2 đáp án đồng nghĩa đều đúng theo Slide Chương 4 tr. 39 là 'Khóa bí mật' (B) và 'Khóa đối xứng' (D). Đã thay phương án B bằng 'Chữ ký số' để loại bỏ trùng nghĩa và chỉ còn duy nhất đáp án D ('Khóa đối xứng') đúng.
- **Trường thay đổi:** `options[1]`
- **Câu hỏi:** DES là dạng mã hóa nào?
- **Phương án gốc:** A. Khóa công khai | B. Khóa bí mật | C. Hàm băm | D. Khóa đối xứng
- **Phương án mới:** A. Khóa công khai | B. Chữ ký số | C. Hàm băm | D. Khóa đối xứng
- **Đáp án đúng sau chỉnh sửa:** **D. Khóa đối xứng**
