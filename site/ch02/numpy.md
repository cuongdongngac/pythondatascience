---
title: "Chapter 2: Introduction to NumPy"
description: "Chương 2: kiểu dữ liệu, mảng NumPy, slicing, universal functions"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 1 · IPython</span><span class=\"nav-en\">Chapter 1 · IPython</span></span>"
  link: "/ch01/ipython"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 3 · Pandas</span><span class=\"nav-en\">Chapter 3 · Pandas</span></span>"
  link: "/ch03/pandas"
---

<BiHeading :level="1" anchor="chapter-2-introduction-to-numpy" en="Chapter 2: Introduction to NumPy" vi="Chương 2: Giới thiệu NumPy" />

<Parallel>
<template #en>

NumPy (short for Numerical Python) provides an efficient interface to store and operate on dense data buffers. NumPy arrays (the `ndarray` object) store values of a single fixed type, unlike Python lists, and operations on them are pushed down to compiled C code — which is why NumPy is fast for vectorized computation on large datasets.

</template>
<template #vi>

NumPy (viết tắt của Numerical Python, Python số học) cung cấp giao diện hiệu quả để lưu trữ và tính toán trên vùng đệm dữ liệu dày đặc (dense data buffer). Mảng NumPy (đối tượng `ndarray`) lưu các giá trị cùng một kiểu cố định, khác với list Python, và phép tính được đẩy xuống code C biên dịch sẵn — đó là lý do NumPy nhanh khi tính toán véc-tơ hóa (vectorized computation) trên tập dữ liệu lớn.

</template>
</Parallel>

<BiHeading anchor="understanding-data-types-in-python" en="Understanding Data Types in Python" vi="Hiểu kiểu dữ liệu trong Python" />

<Parallel>
<template #en>

Effective data-driven science requires understanding how data is stored and manipulated. Python uses dynamic typing: unlike C or Java, you never declare a variable's type — the type is inferred at runtime. You can even reassign `x = 4` to `x = "four"`. The price of this flexibility is that every Python variable carries extra baggage: a reference count, type information, and size, on top of the raw value.

</template>
<template #vi>

Khoa học dữ liệu hiệu quả đòi hỏi hiểu dữ liệu được lưu trữ và thao tác ra sao. Python dùng kiểu động (dynamic typing): khác C hay Java, bạn không bao giờ khai báo kiểu của biến — kiểu được suy ra lúc chạy. Thậm chí bạn có thể gán lại `x = 4` thành `x = "four"`. Cái giá của sự linh hoạt này là mỗi biến Python đều mang thêm "hành lý": số đếm tham chiếu (reference count), thông tin kiểu và kích thước, bên cạnh giá trị thô.

</template>
</Parallel>

<Parallel>
<template #en>

A Python integer is not just a raw machine integer — it is a pointer to a C structure holding the reference count, the type object, the size, and the digit array. A Python list is likewise a pointer to a block of pointers, each pointing at a full Python object. This is wonderfully flexible (lists can even be heterogeneous, e.g. `[True, "2", 3.0, 4]`), but wasteful when every element has the same type: the per-item type info becomes pure redundancy.

</template>
<template #vi>

Một số nguyên Python không chỉ là số nguyên máy thô — nó là con trỏ tới cấu trúc C chứa số đếm tham chiếu, đối tượng kiểu, kích thước và mảng chữ số. Tương tự, list Python là con trỏ tới một khối các con trỏ, mỗi con trỏ trỏ tới một đối tượng Python đầy đủ. Cơ chế này rất linh hoạt (list thậm chí có thể hỗn hợp, ví dụ `[True, "2", 3.0, 4]`), nhưng lãng phí khi mọi phần tử cùng kiểu: thông tin kiểu của từng phần tử trở thành dư thừa hoàn toàn.

</template>
</Parallel>

