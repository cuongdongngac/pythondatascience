---
title: "Python Data Science Handbook — Sách Song ngữ Anh–Việt"
description: "Sách song ngữ Anh–Việt: công cụ Python thiết yếu làm việc với dữ liệu của Jake VanderPlas"
layout: doc
sidebar: false
aside: false
---

<div class="book-hero">
  <div class="book-hero-cover">
    <img src="/figs/ch00/image_000001_96c0a7b621398cd946c4e916f94f293e3c30f48a7125c25b77b839e76da7b6e5.png" alt="Python Data Science Handbook Book Cover" />
  </div>
  <div class="book-hero-info">
    <div class="book-hero-badge">Trọn bộ 6 phần · Song ngữ Anh–Việt · Offline PWA</div>
    <h1>Python Data Science Handbook</h1>
    <p class="book-hero-sub">Essential Tools for Working with Data — <strong>Jake VanderPlas (O'Reilly, 2016)</strong></p>
    <p class="book-hero-desc">
      Học sách song ngữ linh hoạt trên 1 URL duy nhất với 3 chế độ <strong>VI</strong> (mặc định 1 cột Tiếng Việt trải rộng), <strong>EN</strong> (nguyên bản Tiếng Anh) và <strong>2 cột</strong> (đối chiếu song ngữ) — chuyển chế độ <em>không nhảy trang</em>. Khi đọc 1 cột, bấm nút <code>+ EN</code> / <code>+ VI</code> hoặc <strong>nhấp đúp</strong> vào bất kỳ đoạn nào để mở đối chiếu ngay bên dưới.
    </p>
    <div class="book-hero-actions">
      <a class="hero-btn primary" href="/ch00/preface">Đọc từ Lời nói đầu →</a>
      <a class="hero-btn secondary" href="/ch01/ipython">Vào ngay Chapter 1 →</a>
    </div>
  </div>
</div>

<h2 class="part-title">Book Roadmap</h2>
<p class="section-subtitle-vi">Lộ trình toàn bộ cuốn sách</p>

| Chương | Tên gốc (EN) | Nội dung cốt lõi (VI) | Trạng thái |
|---|---|---|---|
| **Mở đầu** | [Preface](/ch00/preface) | Đối tượng, vì sao Python, quy ước sách | ✅ Hoàn thành |
| **Ch 1** | [IPython: Beyond Normal Python](/ch01/ipython) | Shell, Jupyter Notebook, lệnh ma thuật, gỡ lỗi, đo hiệu năng | ✅ Hoàn thành |
| **Ch 2** | [Introduction to NumPy](/ch02/numpy) | Kiểu dữ liệu, mảng, slicing, ufunc, broadcasting | ✅ Hoàn thành |
| **Ch 3** | [Data Manipulation with Pandas](/ch03/pandas) | Series, DataFrame, .loc/.iloc, merge, group-by | ✅ Hoàn thành |
| **Ch 4** | [Visualization with Matplotlib](/ch04/matplotlib) | Giao diện OO, scatter, histogram, subplot, chú thích | ✅ Hoàn thành |
| **Ch 5** | [Machine Learning](/ch05/machine-learning) | Estimator API, kiểm định chéo, hồi quy, phân loại, cụm | ✅ Hoàn thành |

<style>
.book-hero {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr);
  gap: 28px;
  align-items: center;
  padding: 24px;
  margin-bottom: 32px;
  max-width: 100%;
  box-sizing: border-box;
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}
.book-hero-info { min-width: 0; }
.book-hero-cover img {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
}
.book-hero-badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 3px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
}
.book-hero-info h1 { margin: 0 0 8px; font-size: 30px; line-height: 1.2; }
.book-hero-sub { margin: 0 0 12px; font-size: 15px; color: var(--vp-c-text-2); }
.book-hero-desc { margin: 0 0 18px; font-size: 14.5px; line-height: 1.65; }
.book-hero-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.hero-btn {
  display: inline-flex;
  align-items: center;
  padding: 9px 16px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none !important;
  transition: all 0.15s ease;
}
.hero-btn.primary { background: var(--vp-c-brand-1); color: #fff !important; }
.hero-btn.primary:hover { background: var(--vp-c-brand-2); }
.hero-btn.secondary { background: var(--vp-c-bg); color: var(--vp-c-text-1) !important; border: 1px solid var(--vp-c-divider); }
.hero-btn.secondary:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1) !important; }
@media (max-width: 720px) {
  .book-hero { grid-template-columns: minmax(0, 1fr); gap: 18px; padding: 18px 16px; text-align: center; }
  .book-hero-cover { max-width: 160px; margin: 0 auto; }
  .book-hero-info h1 { font-size: 24px; }
  .book-hero-actions { justify-content: center; }
}
</style>
