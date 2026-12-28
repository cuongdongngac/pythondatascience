# Quy tắc dịch lai tài liệu AI Agent (`translate.md`)

**Nguyên tắc lõi:** Danh từ/thuật ngữ kỹ thuật lõi giữ nguyên tiếng Anh để chuẩn nghĩa; động từ, cấu trúc câu và khái niệm phổ thông Việt hóa để đọc mượt.

---

## 1. Ba nhóm xử lý thuật ngữ

| Nhóm xử lý | Cách nhận diện | Quy tắc áp dụng | Ví dụ |
| :--- | :--- | :--- | :--- |
| **Giữ nguyên tiếng Anh** | Thuật ngữ lõi ngành AI/kỹ thuật, đã phổ biến nguyên gốc trong giới làm sản phẩm và khó dịch gọn mà không mất nghĩa. | Giữ chữ thường (trừ từ viết tắt như `LLM`, `API`, `RAG`), không thêm từ đệm lặp nghĩa. | `agent`, `chatbot`, `model`, `tool`, `prompt`, `workflow`, `fallback`, `dashboard` |
| **Mở ngoặc lần đầu** | Khái niệm thiết kế hoặc vận hành hệ thống có nghĩa chuyên biệt; có cụm tiếng Việt khá sát nhưng độc giả vẫn cần đối chiếu từ gốc. | Lần xuất hiện đầu trong chương/sách viết **nghĩa Việt (từ gốc tiếng Anh)**; các lần sau chỉ dùng một dạng thống nhất. | *lớp kiểm soát (guardrail)*, *trường hợp biên (edge case)*, *ảo giác (hallucination)* |
| **Dịch hẳn sang tiếng Việt** | Từ giao tiếp thường ngày, động từ hành động, cấu trúc chương mục và danh từ trừu tượng đã có từ Việt gọn, rõ. | Dịch tự nhiên theo ngữ cảnh, tránh bám nghĩa đen gây sượng câu. | `Chapter` → Chương, `build` → xây dựng, `scope` → phạm vi, `myths` → lầm tưởng |

---

## 2. Bảng thuật ngữ tra nhanh (Chương 1–2 và các chương sau)

