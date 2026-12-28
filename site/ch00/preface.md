---
title: "Preface · Lời nói đầu"
description: "Lời nói đầu: khoa học dữ liệu là gì, sách dành cho ai, vì sao Python"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Trang chủ</span><span class=\"nav-en\">Home</span></span>"
  link: "/"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 1 · IPython</span><span class=\"nav-en\">Chapter 1 · IPython</span></span>"
  link: "/ch01/ipython"
---

<BiHeading :level="1" anchor="preface" en="Preface" vi="Lời nói đầu" />

<Parallel>
<template #en>

While some of the intersection labels are a bit tongue-in-cheek, this diagram captures the essence of what I think people mean when they say "data science": it is fundamentally an interdisciplinary subject. Data science comprises three distinct and overlapping areas: the skills of a statistician who knows how to model and summarize datasets (which are growing ever larger); the skills of a computer scientist who can design and use algorithms to efficiently store, process, and visualize this data; and the domain expertise — what we might think of as "classical" training in a subject — necessary both to formulate the right questions and to put their answers in context.

</template>
<template #vi>

Dù vài nhãn trong sơ đồ mang tính hóm hỉnh, nó nắm đúng bản chất của điều mọi người muốn nói khi nhắc tới "khoa học dữ liệu" (data science): đây là một lĩnh vực liên ngành. Khoa học dữ liệu gồm ba mảng giao nhau: kỹ năng của nhà thống kê — người biết mô hình hóa (model) và tóm tắt các tập dữ liệu (dataset) ngày càng lớn; kỹ năng của nhà khoa học máy tính — người thiết kế và dùng thuật toán (algorithm) để lưu trữ, xử lý và trực quan hóa (visualize) dữ liệu hiệu quả; cùng kiến thức chuyên ngành — kiểu đào tạo "kinh điển" — để đặt đúng câu hỏi và diễn giải câu trả lời trong bối cảnh thực tế.

</template>
</Parallel>

<Parallel>
<template #en>

With this in mind, I would encourage you to think of data science not as a new domain of knowledge to learn, but as a new set of skills that you can apply within your current area of expertise. Whether you are reporting election results, forecasting stock returns, optimizing online ad clicks, or working with data in any other field, the goal of this book is to give you the ability to ask and answer new questions about your chosen subject area.

</template>
<template #vi>

Từ đó, bạn hãy xem khoa học dữ liệu không phải một miền kiến thức hoàn toàn mới cần học lại từ đầu, mà là một bộ kỹ năng mới để áp dụng vào chuyên môn hiện tại của mình. Dù bạn làm báo cáo kết quả bầu cử, dự báo lợi nhuận cổ phiếu, tối ưu lượt bấm quảng cáo hay xử lý dữ liệu trong bất kỳ lĩnh vực nào, mục tiêu của cuốn sách là giúp bạn đặt và trả lời những câu hỏi mới về lĩnh vực mình theo đuổi.

</template>
</Parallel>

<BiHeading anchor="who-is-this-book-for" en="Who Is This Book For?" vi="Sách này dành cho ai?" />

<Parallel>
<template #en>

In my teaching both at the University of Washington and at various tech-focused conferences and meetups, one of the most common questions I have heard is this: "how should I learn Python?" The people asking are generally technically minded students, developers, or researchers, often with an already strong background in writing code and using computational and numerical tools. Most of these folks don't want to learn Python per se, but want to learn the language with the aim of using it as a tool for data-intensive and computational science.

</template>
<template #vi>

Qua giảng dạy ở Đại học Washington và tại các hội thảo, buổi gặp gỡ về công nghệ, câu hỏi tôi nghe nhiều nhất là: "nên học Python thế nào?". Người hỏi thường là sinh viên, lập trình viên (developer) hay nhà nghiên cứu có tư duy kỹ thuật, vốn đã viết code và dùng công cụ tính toán. Đa số không muốn học Python vì bản thân ngôn ngữ, mà muốn dùng nó như một công cụ cho khoa học tính toán và khoa học dữ liệu chuyên sâu (data-intensive science).

</template>
</Parallel>

<Parallel>
<template #en>

The book is not meant to be an introduction to Python or to programming in general; I assume the reader has familiarity with the Python language, including defining functions, assigning variables, calling methods of objects, controlling the flow of a program, and other basic tasks. Instead, it is meant to help Python users learn to use Python's data science stack — libraries such as IPython, NumPy, Pandas, Matplotlib, Scikit-Learn, and related tools — to effectively store, manipulate, and gain insight from data.

</template>
<template #vi>

Sách này không phải giáo trình nhập môn Python hay lập trình nói chung; tôi mặc định bạn đã quen với Python, gồm định nghĩa hàm (function), gán biến, gọi phương thức (method) của đối tượng, điều khiển luồng chương trình và các thao tác cơ bản khác. Thay vào đó, sách giúp người đã biết Python học cách dùng ngăn xếp khoa học dữ liệu (data science stack) — các thư viện như IPython, NumPy, Pandas, Matplotlib, Scikit-Learn và công cụ liên quan — để lưu trữ, thao tác và rút ra hiểu biết (insight) từ dữ liệu một cách hiệu quả.

</template>
</Parallel>

<BiHeading anchor="why-python" en="Why Python?" vi="Vì sao lại là Python?" />

<Parallel>
<template #en>

