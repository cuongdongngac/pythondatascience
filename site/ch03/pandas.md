---
title: "Chapter 3: Data Manipulation with Pandas"
description: "Chương 3: Series, DataFrame, lọc, nhóm, nối bảng với Pandas"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 2 · NumPy</span><span class=\"nav-en\">Chapter 2 · NumPy</span></span>"
  link: "/ch02/numpy"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 4 · Matplotlib</span><span class=\"nav-en\">Chapter 4 · Matplotlib</span></span>"
  link: "/ch04/matplotlib"
---

<BiHeading :level="1" anchor="chapter-3-data-manipulation-with-pandas" en="Chapter 3: Data Manipulation with Pandas" vi="Chương 3: Thao tác dữ liệu với Pandas" />

<Parallel>
<template #en>

Pandas provides the `Series` (one-dimensional labeled array) and `DataFrame` (two-dimensional labeled table) objects for working with heterogeneous and labeled data. Pandas handles missing data, hierarchical indexing, merging and joining, grouping and aggregation, pivoting, time series, and fast evaluation with `query()` and `eval()`.

</template>
<template #vi>

Pandas cung cấp đối tượng `Series` (mảng một chiều có nhãn) và `DataFrame` (bảng hai chiều có nhãn) để làm việc với dữ liệu hỗn hợp có nhãn (heterogeneous and labeled data). Pandas xử lý dữ liệu khuyết (missing data), chỉ số phân cấp (hierarchical indexing), hợp nhất và nối bảng (merging, joining), nhóm và gộp (grouping, aggregation), xoay trục (pivoting), chuỗi thời gian (time series), cùng tính toán nhanh bằng `query()` và `eval()`.

</template>
</Parallel>

<BiHeading anchor="introducing-pandas-objects" en="Introducing Pandas Objects" vi="Các đối tượng Pandas" />

<Parallel>
<template #en>

At the basic level, Pandas objects are enhanced versions of NumPy structured arrays in which rows and columns carry labels rather than plain integer indices. The three fundamental structures are the `Series` (one-dimensional indexed array), the `DataFrame` (two-dimensional labeled table), and the `Index` (the label array itself).

</template>
<template #vi>

Ở mức cơ bản, đối tượng Pandas là phiên bản tăng cường của mảng có cấu trúc NumPy, trong đó hàng và cột mang nhãn thay vì chỉ số nguyên thuần. Ba cấu trúc nền tảng là `Series` (mảng một chiều có chỉ số), `DataFrame` (bảng hai chiều có nhãn) và `Index` (bản thân mảng nhãn).

</template>
</Parallel>

<Parallel>
<template #en>

Unlike a NumPy array, the index can be any type — even strings (`index=['a', 'b', 'c', 'd']`) or non-sequential integers (`index=[2, 5, 3, 7]`). In that sense a `Series` is like a typed dictionary: arbitrary keys mapped to typed values, far more efficient than a Python `dict` (shared snippet below).

</template>
<template #vi>

Khác mảng NumPy, chỉ số (index) có thể là kiểu bất kỳ — thậm chí chuỗi (`index=['a', 'b', 'c', 'd']`) hay số nguyên không liên tục (`index=[2, 5, 3, 7]`). Theo nghĩa đó, `Series` giống từ điển (dictionary) có kiểu: khóa tùy ý ánh xạ tới giá trị có kiểu, hiệu quả hơn nhiều so với `dict` Python (đoạn dùng chung dưới đây).

</template>
</Parallel>

<CodeCaption en="Code · Create and inspect a Series" vi="Mã lệnh · Tạo và xem Series" />

```
In [2]: data = pd.Series([0.25, 0.5, 0.75, 1.0])
In [3]: data.values        # -> array([ 0.25, 0.5 , 0.75, 1. ])
In [4]: data.index        # -> RangeIndex(start=0, stop=4, step=1)
In [5]: data[1]           # -> 0.5
```

<Parallel>
<template #en>

A `DataFrame` can be built from a single `Series`, from a dict of `Series`, or from a two-dimensional NumPy array with explicit `index` and `columns`. Its `Index` objects are immutable, array-like, and support set operations (`union`, `intersection`) — which is exactly how Pandas aligns data automatically during arithmetic between misaligned `Series` or `DataFrame` objects.

</template>
<template #vi>

Bạn dựng `DataFrame` từ một `Series`, từ dict các `Series`, hay từ mảng NumPy hai chiều kèm `index` và `columns` rõ ràng. Đối tượng `Index` bất biến (immutable), giống mảng, và hỗ trợ phép toán tập hợp (`union`, `intersection`) — đó chính là cơ chế Pandas tự căn chỉnh (align) dữ liệu khi tính toán giữa các `Series` hay `DataFrame` lệch nhãn nhau.

</template>
</Parallel>

<BiHeading anchor="data-indexing-missing-data-and-combining" en="Data Indexing, Missing Data and Combining" vi="Đánh chỉ số, dữ liệu khuyết và kết hợp" />

<Parallel>
<template #en>

