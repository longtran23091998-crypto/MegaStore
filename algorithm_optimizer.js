/**
 * HỆ THỐNG TÌM KIẾM MEGASTORE - ALGORITHM ENGINE
 * Kỹ sư thuật toán: [Tên của chú]
 */

// ==========================================
// NHIỆM VỤ 1: LÀM PHẲNG MẢNG LỒNG NHAU (FLATTEN)
// ==========================================
function flattenProducts(nestedArray) {
    // Sử dụng hàm .flat() với tham số Infinity để làm phẳng mọi tầng mảng lồng nhau
    return nestedArray.flat(Infinity);
}

// ==========================================
// NHIỆM VỤ 2: THUẬT TOÁN QUICK SORT O(N log N)
// ==========================================
function quickSortByPrice(arr) {
    // Điều kiện dừng đệ quy (Tránh lỗi tràn bộ nhớ Call Stack)
    if (arr.length <= 1) return arr;

    // Chọn phần tử chốt (Pivot) ở chính giữa mảng
    const pivotIndex = Math.floor(arr.length / 2);
    const pivot = arr[pivotIndex];

    const left = [];  // Chứa các sản phẩm rẻ hơn Pivot
    const right = []; // Chứa các sản phẩm đắt hơn Pivot

    for (let i = 0; i < arr.length; i++) {
        if (i === pivotIndex) continue; // Bỏ qua phần tử chốt
        if (arr[i].price < pivot.price) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    // Đệ quy chia để trị và gộp mảng sử dụng Spread Operator [...]
    return [...quickSortByPrice(left), pivot, ...quickSortByPrice(right)];
}

// ==========================================
// NHIỆM VỤ 3: THUẬT TOÁN BINARY SEARCH O(log N)
// ==========================================
// Tìm sản phẩm có giá chính xác bằng giá mục tiêu (Target Price)
function binarySearchByPrice(sortedArr, targetPrice) {
    let left = 0;
    let right = sortedArr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2); // Tìm chỉ số ở giữa

        if (sortedArr[mid].price === targetPrice) {
            return sortedArr[mid]; // Tìm thấy sản phẩm, trả về Object
        } else if (sortedArr[mid].price < targetPrice) {
            left = mid + 1; // Thu hẹp phạm vi sang nửa bên phải
        } else {
            right = mid - 1; // Thu hẹp phạm vi sang nửa bên trái
        }
    }
    return null; // Không tìm thấy sản phẩm nào có giá đó
}

// ==========================================
// NHIỆM VỤ 4: ĐO LƯỜNG VÀ SO SÁNH HIỆU NĂNG (STRESS TEST)
// ==========================================

// 1. Tạo hàm sinh dữ liệu lớn (Giả lập 100,000 sản phẩm Black Friday)
function generateDataStressTest() {
    let mockData = [];
    let idCounter = 1;
    // Tạo 100 danh mục, mỗi danh mục chứa 1,000 sản phẩm
    for (let i = 0; i < 100; i++) {
        let category = [];
        for (let j = 0; j < 1000; j++) {
            category.push({
                id: idCounter++,
                name: `Product-${idCounter}`,
                // Sinh giá ngẫu nhiên từ 10 đến 10,000
                price: Math.floor(Math.random() * 9990) + 10 
            });
        }
        mockData.push(category);
    }
    return mockData;
}

// Khởi chạy sinh dữ liệu mẫu
const massiveProducts = generateDataStressTest();

// --- BẮT ĐẦU ĐO LƯỜNG HIỆU NĂNG HỆ THỐNG MỚI ---
console.log("🚀 Bắt đầu chiến dịch tối ưu hóa...");

console.time("ModernProcessTime");

// Bước 1: Làm phẳng dữ liệu
const flatList = flattenProducts(massiveProducts);

// Bước 2: Sắp xếp bằng Quick Sort trước khi tìm kiếm
const sortedList = quickSortByPrice(flatList);

// Bước 3: Tìm kiếm sản phẩm có giá chuẩn 5000 bằng Binary Search
const targetProduct = binarySearchByPrice(sortedList, 5000);

console.timeEnd("ModernProcessTime");

console.log("Kết quả tìm kiếm sản phẩm giá 5000:", targetProduct ? targetProduct : "Không tìm thấy");