---
title: "Chapter 4: Visualization with Matplotlib"
description: "Chương 4: vẽ đồ thị, tùy biến, subplot với Matplotlib"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 3 · Pandas</span><span class=\"nav-en\">Chapter 3 · Pandas</span></span>"
  link: "/ch03/pandas"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 5 · Học máy</span><span class=\"nav-en\">Chapter 5 · Machine Learning</span></span>"
  link: "/ch05/machine-learning"
---

<BiHeading :level="1" anchor="chapter-4-visualization-with-matplotlib" en="Chapter 4: Visualization with Matplotlib" vi="Chương 4: Trực quan hóa với Matplotlib" />

<Parallel>
<template #en>

Matplotlib provides MATLAB-style procedural plotting (`pyplot`) as well as an object-oriented interface (`Figure` and `Axes`). This chapter covers line plots, scatter plots, error bars, density plots, histograms, legends, colors, limits, ticks, subplots, text annotation, three-dimensional plots, geographic visualization with Basemap, and Seaborn styling.

</template>
<template #vi>

Matplotlib cung cấp kiểu vẽ thủ tục giống MATLAB (`pyplot`) lẫn giao diện hướng đối tượng (`Figure` và `Axes`). Chương này gồm đồ thị đường, đồ thị phân tán (scatter plot), thanh sai số (error bar), đồ thị mật độ, biểu đồ tần suất (histogram), chú giải (legend), màu sắc, giới hạn trục, vạch chia (tick), ô đồ thị con (subplot), chú thích văn bản, đồ thị ba chiều, bản đồ địa lý với Basemap và phong cách Seaborn.

</template>
</Parallel>

<BiHeading anchor="general-tips-and-interfaces" en="General Tips and Interfaces" vi="Mẹo chung và các giao diện" />

<Parallel>
<template #en>

Start every visualization by importing the essentials: `import matplotlib.pyplot as plt`, `plt.style.use('classic')` for the book's style, and `%matplotlib inline` in the notebook so figures render inside the page. Matplotlib offers two interfaces: the MATLAB-style procedural `pyplot` (`plt.plot`, `plt.hist`) for quick plots, and the object-oriented interface — explicitly creating `Figure` and `Axes` objects with `fig, ax = plt.subplots()` — which gives full control and is the style used throughout this book.

</template>
<template #vi>

Mỗi lần vẽ đồ thị, bạn nhập các thành phần thiết yếu: `import matplotlib.pyplot as plt`, `plt.style.use('classic')` cho đúng phong cách sách, và `%matplotlib inline` trong notebook để hình hiện ngay trong trang. Matplotlib có hai giao diện: kiểu thủ tục giống MATLAB (`plt.plot`, `plt.hist`) cho đồ thị nhanh, và giao diện hướng đối tượng — tạo rõ ràng đối tượng `Figure` và `Axes` bằng `fig, ax = plt.subplots()` — cho toàn quyền kiểm soát và là phong cách dùng xuyên suốt sách này.

</template>
</Parallel>

<Parallel>
<template #en>

Core plot types: `ax.plot` (line plots with color, linestyle, limits via `plt.xlim`/`plt.ylim`, and legends), `plt.scatter` (with size, color, transparency, and colormaps), `plt.errorbar` and shaded regions for uncertainty, `plt.hist` and kernel density estimates for distributions, `plt.legend` with multi-column and framed options, color limits (`plt.clim`), discrete versus continuous colormaps, and multi-panel figures via `plt.subplot`, `GridSpec`, or Seaborn's facet-grid-style helpers. Annotate with `ax.text` and `ax.annotate` (arrows included), and finish with `fig.savefig('figure.png')`.

</template>
<template #vi>

Các kiểu đồ thị cốt lõi: `ax.plot` (đồ thị đường với màu, kiểu nét, giới hạn qua `plt.xlim`/`plt.ylim`, và chú giải), `plt.scatter` (kèm cỡ điểm, màu, độ trong và bản đồ màu), `plt.errorbar` và vùng tô cho độ bất định, `plt.hist` và ước lượng mật độ nhân (kernel density) cho phân bố, `plt.legend` nhiều cột có khung, giới hạn màu (`plt.clim`), bản đồ màu rời rạc so với liên tục, và hình nhiều ô qua `plt.subplot`, `GridSpec` hay trợ thủ kiểu lưới của Seaborn. Chú thích bằng `ax.text` và `ax.annotate` (kèm mũi tên), rồi xuất file bằng `fig.savefig('figure.png')`.

</template>
</Parallel>

<figure id="fig-4-1" data-figs="4.1">
  <img src="/figs/ch00/image_000100_ba73f2eabb31e4c17e05f7e95e79fee9a301a739a195aa4182bbed2129954c6c.png" alt="Fig. 4.1 Matplotlib plot illustration" />
  <figcaption><strong>Fig. 4.1</strong> Matplotlib plotting concepts.<br><strong>Hình 4.1</strong> Khái niệm vẽ đồ thị Matplotlib (ảnh gốc tiếng Anh, bản Việt hóa đang thực hiện).</figcaption>
</figure>

<BiHeading anchor="tom-tat-chuong-chapter-summary" en="Chapter Summary" vi="Tóm tắt chương" />

<Parallel>
<template #en>

- Prefer the object-oriented `Figure`/`Axes` interface for reusable plots.
- Annotate deliberately: labels, legends, limits, and ticks carry the message.
- Full section-by-section translation follows this same page structure.

</template>
<template #vi>

- Ưu tiên giao diện hướng đối tượng `Figure`/`Axes` cho đồ thị tái dùng.
- Chú thích chủ động: nhãn, chú giải, giới hạn trục và vạch chia truyền tải thông điệp.
- Bản dịch chi tiết từng mục sẽ nối tiếp theo đúng cấu trúc trang này.

</template>
</Parallel>