<figure id="fig-2-2" data-figs="2.2">
  <img src="/figs/ch00/image_000010_292a3911f3b9d0cc8eec510e9ed46331b6f66697397dbb49837c341fabf92625.png" alt="Fig. 2.2 Difference between dynamic-type lists and fixed-type arrays" />
  <figcaption><strong>Fig. 2.2</strong> Dynamic-type list versus fixed-type array storage.<br><strong>Hình 2.2</strong> List kiểu động so với mảng kiểu cố định (ảnh gốc tiếng Anh, bản Việt hóa đang thực hiện).</figcaption>
</figure>

<BiHeading anchor="creating-arrays" en="Creating Arrays" vi="Tạo mảng" />

<Parallel>
<template #en>

Fixed-type NumPy arrays store their data in a single contiguous block, so they are far more efficient than lists for numerical work. Create them from Python lists with `np.array` (shared snippet below), specifying the dtype when needed. Afterwards, create arrays from scratch: `np.zeros(10)`, `np.ones((3, 5))`, `np.full((3, 5), 3.14)`, `np.arange(0, 20, 2)`, `np.linspace(0, 1, 5)`, `np.random.random((3, 3))`, `np.random.normal(0, 1, (3, 3))`, `np.eye(3)`.

</template>
<template #vi>

Mảng NumPy kiểu cố định lưu dữ liệu trong một khối liên tục duy nhất nên hiệu quả hơn list rất nhiều cho tính toán số. Bạn tạo mảng từ list Python bằng `np.array` (đoạn dùng chung dưới đây), chỉ rõ dtype khi cần. Sau đó, tạo mảng từ đầu: `np.zeros(10)`, `np.ones((3, 5))`, `np.full((3, 5), 3.14)`, `np.arange(0, 20, 2)`, `np.linspace(0, 1, 5)`, `np.random.random((3, 3))`, `np.random.normal(0, 1, (3, 3))`, `np.eye(3)`.

</template>
</Parallel>

<CodeCaption en="Code · Create arrays from lists" vi="Mã lệnh · Tạo mảng từ list" />

```
In [1]: import numpy as np
In [2]: x = np.array([1, 4, 2, 5, 3])
In [3]: x = np.array([1, 4, 2, 5, 3], dtype=float)
```

<BiHeading anchor="array-indexing-slicing-and-reshaping" en="Array Indexing, Slicing and Reshaping" vi="Đánh chỉ số, cắt lát và đổi hình dạng mảng" />

<Parallel>
<template #en>

Access single elements with `x[0]`, and subarrays with slices like `x[:5]`, `x[4:7]`, `x[::2]`, `x[::-1]`. For two-dimensional arrays use `x2[:2, :3]` or `x2[:, 0]`. Crucially, array slices are views, not copies: modifying a slice modifies the original. Use `.copy()` when you need an independent array. Change shapes with `x.reshape((3, 3))`, and join or split with `np.concatenate`, `np.vstack`, `np.hstack`, `np.split`, `np.vsplit`, `np.hsplit`.

</template>
<template #vi>

Bạn truy cập phần tử đơn bằng `x[0]`, mảng con bằng lát cắt như `x[:5]`, `x[4:7]`, `x[::2]`, `x[::-1]`. Với mảng hai chiều dùng `x2[:2, :3]` hay `x2[:, 0]`. Điểm then chốt: lát cắt mảng là khung nhìn (view), không phải bản sao — sửa lát cắt tức sửa mảng gốc. Hãy dùng `.copy()` khi cần mảng độc lập. Đổi hình dạng bằng `x.reshape((3, 3))`, nối hoặc tách bằng `np.concatenate`, `np.vstack`, `np.hstack`, `np.split`, `np.vsplit`, `np.hsplit`.

</template>
</Parallel>

<BiHeading anchor="universal-functions-and-aggregation" en="Universal Functions and Aggregation" vi="Hàm toàn cục và phép gộp" />

<Parallel>
<template #en>