| Thuật ngữ gốc | Nhóm | Bản dùng thống nhất | Ghi chú áp dụng |
| :--- | :--- | :--- | :--- |
| `agent` | Giữ nguyên | `agent` | Không dịch *tác nhân AI*; khi cần làm rõ số nhiều viết *các agent* hoặc *dự án agent*. |
| `chatbot` | Giữ nguyên | `chatbot` | Quen thuộc, ngắn gọn hơn *trình trò chuyện*. |
| `model` / `LLM` | Giữ nguyên | `model` / `LLM` | Dùng `model` cho câu ngắn gọn đời thường; khi nhấn về bản chất kiến trúc thì dùng *mô hình ngôn ngữ lớn (LLM)* lần đầu. |
| `tool` / `tool call` | Giữ nguyên | `tool` / `tool call` | Có thể linh hoạt *gọi tool* ở câu hành động. |
| `prompt` / `context` | Giữ / Mở ngoặc | `prompt` / *ngữ cảnh (context)* | `prompt` giữ nguyên; `context` dịch *ngữ cảnh*, giữ nguyên trong cụm kỹ thuật như `context window`. |
| `workflow` / `pipeline` | Giữ nguyên | `workflow` / `pipeline` | Dễ liên hệ với sơ đồ thiết kế hệ thống và tài liệu gốc. |
| `fallback` / `retry` | Giữ / Mở ngoặc | `fallback` / *cơ chế thử lại (retry)* | `fallback` giữ nguyên vì khó dịch ngắn (phương án dự phòng khi lỗi). |
| `token` / `latency` | Giữ / Mở ngoặc | `token` / *độ trễ (latency)* | `token` giữ nguyên; *độ trễ* đã đủ rõ sau lần mở ngoặc đầu. |
| `guardrail(s)` / `control layer` | Mở ngoặc | *hàng rào kiểm soát (guardrail)* / *lớp kiểm soát* | Chốt một cụm thống nhất trong suốt sách; nếu tác giả tách riêng 2 khái niệm thì giữ phân biệt. |
| `outcome` vs `output` | Mở ngoặc* | *kết quả đầu ra (outcome)* / *đầu ra kỹ thuật (output)* | Nếu sách chỉ dùng `outcome` chung thì dịch hẳn *kết quả đầu ra*; nếu đặt cạnh `output` để đối chiếu thì **bắt buộc mở ngoặc cả hai** lần đầu. |
| `human-in-the-loop (HITL)` | Mở ngoặc | *có người duyệt trong vòng lặp (human-in-the-loop)* | Các lần sau viết gọn là *bước con người duyệt* hoặc `HITL`. |
| `eval` / `evaluation` | Mở ngoặc | *kiểm thử đánh giá (eval)* | Các lần sau dùng `eval` khi chỉ bộ test tự động, hoặc *đánh giá* khi nói chung. |
| `hallucination` | Mở ngoặc | *ảo giác (hallucination)* | Sau đó dùng *ảo giác* hoặc *bịa thông tin* tùy giọng văn. |
| `edge case` / `failure mode` | Mở ngoặc | *trường hợp biên (edge case)* / *kịch bản lỗi (failure mode)* | Hai khái niệm rất hay lặp trong chương thiết kế hệ thống. |
| `deterministic` | Mở ngoặc | *tất định (deterministic)* | Có thể chú giải nhẹ lần đầu là *chạy ra kết quả giống nhau theo quy luật cố định*. |
| `observability` / `audit log` | Mở ngoặc | *khả năng quan sát hệ thống (observability)* / *nhật ký truy vết (audit log)* | Sau lần đầu có thể viết *giám sát hệ thống* và *nhật ký truy vết*. |
| `escalation` / `handoff` | Mở ngoặc | *chuyển cấp xử lý (escalation)* / *bàn giao cho người (handoff)* | Gọn và sát nghiệp vụ vận hành. |
| `autonomy` | Dịch hẳn | *tính tự chủ* | Đủ rõ nghĩa, không cần giữ tiếng Anh. |
| `mental model` | Dịch hẳn | *mô hình tư duy* | Cụm tiếng Việt chuẩn và dễ đọc. |
| `constraint` / `scope` | Dịch hẳn | *ràng buộc* / *phạm vi* | Dịch thẳng để câu không bị nặng từ ngoại. |
| `Chapter`, `build`, `ship` | Dịch hẳn | *Chương*, *xây dựng*, *đưa vào vận hành* | Riêng `deploy` dùng *triển khai*. |

---

## 3. Bốn mẹo nhỏ khi biên tập để không trượt về “dịch bồi”

* **Không ghép từ lặp nghĩa:** Viết *một dự án agent*, tránh *một dự án tác nhân agent*.
* **Ưu tiên động từ tiếng Việt thuần:** Kể cả khi giữ danh từ tiếng Anh, hãy giữ động từ mượt (*xây dựng workflow*, *kiểm soát tool*, *định nghĩa state*), tránh *build một workflow* hay *trigger cái tool*.
* **Chú ý ẩn dụ văn hóa/marketing của tác giả tiếng Anh:** Những từ như `myths` (*lầm tưởng*, không phải *huyền thoại*), `personality upgrade` (*nâng cấp mang tính nhân hóa*, không phải *nâng cấp nhân cách*), `silver bullet` (*đũa thần / giải pháp vạn năng*) cần dịch thoát theo nghĩa bóng tiếng Việt.
* **Khóa danh sách ở đầu mỗi phiên làm việc:** Mỗi khi dịch chương mới, chốt luôn các từ mới phát sinh vào bảng trên để tránh tình trạng Chương 2 gọi là *lớp kiểm soát*, đến Chương 5 lại thành *tầng kiểm duyệt*.

---

## 4. Thuật ngữ mới phát sinh (Cập nhật theo từng chương)

| Chương | Thuật ngữ gốc | Nhóm | Bản dùng thống nhất | Ghi chú áp dụng |
| :--- | :--- | :--- | :--- | :--- |
| | | | | |