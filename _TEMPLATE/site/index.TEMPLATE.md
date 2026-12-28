---
title: "{{TEN_SACH}} — Sách Song ngữ Anh–Việt"
description: "{{MO_TA_TRANG_CHU}}"
layout: doc
sidebar: false
aside: false
---

<!-- TODO: thay ảnh bìa (extract-text tự render trang 1 PDF ra /figs/cover.jpg).
     TODO: sửa badge, tiêu đề, mô tả, 2 nút bên dưới. Khung CSS giữ nguyên. -->
<div class="book-hero">
  <div class="book-hero-cover">
    <img src="/figs/cover.jpg" alt="{{TEN_SACH}} Book Cover" />
  </div>
  <div class="book-hero-info">
    <div class="book-hero-badge">Trọn bộ {{TONG_SO_PHAN}} phần · Song ngữ Anh–Việt · Offline PWA</div>
    <h1>{{TEN_SACH}}</h1>
    <p class="book-hero-sub">{{TEN_SACH_TIENG_ANH}} — <strong>{{TEN_TAC_GIA}}</strong></p>
    <p class="book-hero-desc">
      Học sách song ngữ linh hoạt trên 1 URL duy nhất với 3 chế độ <strong>VI</strong> (mặc định 1 cột Tiếng Việt trải rộng), <strong>EN</strong> (nguyên bản Tiếng Anh) và <strong>2 cột</strong> (đối chiếu song ngữ) — chuyển chế độ <em>không nhảy trang</em>. Khi đọc 1 cột, bấm nút <code>+ EN</code> / <code>+ VI</code> hoặc <strong>nhấp đúp</strong> vào bất kỳ đoạn nào để mở đối chiếu ngay bên dưới. Hỗ trợ cài App đọc offline và nhấn phím <code>[</code> để thu gọn mục lục trái.
    </p>
    <div class="book-hero-actions">
      <a class="hero-btn primary" href="/ch00/{{slug-mo-dau}}">Đọc từ Lời mở đầu →</a>
      <a class="hero-btn secondary" href="/ch01/{{slug-chuong-1}}">Vào ngay Chapter 1 →</a>
    </div>
  </div>
</div>

<h2 class="part-title">Book Roadmap</h2>
<p class="section-subtitle-vi">Lộ trình toàn bộ cuốn sách</p>

<!-- TODO: nhân mẫu bảng dưới đây cho từng Part của sách.
     Mỗi dòng = 1 chương. Trạng thái: ⏳ Đang làm / ✅ Hoàn thành. -->
<h3 class="part-title">{{TEN_PART_1_EN}}</h3>
<p class="section-subtitle-vi">{{TEN_PART_1_VI}}</p>

| Chương | Tên gốc (EN) | Nội dung cốt lõi (VI) | Trạng thái |
|---|---|---|---|
| **Mở đầu** | [{{TEN_MO_DAU_EN}}](/ch00/{{slug-mo-dau}}) | {{MO_TA_NGAN_MO_DAU_VI}} | ⏳ Đang làm |
| **Ch 1** | [{{TEN_CHUONG_1_EN}}](/ch01/{{slug-chuong-1}}) | {{MO_TA_NGAN_CHUONG_1_VI}} | ⏳ Đang làm |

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

.book-hero-info {
  min-width: 0;
}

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

.book-hero-info h1 {
  margin: 0 0 8px;
  font-size: 30px;
  line-height: 1.2;
}

.book-hero-sub {
  margin: 0 0 12px;
  font-size: 15px;
  color: var(--vp-c-text-2);
}

.book-hero-desc {
  margin: 0 0 18px;
  font-size: 14.5px;
  line-height: 1.65;
}

.book-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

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

.hero-btn.primary {
  background: var(--vp-c-brand-1);
  color: #fff !important;
}

.hero-btn.primary:hover {
  background: var(--vp-c-brand-2);
}

.hero-btn.secondary {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1) !important;
  border: 1px solid var(--vp-c-divider);
}

.hero-btn.secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

@media (max-width: 720px) {
  .book-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    padding: 18px 16px;
    text-align: center;
  }

  .book-hero-cover {
    max-width: 160px;
    margin: 0 auto;
  }

  .book-hero-info h1 {
    font-size: 24px;
  }

  .book-hero-actions {
    justify-content: center;
  }
}
</style>
