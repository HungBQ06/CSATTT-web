# Báo cáo Giải lại & Xác minh Ngân hàng Câu hỏi CSATTT (Bản Web Copy)

- **File gốc (giữ nguyên, không ghi đè):** `src/data/questions.json`
- **File đã xóa đáp án & giải thích cũ:** `src/data/questions.blind.json`
- **File đã giải lại từ đầu theo slide & giáo trình:** `src/data/questions.reverified.json`

## 1. Thống kê tổng quan (615 câu hỏi)

| Hạng mục | Số lượng | Tỷ lệ |
| :--- | :---: | :---: |
| Tổng số câu hỏi đã xử lý | **615** | 100% |
| **Đã xác minh** (`verified`) | **489** | 79.5% |
| **Chưa đủ căn cứ** (`unverified`) | **88** | 14.3% |
| **Có mâu thuẫn / lỗi đề** (`conflict`) | **38** | 6.2% |
| Số câu có đáp án khác so với bản cũ | **46** | 7.5% |

### Phân bố nguồn tham khảo
- Trích dẫn từ **6 Slide bài giảng PTIT**: **495** câu
- Trích dẫn từ **Giáo trình Đậu Hoàng (2016)**: **26** câu
- **Chưa tìm thấy nguồn phù hợp** (để trống trung thực): **94** câu

### Phân bố theo 6 chương
- Chương 1: **79** • Chương 2: **76** • Chương 3: **124** • Chương 4: **250** • Chương 5: **76** • Chương 6: **10**

## 2. Danh sách các câu có đáp án thay đổi khi giải lại từ đầu (46 câu)

- **`Q0008`** (Ch.1 • `verified`): Một thông điệp có nội dung nhạy cảm truyền trên mạng bị sửa đổi. Các thuộc tính an toàn thông tin nào bị vi phạm?
  - Đáp án cũ: ~~B. Bí mật và Toàn vẹn~~ → Đáp án mới: **D. Toàn vẹn**
  - Lý do: Hành vi sửa đổi nội dung thông điệp trên đường truyền trực tiếp vi phạm tính Toàn vẹn (Integrity), vì tính toàn vẹn đảm bảo thông tin không bị sửa đổi trái phép. Đề bài chỉ nêu thông điệp bị sửa đổi, 
- **`Q0011`** (Ch.2 • `conflict`): Một trong các biện pháp cụ thể cho quản lý, khắc phục các lỗ hổng bảo mật và tăng cường khả năng đề kháng cho hệ thống là:
  - Đáp án cũ: ~~A. Định kỳ cập nhật thông tin về các lỗ hổng từ các trang web chính thức~~ → Đáp án mới: **B. Định kỳ cập nhật các bản vá và nâng cấp hệ điều hành**
  - Ghi chú: Cả phương án A (index 0) và phương án B (index 1) đều tương ứng với hai biện pháp cụ thể trên cùng Slide Chương 2 trang 41; chọn index 1 vì khớp cụm từ 'Định kỳ cập nhật các bản vá...' nguyên văn nhất.
- **`Q0020`** (Ch.5 • `unverified`): Trong suốt quá trình kiểm định một bản ghi hệ thống máy chủ, các mục nào sau đây có thể được xem như là một khả năng đe dọa bảo mật ?
  - Đáp án cũ: ~~C. Năm trăm ngàn công việc in được gởi đến một máy in~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Câu hỏi dịch từ ngân hàng ngoài (CompTIA Security+), không có cơ sở trong slide hoặc giáo trình PTIT và hai phương án A, C đều có thể coi là dấu hiệu đe dọa bảo mật.
- **`Q0040`** (Ch.1 • `conflict`): Các lớp phòng vệ điển hình để đàm bảo ATTT và an toàn HTTT: Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Integrity).
  - Đáp án cũ: ~~C. Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Security).~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Lỗi trích xuất từ nguồn PDF: phương án đúng (phương án A gốc) bị gộp vào câu hỏi, khiến cả 3 phương án còn lại đều không chính xác so với Slide Chương 1 trang 55.
- **`Q0108`** (Ch.3 • `verified`): Để thực hiện tấn công Smurf, tin tặc phải giả mạo địa chỉ gói tin ICMP trong yêu cầu tấn công. Tin tặc sử dụng…
  - Đáp án cũ: ~~A. Địa chỉ máy nạn nhân làm địa đích của gói tin~~ → Đáp án mới: **C. Địa chỉ máy nạn nhân làm địa chỉ nguồn của gói tin**
  - Lý do: Trong kịch bản tấn công Smurf, kẻ tấn công gửi nhiều gói ICMP (Ping) mang địa chỉ IP nguồn giả mạo là địa chỉ của máy nạn nhân tới địa chỉ quảng bá (broadcast), khiến toàn bộ máy trong mạng phản hồi d
- **`Q0112`** (Ch.3 • `verified`): Đâu không phải là mối quan hệ giữa mối đe dọa và lỗ hổng
  - Đáp án cũ: ~~D. Không thể triệt tiêu được hết các mối đe dọa, nhưng có thể giảm thiểu các lỗ hổng, qua đó giảm thiểu khả năng bị tận dụng để tấn công~~ → Đáp án mới: **B. Không thể triệt tiêu được hết các lỗ hỏng, nhưng có thể giảm thiểu các mối đe dọa, qua đó giảm thiểu khả năng bị tận dụng để tấn công**
  - Lý do: Slide Chương 3 khẳng định không thể triệt tiêu hết các mối đe dọa nhưng có thể giảm thiểu các lỗ hổng để hạn chế tấn công; phương án B đảo ngược hai vế này nên là phát biểu sai.
