---
title: "Chapter 1: IPython Beyond Normal Python"
description: "Chương 1: IPython, Jupyter Notebook, trợ giúp, lệnh ma thuật, gỡ lỗi và đo hiệu năng"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mở đầu · Lời nói đầu</span><span class=\"nav-en\">Intro · Preface</span></span>"
  link: "/ch00/preface"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 2 · NumPy</span><span class=\"nav-en\">Chapter 2 · NumPy</span></span>"
  link: "/ch02/numpy"
---

<BiHeading :level="1" anchor="chapter-1-ipython-beyond-normal-python" en="Chapter 1: IPython: Beyond Normal Python" vi="Chương 1: IPython — Vượt xa Python thường" />

<Parallel>
<template #en>

There are many options for development environments for Python, and I'm often asked which one I use in my own work. My preferred environment is IPython plus a text editor. IPython (short for Interactive Python) was started in 2001 by Fernando Perez as an enhanced Python interpreter, and has since grown into a project aiming to provide "Tools for the entire lifecycle of research computing." If Python is the engine of our data science task, you might think of IPython as the interactive control panel.

</template>
<template #vi>

Có nhiều môi trường phát triển (development environment) cho Python, và tôi thường được hỏi mình dùng môi trường nào. Tôi chuộng IPython kèm một trình soạn thảo văn bản. IPython (viết tắt của Interactive Python, Python tương tác) do Fernando Perez khởi xướng năm 2001 như một trình thông dịch Python tăng cường, rồi phát triển thành dự án hướng tới "công cụ cho toàn bộ vòng đời tính toán nghiên cứu". Nếu Python là động cơ của tác vụ khoa học dữ liệu, bạn có thể xem IPython như bảng điều khiển tương tác.

</template>
</Parallel>

<Parallel>
<template #en>

As well as being a useful interactive interface to Python, IPython also provides a number of useful syntactic additions to the language. In addition, IPython is closely tied with the Jupyter project, which provides a browser-based notebook that is useful for development, collaboration, sharing, and even publication of data science results.

</template>
<template #vi>

Bên cạnh giao diện tương tác hữu ích cho Python, IPython còn bổ sung nhiều cú pháp tiện lợi cho ngôn ngữ. IPython cũng gắn chặt với dự án Jupyter, vốn cung cấp notebook chạy trên trình duyệt, hữu ích cho phát triển, cộng tác, chia sẻ, thậm chí xuất bản kết quả khoa học dữ liệu.

</template>
</Parallel>

<BiHeading anchor="shell-or-notebook" en="Shell or Notebook?" vi="Dùng Shell hay Notebook?" />

<Parallel>
<template #en>

There are two primary means of using IPython that we'll discuss in this chapter: the IPython shell and the Jupyter notebook. The bulk of the material in this chapter is relevant to both, and the examples will switch between them depending on what is most convenient.

</template>
<template #vi>

Chương này bàn hai cách dùng IPython chính: IPython shell và Jupyter notebook. Phần lớn nội dung áp dụng cho cả hai, ví dụ sẽ chuyển qua lại tùy cách nào tiện nhất.

</template>
</Parallel>

<Parallel>
<template #en>

Start by launching the IPython interpreter by typing `ipython` on the command line. Once you do this, you should see a prompt like `In [1]:`. With that, you're ready to follow along. To start the notebook kernel and server, run the shared command below:

</template>
<template #vi>

Bạn khởi động trình thông dịch IPython bằng cách gõ `ipython` trên dòng lệnh. Khi thấy dấu nhắc `In [1]:` là đã sẵn sàng làm theo. Để khởi động nhân (kernel) và máy chủ notebook, bạn chạy lệnh dùng chung dưới đây. Tên lệnh giữ nguyên tiếng Anh; "kernel" hiểu là tiến trình Python đứng sau notebook.

</template>
</Parallel>

<CodeCaption en="Code · Start the notebook" vi="Mã lệnh · Khởi động notebook" />

```
$ jupyter notebook
```

<BiHeading anchor="help-and-documentation-in-ipython" en="Help and Documentation in IPython" vi="Trợ giúp và tài liệu trong IPython" />

<Parallel>
<template #en>

If you read no other section in this chapter, read this one: I find the tools discussed here to be the most transformative contributions of IPython to my daily workflow. One of the most useful functions of IPython/Jupyter is to shorten the gap between the user and the documentation that will help them do their work effectively.

</template>
<template #vi>

