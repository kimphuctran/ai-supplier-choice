# HCLM phân tán và giá trị thông tin

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Khi nào nên mua cả hai nguồn dữ liệu dù mua riêng từng nguồn đều không đáng?

Đội điều phối có thể mua dữ liệu đơn hàng và báo cáo giao thông. Phần lớn chậm trễ do nhu cầu tăng vọt hoặc tắc đường. Chọn giá và ngân sách công sức để xem đội thu được gì trong tình huống bất lợi hơn.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/ai-supplier-choice/raw/refs/heads/master/experiments/distributed-hclm/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Information-source complementarity and costly verification under model ambiguity*  
Kim Phuc Tran · **Đang phản biện**

[![Lợi ích ròng đảm bảo cao nhất theo giá](preview.webp)](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/?lang=vi)

### Bối cảnh nghiên cứu

Nghiên cứu kế thừa các kết quả về giám sát quá trình và sai số đo từ **2014**. Việc mua hai nguồn thông tin cùng lúc có giá trị gì khi nhóm chưa xác định được nguyên nhân chậm trễ?

Thí nghiệm dựa trên bản thảo trước *Distributed Human-Centered Learning Mechanics identifies when information sources are jointly valuable*. Trọng tâm là cách nhóm chọn nguồn thông tin trước khi trả thêm chi phí xác minh.

## Thí nghiệm đầu tiên

Chọn “Chỉ khi kết hợp” và tăng giá đến khi đội ngừng mua. Đặt lợi ích dữ liệu giao thông bằng 3. Còn mức giá nào khiến việc kết hợp có lãi trong khi mua riêng từng nguồn không có lãi không?

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Dữ liệu đơn hàng | Báo cáo giao thông | Lợi ích ròng | Diễn giải |
|---|---:|---:|---:|---|
| Chỉ khi kết hợp | 2.65 | 1.69 | 4.94 | Chỉ kết hợp hai nguồn mới đảm bảo lợi ích dương. |
| Giá thấp | 4.00 | 2.00 | 18.00 | Mỗi nguồn riêng đều có lãi và kết hợp còn có lãi hơn. |
| Quá đắt | 0.00 | 0.00 | 0.00 | Đội nên bỏ qua cả hai nguồn. |

Nguồn riêng tốt nhất đem lại 0.00 tín chỉ ròng. Với giá 3, không nguồn riêng nào có lãi. Kết hợp hai nguồn nâng giá hòa vốn lên khoảng 7.28 tín chỉ mỗi đơn vị.

## Câu hỏi nghiên cứu và giả định

Cơ chế học tập phân tán lấy con người làm trung tâm (HCLM) nghiên cứu cách sự bất định về giá trị thông tin có thể khiến việc mua nhiều nguồn cùng lúc có lợi dù từng nguồn riêng lẻ không bù được chi phí.

```text
V = min(ax + 3y, 3x + by) − p(x + y) − (x² + y²)/2    ·    x, y ≥ 0 and x + y ≤ B
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Dữ liệu đơn khi cầu tăng vọt | 3–15 credits | 10 credits |
| Giao thông khi tắc đường | 3–15 credits | 14 credits |
| Giá mỗi đơn vị công sức | 0–15 credits | 5 credits |
| Ngân sách công sức chung | 0–18 units | 8 units |

x và y là công sức dành cho dữ liệu đơn hàng và giao thông. Lợi ích mỗi đơn vị tương ứng là (a, 3) khi cầu tăng vọt và (3, b) khi tắc đường. Mỗi nguồn có giá p mỗi đơn vị cộng chi phí xử lý bằng nửa bình phương công sức. Đội có thể không dùng hết ngân sách B.

Ở mỗi mức giá, đội tối đa hóa lợi ích ròng thấp hơn trong hai kịch bản. Mỗi nguồn riêng bảo đảm 3 tín chỉ mỗi đơn vị trước chi phí. Kết hợp hai nguồn có thể nâng mức sàn này. Bài tập giả định công sức chia nhỏ được, lợi ích giả định và chỉ hai nguyên nhân gây chậm trễ.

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

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