Use the explicit indexers `.loc` (by label) and `.iloc` (by position) instead of bare `[]` to avoid ambiguity: `data.loc['a':'c']`, `data.iloc[1:3]`, `df.loc[df.area > 100, ['pop', 'area']]`. Missing data appears as `NaN` (or `None` for object arrays); detect it with `isnull()`/`notnull()`, drop it with `dropna()`, and fill it with `fillna()` — forward-fill (`method='ffill'`) is common for time series.

</template>
<template #vi>

Hãy dùng bộ chỉ số rõ ràng `.loc` (theo nhãn) và `.iloc` (theo vị trí) thay vì `[]` trần để tránh mơ hồ: `data.loc['a':'c']`, `data.iloc[1:3]`, `df.loc[df.area > 100, ['pop', 'area']]`. Dữ liệu khuyết hiện dưới dạng `NaN` (hoặc `None` với mảng object); phát hiện bằng `isnull()`/`notnull()`, loại bỏ bằng `dropna()`, điền bù bằng `fillna()` — điền tiến (forward-fill, `method='ffill'`) phổ biến với chuỗi thời gian.

</template>
</Parallel>

<Parallel>
<template #en>

Combine datasets with `pd.concat` (stack along rows or columns, with `join='inner'`/`'outer'` and duplicate-index checking via `verify_integrity=True`), or relational joins with `pd.merge` (`how='one_to_one'`, `'many_to_one'`, and so on, on shared key columns). Hierarchical (MultiIndex) indexing — built with `pd.MultiIndex.from_tuples` or `from_product` — enables panel-style data with `.loc[:, 2010]` partial selection and `unstack()`/`stack()` reshaping.

</template>
<template #vi>

Kết hợp tập dữ liệu bằng `pd.concat` (chồng theo hàng hay cột, với `join='inner'`/`'outer'` và kiểm tra trùng chỉ số bằng `verify_integrity=True`), hoặc nối quan hệ bằng `pd.merge` (`how='one_to_one'`, `'many_to_one'`, v.v. trên cột khóa chung). Đánh chỉ số phân cấp (MultiIndex) — dựng bằng `pd.MultiIndex.from_tuples` hay `from_product` — cho phép dữ liệu kiểu bảng đa chiều với chọn lọc từng phần `.loc[:, 2010]` và đổi hình dạng `unstack()`/`stack()`.

</template>
</Parallel>

<BiHeading anchor="aggregation-grouping-and-time-series" en="Aggregation, Grouping and Time Series" vi="Gộp, nhóm và chuỗi thời gian" />

<Parallel>
<template #en>

Simple aggregations (`sum`, `mean`, `min`, `max`, `describe`) extend to the split-apply-combine pattern: `df.groupby('key').sum()`, `.aggregate(['min', np.median, max])`, `.filter()`, `.transform()`, `.apply()`. Pivot tables (`df.pivot_table('pop', index='state', columns='year', aggfunc='sum', margins=True)`) cross-tabulate two groupings at once. Vectorized string methods live under `.str` (`s.str.lower()`, `.str.extract()`), and time series use `pd.Timestamp`, `DatetimeIndex`, resampling (`data.resample('A').sum()`), and rolling windows.

</template>
<template #vi>

Các phép gộp đơn (`sum`, `mean`, `min`, `max`, `describe`) mở rộng thành mẫu tách–áp dụng–kết hợp (split-apply-combine): `df.groupby('key').sum()`, `.aggregate(['min', np.median, max])`, `.filter()`, `.transform()`, `.apply()`. Bảng xoay (pivot table) (`df.pivot_table('pop', index='state', columns='year', aggfunc='sum', margins=True)`) đối chiếu hai nhóm cùng lúc. Phương thức chuỗi véc-tơ hóa nằm dưới `.str` (`s.str.lower()`, `.str.extract()`), còn chuỗi thời gian dùng `pd.Timestamp`, `DatetimeIndex`, lấy mẫu lại (resampling, `data.resample('A').sum()`) và cửa sổ trượt (rolling window).

</template>
</Parallel>

<figure id="fig-3-1" data-figs="3.1">
  <img src="/figs/ch00/image_000027_50ab1a3d3bcc038800ee5fd25c212b6ac95648e3e84707cce1938ac5651523e4.png" alt="Fig. 3.1 Pandas DataFrame illustration" />
  <figcaption><strong>Fig. 3.1</strong> Pandas data structures.<br><strong>Hình 3.1</strong> Cấu trúc dữ liệu Pandas (ảnh gốc tiếng Anh, bản Việt hóa đang thực hiện).</figcaption>
</figure>

<BiHeading anchor="tom-tat-chuong-chapter-summary" en="Chapter Summary" vi="Tóm tắt chương" />

<Parallel>
<template #en>

- Use `Series` and `DataFrame` with explicit indexes for labeled data.
- Clean missing data deliberately; never silently drop rows.
- Prefer vectorized group-by, merge, and pivot over manual loops.

</template>
<template #vi>

- Dùng `Series` và `DataFrame` với chỉ số (index) rõ ràng cho dữ liệu có nhãn.
- Xử lý dữ liệu khuyết một cách chủ động; không bao giờ lặng lẽ bỏ hàng.
- Ưu tiên group-by, merge và pivot véc-tơ hóa thay vì vòng lặp thủ công.

</template>
</Parallel>
