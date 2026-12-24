# Chi phí duy trì nhà cung cấp AI thứ hai

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Ai trả chi phí khi nhà cung cấp thứ hai giúp cải thiện điều khoản gia hạn?

Sáu phòng thí nghiệm dùng chung một nhà cung cấp AI. Một chương trình công chi tiền để duy trì nhà cung cấp cạnh tranh và hỗ trợ các phòng chuẩn bị chuyển đổi. Một lời chào giá đáng tin cậy có thể làm giảm giá gia hạn dù không ai chuyển.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/ai-supplier-choice/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/ai-supplier-choice/raw/refs/heads/master/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Economic agency after automation: Public ownership and the cost of keeping an alternative AI supplier*  
Kim Phuc Tran · **Đang phản biện**

[![Chi phí duy trì nhà cung cấp cạnh tranh](preview.webp)](https://kimphuctran.github.io/ai-supplier-choice/?lang=vi)

### Bối cảnh nghiên cứu

Dự án mua sắm có trách nhiệm trong ngành may mặc bắt đầu năm **2020**. Trên thị trường dịch vụ AI, một phương án thay thế đáng tin cậy có giá trị gì nếu khách hàng vẫn chọn nhà cung cấp cũ?

## Thí nghiệm đầu tiên

So sánh hai kịch bản đầu. Vì sao các phòng được giảm giá như nhau nhưng chỉ một kịch bản đủ ngân sách? Tìm mức hỗ trợ cao nhất trong từng trường hợp.

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Chi trực tiếp | Hụt thu | Chi phí ngân sách | Diễn giải |
|---|---:|---:|---:|---|
| Nhà nước là cổ đông | 120.00 nghìn € | 33.60 nghìn € | 153.60 nghìn € | Khoản hụt thu khiến chương trình vượt ngân sách |
| Chỉ thu thuế | 120.00 nghìn € | 8.40 nghìn € | 128.40 nghìn € | Ngân sách đủ cho cả hai khoản |
| Chi phí chuyển đổi cao | 228.00 nghìn € | 27.36 nghìn € | 255.36 nghìn € | Riêng chi trực tiếp đã vượt ngân sách |

Không phòng nào chuyển, tổng giá gia hạn giảm 42.00 nghìn €. Ngân sách thiếu 8.60 nghìn €. Mức hỗ trợ cao nhất có thể chọn là 55%.

## Câu hỏi nghiên cứu và giả định

Quyền tự chủ kinh tế sau tự động hóa. Bài tập xem xét tác động của chi phí chuyển đổi lên đàm phán và cách phần vốn nhà nước gắn mức giảm giá của nhà cung cấp với ngân sách duy trì phương án thay thế.

```text
uᵢ(g) = max(20, vᵢ − c(1 − g))   •   Cost = 12 + 6cg + (0.2 + 0.8s) × ½ Σᵢ [uᵢ(g) − uᵢ(0)]
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Chi phí chuyển đổi mỗi phòng | 5–50 €k | 30 €k |
| Tỷ lệ được hỗ trợ | 0–100 % | 60 % |
| Tỷ lệ vốn nhà nước | 0–100 % | 75 % |
| Ngân sách nhà nước | 0–400 €k | 145 €k |

Các giá trị tính bằng nghìn euro cho một lần gia hạn. Mỗi phòng có thể tự đảm bảo mức 20. Giá trị các đề nghị cạnh tranh v là 32, 44, 55, 68, 76 và 88 trước chi phí chuyển đổi c. Mỗi hợp đồng hiện tại tạo ra 100. Phòng thí nghiệm và nhà cung cấp hiện tại chia đôi phần thặng dư so với phương án thay thế tốt nhất nên cả sáu phòng đều ở lại.

Khi gia hạn đã có sẵn nhà cung cấp cạnh tranh. Chi phí duy trì là 12 cộng trợ cấp chuẩn bị bằng tỷ lệ g của c cho cả sáu phòng. Khoản hụt thu tính so với trường hợp không trợ cấp. Nhà nước thu thuế 20% lợi nhuận và nhận phần s của số còn lại theo tỷ lệ sở hữu. Phép tính minh họa giữ nguyên các đề nghị và đo chi phí ngân sách. Muốn đánh giá phúc lợi xã hội cần thêm dữ liệu.

Các số liệu đến từ những kịch bản mô phỏng nhằm minh họa câu hỏi nghiên cứu. Chúng không phải là ước lượng thực nghiệm và chưa chứng minh hiệu quả trong thực tế.

## Chạy và kiểm tra

Lưu `index.html` và mở bằng trình duyệt. Mọi phép tính và thao tác xuất kết quả đều chạy trên máy. Sau khi tải tệp, bạn không cần cài đặt, tạo tài khoản, kết nối Internet hay tải dữ liệu lên máy chủ.

Dùng Node.js từ phiên bản 18 để kiểm tra mô hình, ba kịch bản có sẵn và 81 tổ hợp tham số.

```bash
node model.test.js
node scenarios.test.js
```

Trang ngoại tuyến dùng cùng phép tính với `model.js`. Sau khi sửa mô hình, chạy `node sync.js` để cập nhật bản nhúng. Bảng và ảnh giao diện trong README thể hiện cấu hình ban đầu.

[Khám phá bộ phần mềm nghiên cứu](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Các thí nghiệm liên quan trong kho này

- [HCLM phân tán và giá trị thông tin](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/?lang=vi) · Khi nào nên mua cả hai nguồn dữ liệu dù mua riêng từng nguồn đều không đáng? [Mã nguồn và giả định](https://github.com/kimphuctran/ai-supplier-choice/tree/master/experiments/distributed-hclm)  
  Bản thảo liên quan · [*Information-source complementarity and costly verification under model ambiguity*](https://github.com/kimphuctran/ai-supplier-choice/tree/master/experiments/distributed-hclm#related-manuscript)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