Nếu chỉ đọc một mục trong chương này, hãy đọc mục này: đây là những công cụ của IPython thay đổi rõ rệt nhất quy trình làm việc hằng ngày của tôi. Một trong những chức năng hữu ích nhất của IPython/Jupyter là rút ngắn khoảng cách giữa người dùng và tài liệu (documentation) giúp họ làm việc hiệu quả.

</template>
</Parallel>

<CalloutBox type="example" badge="Ví dụ · Example">

<Parallel compact>
<template #en>

Use `?` for documentation, `??` for source code, and the Tab key for autocompletion.

</template>
<template #vi>

Dùng `?` để xem tài liệu (documentation), `??` để xem mã nguồn (source code), và phím Tab để tự hoàn thiện (autocompletion).

</template>
</Parallel>

<CodeCaption en="Code · Get help with ?" vi="Mã lệnh · Xem trợ giúp với ?" />

```
In [2]: len?
Type: builtin_function_or_method
Docstring: len(object) -> integer
    Return the number of items of a sequence or mapping.
```

</CalloutBox>

<BiHeading anchor="ipython-magic-commands" en="IPython Magic Commands" vi="Lệnh ma thuật (magic command) của IPython" />

<Parallel>
<template #en>

IPython provides "magic commands" prefixed with `%` (line magics) or `%%` (cell magics): `%paste` and `%cpaste` for pasting code blocks, `%run` for running external scripts, `%timeit` and `%time` for timing snippets, `%prun` for profiling scripts, and `%xmode`, `%debug` for exceptions and debugging. Shell commands can be run with `!`, and values passed to and from the shell with `{var}`.

</template>
<template #vi>

IPython cung cấp "lệnh ma thuật" (magic command) bắt đầu bằng `%` (magic theo dòng) hoặc `%%` (magic theo ô): `%paste` và `%cpaste` để dán khối code, `%run` để chạy script ngoài, `%timeit` và `%time` để đo thời gian đoạn code, `%prun` để lập hồ sơ hiệu năng (profiling), cùng `%xmode`, `%debug` cho ngoại lệ và gỡ lỗi (debugging). Lệnh shell chạy bằng `!`, còn truyền giá trị ra vào shell dùng `{var}`.

</template>
</Parallel>

<figure id="fig-1-1" data-figs="1.1">
  <img src="/figs/ch00/image_000007_c51cd12011fa7350e9af37ddfa834d5b4bdd9abb6b9c217b6cfabd80b0d15b0e.png" alt="Fig. 1.1 IPython shell illustration" />
  <figcaption><strong>Fig. 1.1</strong> IPython shell and notebook environment.<br><strong>Hình 1.1</strong> Môi trường IPython shell và notebook (ảnh gốc tiếng Anh, bản Việt hóa đang thực hiện).</figcaption>
</figure>

<Parallel>
<template #en>

Full translation of every subsection (tab completion, keyboard shortcuts, history, shell integration, debugging, profiling) continues in this page structure. Code identifiers such as `%timeit`, `%run`, `In`, `Out`, and shell commands stay in English.

</template>
<template #vi>

Bản dịch đầy đủ từng tiểu mục (tự hoàn thiện bằng Tab, phím tắt, lịch sử vào/ra, tích hợp shell, gỡ lỗi, đo hiệu năng) sẽ nối tiếp theo đúng cấu trúc trang này. Các định danh code như `%timeit`, `%run`, `In`, `Out` và lệnh shell giữ nguyên tiếng Anh.

</template>
</Parallel>

<BiHeading anchor="tom-tat-chuong-chapter-summary" en="Chapter Summary" vi="Tóm tắt chương" />

<Parallel>
<template #en>

- Use IPython shell plus Jupyter notebook as the interactive control panel for data science.
- Master `?`, `??`, and Tab completion before anything else.
- Use magic commands (`%run`, `%timeit`, `%prun`, `%debug`) and `!shell` integration for faster iterative work.
- Profile before optimizing: `%timeit` for snippets, `%prun`/`%lprun`/`%memit` for scripts and memory.

</template>
<template #vi>

- Dùng IPython shell cùng Jupyter notebook như bảng điều khiển tương tác cho khoa học dữ liệu.
- Nắm vững `?`, `??` và tự hoàn thiện bằng Tab trước mọi thứ khác.
- Dùng lệnh ma thuật (`%run`, `%timeit`, `%prun`, `%debug`) và tích hợp `!shell` để lặp nhanh hơn.
- Đo rồi mới tối ưu: `%timeit` cho đoạn ngắn, `%prun`/`%lprun`/`%memit` cho script và bộ nhớ.

</template>
</Parallel>