- **`Q0130`** (Ch.4 • `verified`): PGP đảm bảo tính bí mật thông điệp bằng cách sử dụng:
  - Đáp án cũ: ~~C. Mã hóa khóa bất đối xứng sử dụng khóa công khai~~ → Đáp án mới: **B. Mã hóa khóa đối xứng sử dụng khóa phiên**
  - Lý do: Để đảm bảo tính bí mật cho thông điệp, PGP dùng mã hóa khóa đối xứng (khóa bí mật) với một khóa phiên dùng một lần để mã hóa dữ liệu, còn khóa công khai chỉ dùng để mã hóa khóa phiên đó.
- **`Q0152`** (Ch.4 • `verified`): PGP đảm bảo tính xác thực thông điệp bằng cách:
  - Đáp án cũ: ~~B. Sử dụng hàm băm có khóa MAC~~ → Đáp án mới: **D. Tạo và kiểm tra chữ ký số**
  - Lý do: Theo Slide Chương 4 trang 139–140, PGP đảm bảo tính xác thực thông điệp thông qua cơ chế tạo và kiểm tra chữ ký số (điện tử) bằng khóa riêng/khóa công khai của người gửi.
- **`Q0175`** (Ch.4 • `conflict`): Ưu điểm của kỹ thuật mã hóa khóa công khai so với mã hóa khóa bí mật là:
  - Đáp án cũ: ~~B. Trao đổi khóa dễ dàng hơn Chi phí tính toán thấp hơn~~ → Đáp án mới: **C. Quản lý dễ dàng hơn**
  - Ghi chú: Phương án B bị gộp lỗi trích xuất PDF từ hai phương án gốc: 'Trao đổi khóa dễ dàng hơn' (đúng) và 'Chi phí tính toán thấp hơn' (sai). Phương án C ('Quản lý dễ dàng hơn') là phương án duy nhất không chứa nhận định sai.
- **`Q0177`** (Ch.4 • `verified`): Các thuật toán nào sau đây không phải là thuật toán mã hóa đối xứng
  - Đáp án cũ: ~~C. RC4, RC5, IDEA, Blowfish~~ → Đáp án mới: **D. IDEA, Blowfish, AES, Elliptic Curve**
  - Lý do: Triple-DES, RC4, RC5, IDEA, Blowfish và AES đều là các thuật toán mã hóa đối xứng (Slide Chương 4 trang 38), còn Elliptic Curve (ECC) là mật mã khóa công khai (bất đối xứng).
- **`Q0178`** (Ch.4 • `conflict`): Các phát biểu sau đây phát biểu nào đúng
  - Đáp án cũ: ~~D. Tất cả đều đúng~~ → Đáp án mới: **C. Hầu hết các thuật tóan mã hóa khối đều đối xứng**
  - Ghi chú: Câu hỏi trích từ ngân hàng ngoài giáo trình PTIT; nhận định B sai về toán học (thời gian vét cạn tăng theo hàm mũ theo kích thước khóa), còn nhận định A không đúng với AES (dùng SPN) và mã hóa dòng.
- **`Q0179`** (Ch.4 • `verified`): Mã hóa nào sau đây là một tiêu chuẩn dùng để phát triển cho việc tạo ra thông điệp an toàn?
  - Đáp án cũ: ~~A. Data Encryption Standard~~ → Đáp án mới: **C. Secure Hash Algorithm**
  - Ghi chú: Câu hỏi dịch từ bản tiếng Anh gốc ('creating a secure message digest') nhưng dịch thiếu từ 'rút gọn'.
- **`Q0180`** (Ch.4 • `unverified`): Các yếu tố ảnh hưởng đến quá trình mã hóa
  - Đáp án cũ: ~~A. Thuật toán mã hóa, giải mã, và tính an toàn của kênh truyền~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Không tìm thấy căn cứ trong 6 slide chính thức và giáo trình Đậu Hoàng (2016) cho câu hỏi này.
- **`Q0182`** (Ch.4 • `verified`): Nội dung nào sau đây không cần sử dụng mật mã ?
  - Đáp án cũ: ~~C. Toàn vẹn~~ → Đáp án mới: **D. Truy cập**
  - Lý do: Slide Chương 4 trang 16 liệt kê các thuộc tính cần mật mã là Bí mật (Bảo mật), Toàn vẹn, Xác thực và Không thể chối bỏ; 'Truy cập' không phải một thuộc tính/chức năng cốt lõi của mật mã.
- **`Q0190`** (Ch.5 • `verified`): Quản trị văn phòng của bạn đang được huấn luyện để thực hiện sao lưu máy chủ. Phương pháp xác thực nào là lý tưởng đối với tình huống này ?
  - Đáp án cũ: ~~A. MAC~~ → Đáp án mới: **C. RBAC**
  - Lý do: Khi một nhân viên đảm nhận thêm nhiệm vụ/chức trách cụ thể (sao lưu máy chủ), việc cấp quyền dựa trên vai trò công việc (RBAC) là mô hình lý tưởng vì chỉ cần gán người đó vào vai trò tương ứng.
- **`Q0208`** (Ch.3 • `unverified`): Không nên sử dụng nhiều hơn 1 phần mềm quét virus chạy ở chế độ quét theo thời gian thực trên một máy tính vì:
  - Đáp án cũ: ~~A. Các phần mềm quét virus xung đột với nhau~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Tài liệu chính thức (Slide Chương 3 trang 113–114 và Giáo trình Đậu Hoàng 2016) không đề cập đến việc chạy nhiều hơn 1 phần mềm quét virus thời gian thực.