Python has emerged over the last couple decades as a first-class tool for scientific computing tasks, including the analysis and visualization of large datasets. The usefulness of Python for data science stems primarily from the large and active ecosystem of third-party packages: NumPy for manipulation of homogeneous array-based data, Pandas for manipulation of heterogeneous and labeled data, SciPy for common scientific computing tasks, Matplotlib for publication-quality visualizations, IPython for interactive execution and sharing of code, and Scikit-Learn for machine learning.

</template>
<template #vi>

Trong hai thập kỷ qua, Python đã vươn lên thành công cụ hàng đầu cho tính toán khoa học, gồm phân tích và trực quan hóa tập dữ liệu lớn. Sức mạnh của Python trong khoa học dữ liệu chủ yếu đến từ hệ sinh thái gói bên thứ ba (third-party package) lớn và năng động: NumPy thao tác dữ liệu mảng đồng nhất (homogeneous array), Pandas thao tác dữ liệu có nhãn, hỗn hợp (heterogeneous and labeled data), SciPy cho tính toán khoa học thông dụng, Matplotlib vẽ đồ thị đạt chất lượng xuất bản, IPython chạy code tương tác và chia sẻ, còn Scikit-Learn phục vụ học máy (machine learning).

</template>
</Parallel>

<CalloutBox type="note" badge="Thuật ngữ · Glossary">

<Parallel compact>
<template #en>

Core terms kept in English throughout this book: **stack**, **package**, **array**, **DataFrame**, **model**, **dataset**, **insight**. Vietnamese is used for verbs and explanations; the English term follows in parentheses on first use.

</template>
<template #vi>

Các thuật ngữ lõi giữ nguyên tiếng Anh trong toàn sách: **stack** (ngăn xếp), **package** (gói), **array** (mảng), **DataFrame** (khung dữ liệu), **model** (mô hình), **dataset** (tập dữ liệu), **insight** (hiểu biết). Động từ và diễn giải dùng tiếng Việt; lần đầu xuất hiện có kèm từ gốc tiếng Anh trong ngoặc.

</template>
</Parallel>

</CalloutBox>

<BiHeading anchor="outline-of-this-book" en="Outline of This Book" vi="Bố cục cuốn sách" />

<Parallel>
<template #en>

Each chapter of this book focuses on a particular package or tool that contributes a fundamental piece of the Python data science story: IPython and Jupyter (Chapter 1) provide the computational environment; NumPy (Chapter 2) provides the `ndarray` object for efficient storage and manipulation of dense data arrays; Pandas (Chapter 3) provides the `DataFrame` object for labeled and columnar data; Matplotlib (Chapter 4) provides flexible data visualizations; and Scikit-Learn (Chapter 5) provides efficient implementations of machine learning algorithms.

</template>
<template #vi>

Mỗi chương tập trung vào một gói hoặc công cụ tạo nên mảnh ghép nền tảng của câu chuyện khoa học dữ liệu Python: IPython và Jupyter (Chương 1) tạo môi trường tính toán; NumPy (Chương 2) cung cấp đối tượng `ndarray` để lưu trữ và thao tác mảng dữ liệu dày đặc (dense array) hiệu quả; Pandas (Chương 3) cung cấp `DataFrame` cho dữ liệu dạng cột có nhãn; Matplotlib (Chương 4) vẽ đồ thị linh hoạt; và Scikit-Learn (Chương 5) cài đặt hiệu quả các thuật toán học máy quan trọng.

</template>
</Parallel>

<BiHeading anchor="installation-considerations" en="Installation Considerations" vi="Lưu ý cài đặt" />

<Parallel>
<template #en>

Though there are various ways to install Python, the one I would suggest for use in data science is the Anaconda distribution, which works similarly whether you use Windows, Linux, or Mac OS X. To get started, download and install the Miniconda package (make sure to choose a version with Python 3), and then install the core packages used in this book:

</template>
<template #vi>

Có nhiều cách cài Python, nhưng cho khoa học dữ liệu tôi khuyên dùng bản phân phối Anaconda, vì cách dùng giống nhau trên Windows, Linux hay Mac OS X. Để bắt đầu, bạn tải và cài gói Miniconda (nhớ chọn bản Python 3), rồi cài các gói lõi dùng trong sách này:

</template>
</Parallel>

<CodeCaption en="Code · Install core packages" vi="Mã lệnh · Cài gói lõi" />

```bash
conda install numpy pandas scikit-learn matplotlib seaborn ipython-notebook
```

<BiHeading anchor="tom-tat-summary" en="Summary" vi="Tóm tắt" />

<Parallel>
<template #en>

- Data science is an interdisciplinary set of skills: statistics, computing, and domain expertise.
- This book assumes basic Python and teaches the data science stack: IPython, NumPy, Pandas, Matplotlib, Scikit-Learn.
- Install via Miniconda/Anaconda with Python 3, then `conda install` the core packages.

</template>
<template #vi>

- Khoa học dữ liệu là bộ kỹ năng liên ngành: thống kê, tin học và kiến thức chuyên ngành.
- Sách mặc định bạn biết Python cơ bản, rồi dạy ngăn xếp khoa học dữ liệu: IPython, NumPy, Pandas, Matplotlib, Scikit-Learn.
- Cài đặt bằng Miniconda/Anaconda bản Python 3, rồi dùng `conda install` để cài các gói lõi.

</template>
</Parallel>
