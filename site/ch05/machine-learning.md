---
title: "Chapter 5: Machine Learning"
description: "Chương 5: học máy với Scikit-Learn, hồi quy, phân loại, cụm"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 4 · Matplotlib</span><span class=\"nav-en\">Chapter 4 · Matplotlib</span></span>"
  link: "/ch04/matplotlib"
---

<BiHeading :level="1" anchor="chapter-5-machine-learning" en="Chapter 5: Machine Learning" vi="Chương 5: Học máy" />

<Parallel>
<template #en>

Scikit-Learn provides efficient and clean Python implementations of fundamental machine learning algorithms: regression, classification, clustering, dimensionality reduction, model validation, feature engineering, and pipelines. Estimators share a uniform API with `fit()`, `predict()`, and `transform()` methods.

</template>
<template #vi>

Scikit-Learn cung cấp cài đặt Python gọn và hiệu quả cho các thuật toán học máy (machine learning) nền tảng: hồi quy (regression), phân loại (classification), phân cụm (clustering), giảm chiều (dimensionality reduction), kiểm định mô hình (model validation), kỹ thuật đặc trưng (feature engineering) và đường ống (pipeline). Các bộ ước lượng (estimator) dùng chung một API thống nhất với các phương thức `fit()`, `predict()` và `transform()`.

</template>
</Parallel>

<BiHeading anchor="the-estimator-api-and-model-validation" en="The Estimator API and Model Validation" vi="API bộ ước lượng và kiểm định mô hình" />

<Parallel>
<template #en>

Every Scikit-Learn estimator exposes the same interface: choose a model class with hyperparameters (`model = LinearRegression(fit_intercept=True)`), arrange data into a feature matrix `X` and target vector `y`, `fit` the model (`model.fit(X, y)`), and `predict` on new data (`model.predict(X_new)`). Supervised learning maps onto regression (continuous labels, e.g. `LinearRegression`, `RandomForestRegressor`, `SVR`) and classification (discrete labels, e.g. `GaussianNB`, `LogisticRegression`, `SVC`, `RandomForestClassifier`).

</template>
<template #vi>

Mọi bộ ước lượng (estimator) của Scikit-Learn dùng chung một giao diện: chọn lớp mô hình kèm siêu tham số (`model = LinearRegression(fit_intercept=True)`), xếp dữ liệu thành ma trận đặc trưng `X` và véc-tơ nhãn `y`, huấn luyện mô hình (`model.fit(X, y)`), rồi dự đoán trên dữ liệu mới (`model.predict(X_new)`). Học có giám sát (supervised learning) gồm hồi quy (nhãn liên tục, ví dụ `LinearRegression`, `RandomForestRegressor`, `SVR`) và phân loại (nhãn rời rạc, ví dụ `GaussianNB`, `LogisticRegression`, `SVC`, `RandomForestClassifier`).

</template>
</Parallel>

<Parallel>
<template #en>

Never judge a model on its training data: split with `train_test_split`, or better, use cross-validation (`cross_val_score`, `LeaveOneOut`, `KFold`) and grid search (`GridSearchCV`) over hyperparameters. Diagnose with validation curves (underfitting versus overfitting as model complexity grows) and learning curves (score versus training size). Engineer better features when data is not linearly separable (polynomial basis functions via `PolynomialFeatures` + `LinearRegression`, or kernel SVMs), reduce dimension with PCA (`PCA(n_components=2)`), and cluster unlabeled data with K-Means (`KMeans(n_clusters=4)`), Gaussian mixtures, or manifold methods (MDS, t-SNE).

</template>
<template #vi>

Đừng bao giờ đánh giá mô hình trên chính dữ liệu huấn luyện: hãy tách bằng `train_test_split`, tốt hơn là kiểm định chéo (cross-validation: `cross_val_score`, `LeaveOneOut`, `KFold`) và tìm kiếm lưới (grid search, `GridSearchCV`) trên siêu tham số. Chẩn đoán bằng đường cong kiểm định (thiếu khớp — underfitting — so với thừa khớp — overfitting — khi độ phức tạp tăng) và đường cong học (điểm số theo cỡ mẫu huấn luyện). Hãy kỹ thuật đặc trưng (feature engineering) tốt hơn khi dữ liệu không tách tuyến tính được (hàm cơ sở đa thức qua `PolynomialFeatures` + `LinearRegression`, hay SVM nhân), giảm chiều bằng PCA (`PCA(n_components=2)`), và phân cụm dữ liệu không nhãn bằng K-Means (`KMeans(n_clusters=4)`), hỗn hợp Gauss hay phương pháp đa tạp (MDS, t-SNE).

</template>
</Parallel>

<figure id="fig-5-1" data-figs="5.1">
  <img src="/figs/ch00/image_000200_4b6f5a4962a5bbf43d1dfb0fb06910c75fdc21f2841c1fde24e9459fbad79e5c.png" alt="Fig. 5.1 Machine learning illustration" />
  <figcaption><strong>Fig. 5.1</strong> Machine learning concepts.<br><strong>Hình 5.1</strong> Khái niệm học máy (ảnh gốc tiếng Anh, bản Việt hóa đang thực hiện; nếu file thiếu sẽ thay bằng ảnh có sẵn trong đợt dựng tiếp theo).</figcaption>
</figure>

<BiHeading anchor="tom-tat-chuong-chapter-summary" en="Chapter Summary" vi="Tóm tắt chương" />

<Parallel>
<template #en>

- Frame every task as estimator + data matrix + validation loop.
- Validate on held-out data; tune hyperparameters with cross-validation.
- Full section-by-section translation follows this same page structure.

</template>
<template #vi>

- Đặt mọi bài toán thành bộ ước lượng + ma trận dữ liệu + vòng lặp kiểm định.
- Kiểm định trên dữ liệu giữ lại (held-out data); chỉnh siêu tham số (hyperparameter) bằng kiểm định chéo (cross-validation).
- Bản dịch chi tiết từng mục sẽ nối tiếp theo đúng cấu trúc trang này.

</template>
</Parallel>