- **`Q0226`** (Ch.5 • `verified`): Qui trình xác thực nào sử dụng nhiều hơn một yếu tố xác thực để login?
  - Đáp án cũ: ~~C. Thẻ thông minh~~ → Đáp án mới: **A. Đa yếu tố ( multi-factor)**
  - Lý do: Quy trình xác thực sử dụng nhiều hơn một yếu tố xác thực (ví dụ kết hợp 'cái bạn có' và 'cái bạn biết' như trong Smartcard hai yếu tố) được gọi là xác thực đa yếu tố (multi-factor authentication). Sin
- **`Q0238`** (Ch.5 • `unverified`): Các hệ điều hành Microsoft Windows và Linux sử dụng các mô hình điều khiển truy cập nào dưới đây?
  - Đáp án cũ: ~~A. DAC và Role-BAC~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Tài liệu chính thức (Slide Chương 5 và Giáo trình Đậu Hoàng 2016) không đề cập cặp mô hình điều khiển truy nhập cụ thể của Microsoft Windows và Linux.
- **`Q0241`** (Ch.5 • `unverified`): Đối với Firewall lọc gói, hình thức tấn công nào sau đây được thực hiện
  - Đáp án cũ: ~~A. Nhái địa chỉ IP, tấn công giữa, tấn công biên~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Tài liệu chính thức PTIT (Slide Chương 5 và Giáo trình 2016) không đề cập 'tấn công đường đi nguồn' hay 'tấn công từng mẫu nhỏ' (theo giáo trình ngoài của Stallings thì đáp án là B).
- **`Q0245`** (Ch.5 • `unverified`): Bộ lọc địa chỉ MAC được định nghĩa như :
  - Đáp án cũ: ~~A. Được phép truy cập đến một địa chỉ MAC nhất định.~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Tài liệu chính thức PTIT không trình bày khái niệm bộ lọc địa chỉ MAC; hơn nữa cả A và B chỉ mô tả một chiều (allow/deny) của MAC filtering.
- **`Q0247`** (Ch.5 • `verified`): Đặc tính nào của các thiết bị mạng như router hay switch, cho phép điều khiển truy cập dữ liệu trên mạng ?
  - Đáp án cũ: ~~C. Tường lửa~~ → Đáp án mới: **D. Danh sách điều khiển truy cập (ACL).**
  - Lý do: Trên các thiết bị mạng như router hoặc switch, Danh sách điều khiển truy cập (ACL – Access Control List) là tính năng quy định danh sách quyền/luật cho phép hoặc từ chối truy nhập dữ liệu qua thiết bị
- **`Q0249`** (Ch.5 • `unverified`): Để đánh giá điểm mạnh của hệ thống IDS người ta dựa vào các yếu tố sau :
  - Đáp án cũ: ~~D. Tất cả đều đúng~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Các tiêu chí đánh giá IDS trong câu hỏi không xuất hiện trong Slide Chương 5 cũng như Giáo trình Đậu Hoàng (2016).
- **`Q0250`** (Ch.5 • `unverified`): Khi thực hiện triển khai HIDS khó khăn gặp là
  - Đáp án cũ: ~~B. Giới hạn tầm nhìn mạng, phải xử lí với nhiều hệ điều hành khác trên mạng.~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Tài liệu chính thức PTIT không trình bày các khó khăn khi triển khai HIDS (theo kiến thức tổng quát ngoài slide thì đáp án là B).
- **`Q0286`** (Ch.2 • `conflict`): Một trong các vấn đề với xác thực và trao quyền là:
  - Đáp án cũ: ~~C. Cơ chế xác thực không đủ mạnh~~ → Đáp án mới: **A. Sử dụng mật khẩu đơn giản**
  - Ghi chú: Câu hỏi có 2 phương án đều đúng nguyên văn theo Slide Chương 2 trang 35: phương án A ('Sử dụng mật khẩu đơn giản') và phương án C ('Cơ chế xác thực không đủ mạnh').
- **`Q0328`** (Ch.4 • `conflict`): Chế độ nào sau đây của mã hóa khối cho phép các khối bản rõ giống nhau sinh ra các khối bản mã khác nhau?
  - Đáp án cũ: ~~B. CBC~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Câu hỏi có nhiều đáp án đúng: cả CFB (D), OFB (C) — và trên thực tế cả CBC (B) giữa các khối khác vị trí trong cùng thông điệp — đều sinh ra khối bản mã khác nhau từ các khối bản rõ giống nhau.
- **`Q0332`** (Ch.4 • `unverified`): Trong mã hóa khối, việc thực hiện phép XOR giữa bản rõ và khóa mã được sử dụng để:
  - Đáp án cũ: ~~C. Kết hợp bản rõ và khóa một cách phi tuyến tính~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Không có phương án nào chính xác theo tài liệu CSATTT PTIT và lý thuyết mật mã học: phép XOR là phép toán tuyến tính (không phải phi tuyến tính như C), đồng thời khác với hoán vị (A) và thay thế (B).
- **`Q0340`** (Ch.4 • `conflict`): Trong mã hóa dịch vòng, nếu khóa k = -3, bản rõ 'WORLD' được mã hóa thành:
  - Đáp án cũ: ~~D. TLQJA~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Lỗi đề thi/đáp án gốc: kết quả tính toán chính xác bằng Python cho WORLD với k = -3 là TLOIA, không có trong 4 phương án A/B/C/D.
- **`Q0341`** (Ch.4 • `conflict`): Nếu mã hóa dịch vòng với bản rõ 'CRYPTOGRAPHY' và khóa k = 5, bản mã là:
  - Đáp án cũ: ~~D. HWDUWRJUWMWD~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Lỗi đề thi/đáp án gốc: kết quả tính toán chính xác bằng Python cho CRYPTOGRAPHY với k = 5 là HWDUYTLWFUMD, không xuất hiện trong 4 phương án A/B/C/D.
