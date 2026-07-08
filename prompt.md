# MEGASTORE ALGORITHM - AI PROMPT LOG
**Học viên thực hiện:** [Tên của chú]  
**Mục đích:** Nhật ký tương tác để giải quyết bài toán hiệu năng Big O cho ngày hội Black Friday.

### 📌 Prompt 1: Nhận diện và phân tích "Nút thắt cổ chai" (Bottleneck)
> **User:** "Hệ thống của mình có một mảng lồng nhau 2 chiều chứa thông tin sản phẩm. Code cũ đang dùng 2 vòng lặp for lồng nhau để tìm kiếm tuyến tính, sau đó dùng thuật toán Bubble Sort để xếp lại giá sản phẩm. Khi dữ liệu lên đến hàng trăm ngàn, hệ thống bị treo 15 giây. Hãy phân tích độ phức tạp Big O của cách làm cũ và giải thích tại sao nó lại chậm như vậy."

* **AI Response:** Phân tích cấu trúc lồng nhau tạo ra độ phức tạp $O(n \times m)$ cho việc tìm kiếm, kết hợp Bubble Sort $O(n^2)$ tạo ra tổng số phép toán lũy thừa cực kỳ lớn. AI khuyên nên chuyển cấu trúc mảng đa chiều về mảng phẳng 1 chiều để áp dụng các thuật toán chia để trị.

### 📌 Prompt 2: Triển khai thuật toán sắp xếp đệ quy Quick Sort
> **User:** "Mình quyết định đập bỏ Bubble Sort để chuyển sang dùng thuật toán Quick Sort nhằm đạt hiệu suất $O(n \log n)$. Hãy viết cho mình hàm `quickSortByPrice(arr)` bằng JavaScript dựa trên thuộc tính `price` của một đối tượng. Hãy lưu ý điều kiện dừng đệ quy để tránh lỗi tràn bộ nhớ (Stack Overflow)."

* **AI Response:** Cung cấp thuật toán Quick Sort sử dụng phần tử chốt (Pivot) ở giữa mảng để tối ưu hóa trường hợp mảng gần như đã sắp xếp, viết kèm theo điều kiện chặn `arr.length <= 1` để bảo vệ bộ nhớ.

### 📌 Prompt 3: Triển khai Tìm kiếm nhị phân (Binary Search)
> **User:** "Sau khi mảng sản phẩm đã được sắp xếp tăng dần theo giá bằng Quick Sort, mình muốn viết một hàm `binarySearchByPrice(sortedArr, targetPrice)` để tìm kiếm nhanh một sản phẩm có giá chính xác theo yêu cầu người dùng. Hãy viết code chạy bằng vòng lặp while với hai con trỏ trái, phải."

* **AI Response:** Cung cấp thuật toán Binary Search chuẩn mực. Giải thích cơ chế liên tục dịch biên `left = mid + 1` hoặc `right = mid - 1` để loại bỏ 50% lượng dữ liệu thừa sau mỗi chu kỳ lặp, đưa tốc độ tìm kiếm về mức lý tưởng $O(\log n)$.