NumPy's universal functions (ufuncs) implement fast element-wise operations in compiled code: arithmetic (`np.add`, `np.subtract`, `np.multiply`, `np.divide`, `np.power`), trigonometry, exponents and logarithms, and comparisons. Aggregations reduce an array to a scalar: `np.sum`, `np.min`, `np.max`, `np.mean`, `np.std`, `np.any`, `np.all`, each accepting an `axis` argument to aggregate along rows or columns.

</template>
<template #vi>

Hàm toàn cục (universal function, ufunc) của NumPy cài đặt phép tính theo từng phần tử bằng code biên dịch nên rất nhanh: số học (`np.add`, `np.subtract`, `np.multiply`, `np.divide`, `np.power`), lượng giác, mũ và logarit, so sánh. Phép gộp (aggregation) rút mảng về một số vô hướng: `np.sum`, `np.min`, `np.max`, `np.mean`, `np.std`, `np.any`, `np.all`, mỗi hàm nhận tham số `axis` để gộp theo hàng hay cột.

</template>
</Parallel>

<BiHeading anchor="broadcasting-sorting-and-structured-arrays" en="Broadcasting, Sorting and Structured Arrays" vi="Lan truyền, sắp xếp và mảng có cấu trúc" />

<Parallel>
<template #en>

Broadcasting aligns arrays of different shapes under three rules: dimensions are right-aligned, missing dimensions are size 1, and size-1 dimensions stretch to match. Sorting uses `np.sort` and `np.argsort` (default quicksort; mergesort and heapsort available). Fancy indexing selects arbitrary elements with index arrays, e.g. `x[[4, 2, 1]]`. Structured arrays store compound dtypes such as `[('name', 'S10'), ('age', 'i4')]`, and record arrays expose fields as attributes — though for labeled data, Pandas (Chapter 3) is usually the better tool.

</template>
<template #vi>

Lan truyền (broadcasting) căn chỉnh các mảng khác hình dạng theo ba quy tắc: các chiều căn phải, chiều thiếu coi như cỡ 1, và chiều cỡ 1 được kéo giãn cho khớp. Sắp xếp dùng `np.sort` và `np.argsort` (mặc định quicksort; có mergesort và heapsort). Chỉ số hoa mỹ (fancy indexing) chọn phần tử tùy ý bằng mảng chỉ số, ví dụ `x[[4, 2, 1]]`. Mảng có cấu trúc lưu dtype phức hợp như `[('name', 'S10'), ('age', 'i4')]`, còn mảng bản ghi (record array) cho phép truy cập trường như thuộc tính — dù vậy với dữ liệu có nhãn, Pandas (Chương 3) thường là công cụ phù hợp hơn.

</template>
</Parallel>

<figure id="fig-2-1" data-figs="2.1">
  <img src="/figs/ch00/image_000010_292a3911f3b9d0cc8eec510e9ed46331b6f66697397dbb49837c341fabf92625.png" alt="Fig. 2.1 NumPy array illustration" />
  <figcaption><strong>Fig. 2.1</strong> NumPy array concepts.<br><strong>Hình 2.1</strong> Khái niệm mảng NumPy (ảnh gốc tiếng Anh, bản Việt hóa đang thực hiện).</figcaption>
</figure>

<BiHeading anchor="tom-tat-chuong-chapter-summary" en="Chapter Summary" vi="Tóm tắt chương" />

<Parallel>
<template #en>

- Prefer fixed-type `ndarray` over lists for large numerical data.
- Learn slicing views versus copies, reshaping, and broadcasting rules.
- Push loops into ufuncs and aggregations for speed.

</template>
<template #vi>

- Ưu tiên `ndarray` kiểu cố định thay vì list cho dữ liệu số lớn.
- Nắm lát cắt dạng xem (view) so với bản sao (copy), đổi hình dạng và quy tắc lan truyền (broadcasting).
- Đẩy vòng lặp vào ufunc và phép gộp để tăng tốc.

</template>
</Parallel>