- **`Q0348`** (Ch.1 • `unverified`): An toàn mạng là gì?
  - Đáp án cũ: ~~C. Là các phương tiện bảo vệ dữ liệu khi truyền chúng trên tập các mạng liên kết với nhau.~~ → Đáp án mới: **B. Là các phương tiện bảo vệ mạng khi truyền chúng.**
  - Ghi chú: Câu hỏi lấy từ nguồn dịch giáo trình William Stallings, không có định nghĩa tương ứng trong Slide hay Giáo trình CSATTT PTIT.
- **`Q0350`** (Ch.3 • `unverified`): Hiểm họa vô tình là gì?
  - Đáp án cũ: ~~A. Là khi người dùng khởi động hệ thống ở chế độ đặc quyền, có thể tuỳ ý chỉnh sửa hệ thống. Sau đó không chuyển sang chế độ thông thường, vô tình kẻ xấu lợi dụng.~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Tài liệu CSATTT PTIT không định nghĩa 'hiểm họa vô tình' theo các phương án trên và nhiều phương án cùng mang tính vô tình, không đủ căn cứ để chọn duy nhất một đáp án.
- **`Q0351`** (Ch.3 • `unverified`): Hiểm họa cố ý là gì?
  - Đáp án cũ: ~~D. Cố tình truy nhập hệ thống trái phép.~~ → Đáp án mới: **Chưa xác định (-1)**
  - Ghi chú: Tài liệu CSATTT PTIT không có định nghĩa khớp riêng một phương án; cả 4 lựa chọn đều là hành vi cố ý nên không đủ căn cứ để chọn duy nhất một đáp án.
- **`Q0363`** (Ch.5 • `unverified`): Vai trò của Triggers trong kiến trúc của 1 hệ bảo mật cơ sở dữ liệu là:
  - Đáp án cũ: ~~D. Được sử dụng để cung cấp các dịch vụ mã hóa/giải mã dữ liệu gửi đến từ các~~ → Đáp án mới: **A. Được sử dụng để lấy dữ liệu đến từ các câu lệnh INSERT, UPDATE (để mã hóa).**
  - Ghi chú: Nội dung về vai trò của Triggers trong kiến trúc mã hóa CSDL (DBPEM) nằm ngoài Slide và Giáo trình CSATTT PTIT.
- **`Q0379`** (Ch.4 • `conflict`): Mật mã là gì?
  - Đáp án cũ: ~~A. Một phương pháp bất kỳ của người quản trị hay người dùng thực hiện với mục đích làm mã hóa văn bản.~~ → Đáp án mới: **D. Bao gồm 2 quá trình mã hóa và giải mã.**
  - Ghi chú: Phương án B và C gần như trùng lặp và chỉ định nghĩa khâu mã hóa (encryption); phương án D phản ánh đầy đủ 2 khâu của hệ mã hóa theo Slide Chương 4 trang 5.
- **`Q0380`** (Ch.4 • `verified`): Mục tiêu của mật mã là gì
  - Đáp án cũ: ~~A. Bảo mật, tính toàn vẹn, tính xác thực, an toàn, kiểm soát truy cập~~ → Đáp án mới: **C. Bảo mật, tính toàn vẹn, tính xác thực**
  - Lý do: Theo Slide Chương 4, mã hóa thông tin đảm bảo các thuộc tính cơ bản gồm: tính bảo mật/bí mật (confidentiality), tính toàn vẹn (integrity), tính xác thực (authentication) và không thể chối bỏ (non-repu
- **`Q0383`** (Ch.4 • `conflict`): Số khóa được sử dụng khi mã hóa là?
  - Đáp án cũ: ~~C. Một khóa duy nhất – khóa riêng hoặc một khóa công khai~~ → Đáp án mới: **A. Một khóa duy nhất – khóa riêng hoặc hai khóa công khai**
  - Ghi chú: Lỗi diễn đạt trong đề gốc: phương án A ghi 'hai khóa công khai' (dịch nhầm từ 'two-key / public-key'), thực chất hệ mã công khai dùng 1 cặp gồm 1 khóa công khai và 1 khóa riêng.
- **`Q0435`** (Ch.4 • `verified`): Cho bản mã y=126, khoá riêng là p=7, q=23, e=5. Khi giải mã bản mã y với khoá trên theo hệ RSA ta thu được bản rõ nào sau đây?
  - Đáp án cũ: ~~B. 22~~ → Đáp án mới: **A. 42**
  - Lý do: Với p = 7, q = 23 => n = 161, Φ(n) = 6 × 22 = 132. Tìm khóa giải mã d = e^-1 mod 132 = 5^-1 mod 132 = 53 (vì 5 × 53 = 265 ≡ 1 mod 132). Bản rõ x = y^d mod n = 126^53 mod 161 = 42.
- **`Q0436`** (Ch.4 • `verified`): Cho bản mã y=83, khoá riêng là p=7, q=23, e=35. Khi giải mã bản mã y với khoá trên theo hệ RSA ta thu được bản rõ nào sau đây?
  - Đáp án cũ: ~~C. 30~~ → Đáp án mới: **A. 20**
  - Lý do: Với p = 7, q = 23 => n = 161, Φ(n) = 6 × 22 = 132. Tìm d = 35^-1 mod 132 = 83 (vì 35 × 83 = 2905 = 22 × 132 + 1). Bản rõ x = y^d mod n = 83^83 mod 161 = 20.
- **`Q0437`** (Ch.4 • `verified`): Cho bản mã y=66, khoá riêng là p=5, q=19, e=11. Khi giải mã bản mã y với khoá trên theo hệ RSA ta thu được bản rõ nào sau đây?
  - Đáp án cũ: ~~B. 15~~ → Đáp án mới: **A. 16**
  - Lý do: Với p = 5, q = 19 => n = 95, Φ(n) = 4 × 18 = 72. Tìm d = 11^-1 mod 72 = 59 (vì 11 × 59 = 649 = 9 × 72 + 1). Bản rõ x = y^d mod n = 66^59 mod 95 = 16.
- **`Q0468`** (Ch.4 • `unverified`): Kerboros là một sơ đồ xác thực được sử dụng phổ biến trên Internet, nó xác thực theo cách nào?
  - Đáp án cũ: ~~B. User-to-Server.~~ → Đáp án mới: **C. Client-to-Server.**
  - Ghi chú: Không có chi tiết trực tiếp trong 6 slide chính thức và giáo trình Đậu Hoàng (2016); đáp án xác định theo chuẩn mật mã/giao thức quốc tế.
- **`Q0469`** (Ch.4 • `unverified`): Kerberos xác minh tính hợp lệ của người sử dụng trong hệ thống như thế nào?
  - Đáp án cũ: ~~D. Người sử dụng cung cấp được khóa phiên TGS và phiếu cấp vé (TGT).~~ → Đáp án mới: **B. Người sử dụng cung cấp khóa bí mật được cấp riêng khi đăng ký vào Kerberos.**
  - Ghi chú: Không có chi tiết trực tiếp trong 6 slide chính thức và giáo trình Đậu Hoàng (2016); đáp án xác định theo chuẩn mật mã/giao thức quốc tế.
- **`Q0486`** (Ch.4 • `unverified`): Vai trò của Triggers trong kiến trúc của 1 hệ bảo mật csdl là?
  - Đáp án cũ: ~~D. Được sử dụng để cung cấp các dịch vụ mã hoá/giải mã dữ liệu gửi đến từ các~~ → Đáp án mới: **B. Được sử dụng để lấy dữ liệu đến từ các câu lệnh Insert, Update (để mã hoá)**
  - Ghi chú: Không có chi tiết trực tiếp trong 6 slide chính thức và giáo trình Đậu Hoàng (2016); đáp án xác định theo chuẩn mật mã/giao thức quốc tế.
- **`Q0505`** (Ch.1 • `verified`): An toàn thông tin là gì?
  - Đáp án cũ: ~~A. Bảo vệ dữ liệu khỏi truy nhập, sử dụng trái phép~~ → Đáp án mới: **D. Tất cả các phương án trên**
  - Lý do: An toàn thông tin không chỉ là bảo vệ dữ liệu khỏi truy nhập, sử dụng trái phép mà còn bao gồm bảo vệ an ninh mạng máy tính và bảo mật hệ thống/thiết bị phần cứng trong các thành phần của ATTT.
- **`Q0508`** (Ch.1 • `verified`): VPN được sử dụng để đảm bảo yếu tố nào?
  - Đáp án cũ: ~~D. Tất cả các phương án trên~~ → Đáp án mới: **A. Tính bí mật**
  - Lý do: Theo Slide Chương 1, tính bí mật (Confidentiality) của thông tin truyền trên mạng có thể được đảm bảo bằng kênh mã hóa mạng riêng ảo (VPN).
- **`Q0512`** (Ch.1 • `verified`): An toàn máy tính và dữ liệu bao gồm yếu tố nào?
  - Đáp án cũ: ~~D. Chính sách bảo mật~~ → Đáp án mới: **A. Điều khiển truy nhập**
  - Lý do: Theo phân chia các thành phần ATTT, An toàn máy tính và dữ liệu bao gồm: đảm bảo an toàn HĐH/ứng dụng, điều khiển truy nhập, mã hóa dữ liệu, phòng chống mã độc và sao lưu dự phòng (quản lý rủi ro thuộ
- **`Q0538`** (Ch.2 • `verified`): Biện pháp hạn chế điều kiện đua tranh là:
  - Đáp án cũ: ~~A. Kiểm tra kỹ thuật đồng bộ dữ liệu~~ → Đáp án mới: **D. Tất cả các đáp án trên**
  - Lý do: Để hạn chế lỗ hổng race condition (như ví dụ tiến trình đọc/ghi file tạm dùng chung trong Slide Ch2 p.39), cần kết hợp đồng bộ hóa truy cập dữ liệu, loại bỏ/bảo vệ file tạm nguy hiểm và tăng cường bảo
- **`Q0568`** (Ch.4 • `verified`): Thông tin chưa được mã hóa được gọi là gì?
  - Đáp án cũ: ~~C. Encrypted text~~ → Đáp án mới: **A. Plaintext**
  - Lý do: Thông tin chưa được mã hóa (ở dạng có thể hiểu được) được gọi là bản rõ (plaintext hoặc cleartext); thông tin đã mã hóa được gọi là bản mã (ciphertext).

## 3. Danh sách các câu có mâu thuẫn / lỗi đề cần rà soát (38 câu)

- **`Q0011`** (Ch.2): Một trong các biện pháp cụ thể cho quản lý, khắc phục các lỗ hổng bảo mật và tăng cường khả năng đề kháng cho hệ thống là:
  - Ghi chú: Cả phương án A (index 0) và phương án B (index 1) đều tương ứng với hai biện pháp cụ thể trên cùng Slide Chương 2 trang 41; chọn index 1 vì khớp cụm từ 'Định kỳ cập nhật các bản vá...' nguyên văn nhất.
- **`Q0018`** (Ch.3): Trên thực tế, có thể giảm khả năng bị tấn công nếu có thể...
  - Ghi chú: Lỗi trích xuất từ nguồn PDF: ba phương án B, C, D bị gộp chung vào một phương án (index 1); đáp án đúng theo Slide Chương 3 trang 4 là 'Giảm thiểu các lỗ hổng bảo mật'.
- **`Q0040`** (Ch.1): Các lớp phòng vệ điển hình để đàm bảo ATTT và an toàn HTTT: Lớp an ninh cơ quan/tổ chức (Plant Security), Lớp an ninh mạng (Network Security), Lớp an ninh hệ thống (System Integrity).
  - Ghi chú: Lỗi trích xuất từ nguồn PDF: phương án đúng (phương án A gốc) bị gộp vào câu hỏi, khiến cả 3 phương án còn lại đều không chính xác so với Slide Chương 1 trang 55.
- **`Q0050`** (Ch.2): Đâu là biện pháp được sử dụng để phòng chống lỗi không kiểm tra đầu vào:
  - Ghi chú: Cả phương án A (index 0) và phương án B (index 1) đều là biện pháp phòng chống lỗi không kiểm tra đầu vào trên Slide Chương 2 trang 31; chọn index 0 vì khớp nguyên văn đầy đủ nhất.
- **`Q0052`** (Ch.2): Trong tấn công khai thác lỗi tràn bộ đệm, tin tặc thường sử dụng shellcode. Shellcode đó là dạng:
  - Ghi chú: Lỗi trích xuất từ nguồn PDF: hai phương án C ('Mã máy') và D ('Mã Hợp ngữ') bị gộp vào chung index 2; đáp án chính xác là 'Mã máy'.
- **`Q0068`** (Ch.2): Các loại điểm yếu của hệ thống là
  - Ghi chú: Lỗi trích xuất từ nguồn PDF: hai phương án A và B bị gộp vào index 0, còn phương án đúng ở index 2 bị cắt mất chữ ('Tất cả các đáp' thay vì 'Tất cả các đáp án').
- **`Q0085`** (Ch.3): Một trong các phương thức lây lan thường gặp của sâu mạng là:
  - Ghi chú: Lỗi trích xuất từ nguồn PDF: phương án C ('Lây lan thông qua khả năng thực thi từ xa' - đáp án đúng) và phương án D ('Lây lan thông qua Microsoft Office') bị gộp vào chung index 2.
- **`Q0091`** (Ch.3): Các file tài liệu của bộ phần mềm Open Office
  - Ghi chú: Lỗi trích xuất từ nguồn PDF: phần câu hỏi bị mất hoàn toàn và phương án A bị đẩy lên làm câu hỏi; dựa trên ngữ cảnh và Slide Chương 3 trang 104 (Macro virus), đáp án tương ứng là index 2 (Microsoft Office).
- **`Q0103`** (Ch.3): Tấn công kiểu Social Engineering có thể cho phép tin tặc:
  - Ghi chú: Lỗi trích xuất từ nguồn PDF: phương án C ('Đánh cắp thông tin nhạy cảm trong cơ sở dữ liệu máy chủ') và phương án D ('Đánh cắp thông tin nhạy cảm của người dùng' - đáp án đúng) bị gộp vào chung index 2.
- **`Q0116`** (Ch.3): Đâu là một nguyên nhân dẫn dến bị tấn công bằng mã độc
  - Ghi chú: Phương án B bị gộp nhầm hai phương án gốc do lỗi trích xuất PDF ('Để mật khẩu ở dạng bản rõ' là phương án nhiễu + 'Dữ liệu đầu vào từ người dùng...' là đáp án đúng).
- **`Q0132`** (Ch.4): Trong các cặp khoá sau đây của hệ mật RSA với p=5 ; q=7 , cặp khóa nào có khả năng đúng nhất :
  - Ghi chú: Đề bài gốc bị lỗi số liệu: với p=5, q=7 => Phi(n)=24, không cặp khóa nào thỏa (e*d) mod 24 = 1 (với e=7 cần d=7 hoặc 31, không phải 23). Chọn C vì là cặp duy nhất thỏa mãn gcd(e, Phi(n)) = 1.
- **`Q0175`** (Ch.4): Ưu điểm của kỹ thuật mã hóa khóa công khai so với mã hóa khóa bí mật là:
  - Ghi chú: Phương án B bị gộp lỗi trích xuất PDF từ hai phương án gốc: 'Trao đổi khóa dễ dàng hơn' (đúng) và 'Chi phí tính toán thấp hơn' (sai). Phương án C ('Quản lý dễ dàng hơn') là phương án duy nhất không chứa nhận định sai.
- **`Q0178`** (Ch.4): Các phát biểu sau đây phát biểu nào đúng
  - Ghi chú: Câu hỏi trích từ ngân hàng ngoài giáo trình PTIT; nhận định B sai về toán học (thời gian vét cạn tăng theo hàm mũ theo kích thước khóa), còn nhận định A không đúng với AES (dùng SPN) và mã hóa dòng.
- **`Q0203`** (Ch.2): Đâu là một công cụ có khả năng rà quét các lỗ hổng chèn mã SQL cho các trang web?
  - Ghi chú: Lỗi trích xuất PDF làm tên đáp án đúng 'Acunetix Web Vulnerability Scanner' bị tách đôi: chữ 'Acunetix' bị ghép sang cuối phương án C ('Nessus vulnerability scanner Acunetix'), phần còn lại ở phương án D ('Web Vulnerability Scanner').
- **`Q0206`** (Ch.5): Sự khác biệt chính giữa hệ thống ngăn chặn xâm nhập (IPS) và hệ thống phát hiện xâm nhập (IDS) là:
  - Ghi chú: Phương án B bị gộp nhầm đáp án đúng ('IPS có khả năng chủ động ngăn chặn xâm nhập') với một phương án nhiễu ('IDS phát hiện xâm nhập hiệu quả hơn') do lỗi trích xuất PDF.
- **`Q0252`** (Ch.5): Hệ thống nào được cài đặt trên Host để cung cấp một tính năng IDS ?
  - Ghi chú: Lỗi trích xuất PDF gốc làm gộp 2 phương án 'N-IDS (Network-based IDS)' và 'H-IDS (Host-based IDS)' vào chung phương án B (chỉ còn 3 phương án). Đáp án đúng là H-IDS (Host-based IDS).
- **`Q0286`** (Ch.2): Một trong các vấn đề với xác thực và trao quyền là:
  - Ghi chú: Câu hỏi có 2 phương án đều đúng nguyên văn theo Slide Chương 2 trang 35: phương án A ('Sử dụng mật khẩu đơn giản') và phương án C ('Cơ chế xác thực không đủ mạnh').
- **`Q0328`** (Ch.4): Chế độ nào sau đây của mã hóa khối cho phép các khối bản rõ giống nhau sinh ra các khối bản mã khác nhau?
  - Ghi chú: Câu hỏi có nhiều đáp án đúng: cả CFB (D), OFB (C) — và trên thực tế cả CBC (B) giữa các khối khác vị trí trong cùng thông điệp — đều sinh ra khối bản mã khác nhau từ các khối bản rõ giống nhau.
- **`Q0329`** (Ch.4): Khóa sử dụng trong giải thuật DES có kích thước bao nhiêu bit?
  - Ghi chú: Cả A (64 bit - tổng độ dài khóa gồm 8 bit chẵn lẻ) và C (56 bit hiệu dụng) đều được nêu trong Slide Chương 4 trang 42 và Giáo trình Đậu Hoàng trang 80; chọn C vì ghi rõ '(hiệu dụng)'.
- **`Q0340`** (Ch.4): Trong mã hóa dịch vòng, nếu khóa k = -3, bản rõ 'WORLD' được mã hóa thành:
  - Ghi chú: Lỗi đề thi/đáp án gốc: kết quả tính toán chính xác bằng Python cho WORLD với k = -3 là TLOIA, không có trong 4 phương án A/B/C/D.
- **`Q0341`** (Ch.4): Nếu mã hóa dịch vòng với bản rõ 'CRYPTOGRAPHY' và khóa k = 5, bản mã là:
  - Ghi chú: Lỗi đề thi/đáp án gốc: kết quả tính toán chính xác bằng Python cho CRYPTOGRAPHY với k = 5 là HWDUYTLWFUMD, không xuất hiện trong 4 phương án A/B/C/D.
- **`Q0343`** (Ch.4): Trong thuật toán DES, khóa sử dụng có độ dài:
  - Ghi chú: Slide Chương 4 trang 42 nêu 'Khóa 64 bít, trong đó thực sử dụng 56 bít'. Câu hỏi dùng cụm 'khóa sử dụng' nên A (56-bit) là đáp án phù hợp nhất, nhưng B (64-bit tổng chiều dài khóa) cũng dễ gây tranh cãi.
- **`Q0346`** (Ch.4): Hàm băm nào không được khuyến nghị sử dụng vì yếu điểm bảo mật?
  - Ghi chú: Slide Chương 2 trang 36 chỉ đích danh MD5 (A) là hàm băm yếu/có lỗ hổng; tuy nhiên Slide Chương 4 trang 100 cũng đề cập SHA-2 ra đời để khắc phục lỗi của SHA-1 (B), nên thực tế cả A và B đều không còn được khuyến nghị.
- **`Q0354`** (Ch.3): Tấn công bị động là?
  - Ghi chú: Lỗi đề gốc: Phương án A và phương án C hoàn toàn trùng lặp nội dung; cả hai đều mô tả đúng tấn công bị động/thụ động.
- **`Q0372`** (Ch.4): Mã hóa cổ điển là gì?
  - Ghi chú: Lỗi đề gốc: Phương án B và D trùng lặp nguyên văn; ngoài ra Slide/Giáo trình CSATTT PTIT không có định nghĩa nguyên văn cho 'mã hóa cổ điển'.
- **`Q0375`** (Ch.4): Mã đối xứng là gì?
  - Ghi chú: Lỗi đề gốc: Phương án A và C hoàn toàn trùng lặp nguyên văn và đều là định nghĩa đúng của mã hóa đối xứng.
- **`Q0377`** (Ch.4): Đặc trưng của mã đối xứng?
  - Ghi chú: Lỗi đề gốc: Phương án B và D trùng lặp nguyên văn; đồng thời nội dung trích từ giáo trình ngoài (Stallings), không có nguyên văn trong Slide/Giáo trình CSATTT PTIT.
- **`Q0379`** (Ch.4): Mật mã là gì?
  - Ghi chú: Phương án B và C gần như trùng lặp và chỉ định nghĩa khâu mã hóa (encryption); phương án D phản ánh đầy đủ 2 khâu của hệ mã hóa theo Slide Chương 4 trang 5.
- **`Q0383`** (Ch.4): Số khóa được sử dụng khi mã hóa là?
  - Ghi chú: Lỗi diễn đạt trong đề gốc: phương án A ghi 'hai khóa công khai' (dịch nhầm từ 'two-key / public-key'), thực chất hệ mã công khai dùng 1 cặp gồm 1 khóa công khai và 1 khóa riêng.
- **`Q0389`** (Ch.4): Kiểu thao tác mã hóa được sử dụng trên bản rõ?
  - Ghi chú: Cả A ('Phép thế, hoán vị, tích') và D ('Phép thế, hoán vị') đều có cơ sở tùy theo giáo trình có tách riêng mã tích hay không (ví dụ Stallings liệt kê 2 thao tác cơ bản là thế và hoán vị, còn một số bài giảng liệt kê cả tích); nội dung này không có trong Slide CSATTT PTIT.
- **`Q0397`** (Ch.4): Mã thay thế cổ điển có mấy loại?
  - Ghi chú: Lỗi diễn đạt ở đề gốc: câu hỏi viết 'Mã thay thế cổ điển' nhưng thực chất ám chỉ 'Mã hóa cổ điển' (gồm 2 loại: thay thế và hoán vị); đồng thời nội dung phân loại này không có trong Slide CSATTT PTIT.
- **`Q0398`** (Ch.4): Các loại mã thay thế cổ điển là?
  - Ghi chú: Lỗi đề gốc: câu hỏi viết 'Các loại mã thay thế cổ điển' nhưng các phương án hướng tới 'mã hóa cổ điển' (A: Mã thay thế và mã hoán vị). Nếu hiểu sát nghĩa câu hỏi thì không hợp lý vì mã hoán vị không thuộc mã thay thế.
- **`Q0421`** (Ch.4): Trong thuật toán SHA-512 Quá trình xử lý khối tin có mấy vòng? Mỗi vòng sử dụng những gì?
  - Ghi chú: Không có trong slide/giáo trình 2016; ngoài ra cả phương án C (thiếu bộ đệm 8 từ, ghi Mi thay vì Wt) và D (thiếu từ thông điệp Wt) đều chưa đầy đủ so với chuẩn FIPS 180-4.
- **`Q0431`** (Ch.4): Cho bản rõ x=50 khoá công khai n=190, e=12 khi mã hoá bản rõ x với khoá trên theo hệ RSA ta sẽ thu được bản mã nào sau đây?
  - Ghi chú: Câu hỏi gốc bị lỗi thiếu nội dung ở hai phương án C và D (đều là chuỗi rỗng " "), nhưng kết quả tính 50^12 mod 190 = 20 khớp duy nhất với phương án A.
- **`Q0441`** (Ch.4): Những hệ thống với khoá mở nào sau đây được sử dụng để mã hoá thông tin?
  - Ghi chú: Câu hỏi trắc nghiệm chọn 1 đáp án nhưng cả RSA (A) và ElGamal (C) đều là giải thuật mã hóa khóa bất đối xứng dùng để mã hóa thông tin theo Slide Chương 4 trang 69.
- **`Q0478`** (Ch.4): Trong thuật toán SHA 512 Quá trình xử lý khối tin có mấy vòng? Mỗi vòng sử dụng những gì?
  - Ghi chú: Không có trong slide/giáo trình 2016; ngoài ra cả phương án C (thiếu bộ đệm 8 từ, ghi Mi thay vì Wt) và D (thiếu từ thông điệp Wt) đều chưa đầy đủ so với chuẩn FIPS 180-4.
- **`Q0532`** (Ch.2): Công cụ quét lỗ hổng bảo mật web bao gồm:
  - Ghi chú: Slide Chương 2 trang 43 và Giáo trình trang 41 phân loại Acunetix và IBM AppScan vào nhóm công cụ rà quét lỗ hổng ứng dụng web, còn Nessus vào nhóm công cụ rà quét lỗ hổng bảo mật hệ thống. Do câu hỏi tách riêng B và C kèm phương án D (Tất cả các đáp án trên), phương án D chỉ đúng khi tính cả khả năng mở rộng quét web của Nessus.
- **`Q0576`** (Ch.4): DES là dạng mã hóa nào?
  - Ghi chú: Câu hỏi có 2 đáp án đồng nghĩa đều đúng theo Slide Chương 4 trang 38-39: cả 'Khóa bí mật' (B) và 'Khóa đối xứng' (D) đều là tên gọi của cùng một nhóm giải thuật mã hóa mà DES thuộc về. Chọn D theo tên tiêu đề mục chính (4.3.1 Các giải thuật mã hóa khóa đối xứng).

## 4. Danh sách các câu chưa đủ căn cứ trong slide & giáo trình (88 câu)

`Q0020`, `Q0180`, `Q0208`, `Q0238`, `Q0241`, `Q0245`, `Q0249`, `Q0250`, `Q0332`, `Q0342`, `Q0347`, `Q0348`, `Q0349`, `Q0350`, `Q0351`, `Q0357`, `Q0360`, `Q0361`, `Q0362`, `Q0363`, `Q0364`, `Q0365`, `Q0366`, `Q0367`, `Q0373`, `Q0376`, `Q0378`, `Q0381`, `Q0388`, `Q0391`, `Q0392`, `Q0393`, `Q0394`, `Q0395`, `Q0396`, `Q0403`, `Q0404`, `Q0405`, `Q0408`, `Q0413`, `Q0418`, `Q0422`, `Q0423`, `Q0424`, `Q0427`, `Q0438`, `Q0439`, `Q0444`, `Q0445`, `Q0446`, `Q0447`, `Q0448`, `Q0449`, `Q0450`, `Q0451`, `Q0452`, `Q0453`, `Q0454`, `Q0455`, `Q0456`, `Q0457`, `Q0458`, `Q0459`, `Q0460`, `Q0461`, `Q0462`, `Q0463`, `Q0464`, `Q0465`, `Q0466`, `Q0467`, `Q0468`, `Q0469`, `Q0470`, `Q0471`, `Q0472`, `Q0473`, `Q0474`, `Q0475`, `Q0479`, `Q0485`, `Q0486`, `Q0488`, `Q0493`, `Q0495`, `Q0498`, `Q0500`, `Q0501`
