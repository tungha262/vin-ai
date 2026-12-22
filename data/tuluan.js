/* Tự luận và code: Claude biên soạn. Tự chấm theo barem. */
(() => {
const R = String.raw;
window.BANK_TL = [
{id: 'TL1', t: 'np', type: 'essay', code: true, lv: 3,
 q: R`Viết bằng NumPy hai hàm:<ul><li><code>softmax(z)</code>: nhận mảng <code>z</code> shape <code>(N, K)</code>, trả về xác suất theo từng hàng, <b>ổn định số học</b>.</li><li><code>cross_entropy(z, y)</code>: <code>y</code> là mảng nhãn nguyên shape <code>(N,)</code>; trả về loss trung bình.</li></ul>`,
 model: R`<pre><code>import numpy as np

def softmax(z):
    z = z - z.max(axis=1, keepdims=True)      # ổn định số học
    e = np.exp(z)
    return e / e.sum(axis=1, keepdims=True)

def cross_entropy(z, y):
    p = softmax(z)
    n = z.shape[0]
    return -np.log(p[np.arange(n), y] + 1e-12).mean()</code></pre>
<p>Ý chính: trừ max theo hàng không đổi kết quả nhưng tránh <code>exp</code> tràn số; <code>keepdims=True</code> để broadcast đúng; fancy indexing <code>p[np.arange(n), y]</code> lấy xác suất lớp đúng của từng mẫu; cộng <code>eps</code> tránh <code>log(0)</code>.</p>`,
 rub: [{c: 'Trừ max theo từng hàng trước khi lấy exp', p: 1}, {c: 'Chuẩn hóa theo axis=1 với keepdims (hoặc reshape) đúng', p: 1}, {c: 'Lấy đúng xác suất lớp đúng bằng chỉ số [arange(N), y]', p: 1}, {c: 'Lấy −log và trung bình trên N mẫu', p: 1}, {c: 'Xử lý log(0) bằng eps hoặc dùng log-sum-exp', p: 1}]},

{id: 'TL2', t: 'sql', type: 'essay', code: true, lv: 3,
 q: R`Cho bảng <code>orders(order_id, customer_id, order_date, amount)</code>. Viết truy vấn SQL lấy <b>3 khách hàng có tổng chi tiêu cao nhất trong năm 2026</b>, kèm số đơn và giá trị đơn trung bình của họ. Chỉ tính khách có ít nhất 2 đơn.`,
 model: R`<pre><code>SELECT customer_id,
       SUM(amount)  AS total,
       COUNT(*)     AS n_orders,
       AVG(amount)  AS avg_order
FROM orders
WHERE order_date &gt;= '2026-01-01' AND order_date &lt; '2027-01-01'
GROUP BY customer_id
HAVING COUNT(*) &gt;= 2
ORDER BY total DESC
LIMIT 3;</code></pre>
<p>Lọc năm bằng khoảng nửa mở để dùng được index trên <code>order_date</code> (tránh <code>YEAR(order_date) = 2026</code>). Điều kiện theo hàm gộp đặt ở HAVING. Nếu cần xử lý hòa hạng, dùng <code>DENSE_RANK() OVER (ORDER BY SUM(amount) DESC)</code>.</p>`,
 rub: [{c: 'Lọc đúng năm 2026 trong WHERE', p: 1}, {c: 'GROUP BY customer_id với SUM, COUNT, AVG đúng', p: 1}, {c: 'Điều kiện ≥ 2 đơn đặt ở HAVING', p: 1}, {c: 'ORDER BY tổng giảm dần và LIMIT 3', p: 1}, {c: 'Nêu được lưu ý (index, hòa hạng hoặc NULL)', p: 1}]},

{id: 'TL3', t: 'ops', type: 'essay', lv: 3,
 q: R`<b>Tình huống:</b> Một chuỗi bán lẻ muốn xây chatbot trả lời câu hỏi của nhân viên cửa hàng về hơn 2.000 trang quy trình nội bộ (đổi trả, bảo hành, khuyến mãi thay đổi hằng tuần). Hãy đề xuất giải pháp kỹ thuật, cách đánh giá chất lượng, và các rủi ro cần kiểm soát.`,
 model: R`<h4>1. Giải pháp: RAG thay vì fine-tune</h4><p>Quy trình thay đổi hằng tuần và cần dẫn nguồn, nên dùng RAG: tách tài liệu theo cấu trúc (mục, tiêu đề) với overlap, embedding, lưu vector DB kèm metadata (ngày hiệu lực, phòng ban). Truy xuất hybrid (BM25 cho mã chương trình khuyến mãi + vector), rerank top 20, đưa 3–5 đoạn vào prompt. Yêu cầu trả lời kèm trích dẫn, nói "không tìm thấy" khi thiếu thông tin. Pipeline cập nhật tài liệu tự động khi có bản mới, ưu tiên bản còn hiệu lực.</p><h4>2. Đánh giá</h4><ul><li>Bộ golden set khoảng 200 câu hỏi thật từ nhân viên, có đáp án và nguồn.</li><li>Truy xuất: recall@5, MRR. Sinh: faithfulness, độ chính xác câu trả lời, tỉ lệ trả lời "không biết" đúng lúc.</li><li>Online: tỉ lệ câu hỏi được giải quyết không cần gọi hotline, đánh giá hữu ích, độ trễ p95.</li><li>Eval gate trong CI khi đổi prompt, mô hình hoặc cách chunk.</li></ul><h4>3. Rủi ro và kiểm soát</h4><ul><li>Bịa thông tin chính sách → bắt buộc trích dẫn, temperature thấp, kiểm tra faithfulness.</li><li>Tài liệu cũ lẫn tài liệu mới → metadata hiệu lực, lọc theo ngày.</li><li>Phân quyền: nhân viên chỉ truy cập tài liệu được phép.</li><li>Prompt injection qua tài liệu, rò rỉ dữ liệu → coi nội dung là dữ liệu, không cấp tool có quyền ghi.</li><li>Chi phí → cache câu hỏi phổ biến, model nhỏ cho câu dễ.</li></ul>`,
 rub: [{c: 'Chọn RAG và giải thích vì sao (dữ liệu thay đổi, cần trích dẫn)', p: 2}, {c: 'Mô tả pipeline: chunking, embedding, truy xuất (hybrid/rerank), cập nhật tài liệu', p: 2}, {c: 'Đánh giá có cả chỉ số truy xuất, chỉ số sinh (faithfulness) và chỉ số kinh doanh', p: 2}, {c: 'Nêu ít nhất 3 rủi ro cụ thể kèm biện pháp', p: 2}, {c: 'Trình bày mạch lạc, có ưu tiên', p: 2}]},

{id: 'TL4', t: 'ethics', type: 'essay', lv: 3,
 q: R`<b>Tình huống:</b> Công ty bạn dùng mô hình AI sàng lọc CV. Sau 3 tháng, bộ phận nhân sự nhận thấy tỉ lệ ứng viên nữ qua vòng sàng lọc chỉ bằng khoảng 60% tỉ lệ của nam, dù mô hình không dùng cột giới tính. Bạn là kỹ sư AI phụ trách. Hãy phân tích nguyên nhân có thể và đề xuất hành động.`,
 model: R`<h4>1. Đánh giá mức độ</h4><p>Tỉ lệ chọn nữ/nam ≈ 0,6 &lt; 0,8 (quy tắc 4/5): dấu hiệu tác động bất lợi cần xử lý ngay. Sàng lọc CV là ứng dụng rủi ro cao (EU AI Act) nên cần giám sát con người và tài liệu hóa.</p><h4>2. Nguyên nhân có thể</h4><ul><li>Nhãn lịch sử thiên lệch: mô hình học từ quyết định tuyển dụng trong quá khứ.</li><li>Đặc trưng proxy: tên trường, câu lạc bộ, khoảng nghỉ việc (nghỉ sinh), từ ngữ trong CV.</li><li>Dữ liệu huấn luyện ít mẫu nữ ở một số vị trí.</li></ul><h4>3. Hành động</h4><ol><li>Ngắn hạn: báo cáo minh bạch với quản lý và nhân sự; tạm thời cho người xem xét lại các hồ sơ bị loại gần ngưỡng.</li><li>Phân tích: đo tỉ lệ chọn và TPR theo nhóm, dùng SHAP tìm đặc trưng gây chênh lệch.</li><li>Khắc phục: loại hoặc biến đổi đặc trưng proxy, cân bằng lại dữ liệu, điều chỉnh ngưỡng theo tiêu chí công bằng đã thống nhất, huấn luyện lại.</li><li>Lâu dài: giám sát chỉ số công bằng định kỳ, kiểm toán độc lập, quy trình khiếu nại, AI chỉ hỗ trợ, con người quyết định.</li></ol>`,
 rub: [{c: 'Nhận định đúng mức độ (quy tắc 4/5 hoặc tương đương) và tính rủi ro cao', p: 2}, {c: 'Giải thích proxy và nhãn lịch sử thiên lệch', p: 2}, {c: 'Hành động ngắn hạn có trách nhiệm (minh bạch, con người xem xét)', p: 2}, {c: 'Biện pháp kỹ thuật cụ thể (đo theo nhóm, SHAP, xử lý dữ liệu/ngưỡng)', p: 2}, {c: 'Giám sát lâu dài và cơ chế khiếu nại', p: 2}]},

{id: 'TL5', t: 'quant', type: 'essay', lv: 3,
 q: R`Một ngân hàng cân nhắc dùng chatbot LLM trả lời câu hỏi thường gặp. Dữ liệu: 30.000 hội thoại/ngày, mỗi hội thoại trung bình 2.000 token vào và 400 token ra; giá API 3 USD/1 triệu token vào và 15 USD/1 triệu token ra. Hiện có 20 nhân viên tổng đài, chi phí mỗi người 800 USD/tháng; dự kiến chatbot xử lý được 60% hội thoại. Hãy tính chi phí API mỗi tháng (30 ngày), ước tính lợi ích, và đề xuất 3 cách giảm chi phí.`,
 model: R`<h4>1. Chi phí API</h4><ul><li>Token vào/ngày: $30.000 \times 2.000 = 6\cdot10^7$ → $60 \times 3 = 180$ USD.</li><li>Token ra/ngày: $30.000 \times 400 = 1{,}2\cdot10^7$ → $12 \times 15 = 180$ USD.</li><li>Tổng 360 USD/ngày → <b>10.800 USD/tháng</b>.</li></ul><h4>2. Lợi ích</h4><p>Chatbot xử lý 60% → giảm khoảng 12 nhân viên × 800 = 9.600 USD/tháng. Chi phí API (10.800) <b>vượt</b> lợi ích trực tiếp nếu gửi mọi hội thoại cho LLM với cấu hình hiện tại → chưa hiệu quả, cần tối ưu (lợi ích gián tiếp như phục vụ 24/7, thời gian chờ ngắn cũng nên tính).</p><h4>3. Giảm chi phí</h4><ol><li>Cache câu trả lời cho câu hỏi phổ biến (FAQ chiếm phần lớn) và prompt caching cho phần system prompt và tài liệu lặp lại.</li><li>Routing: model nhỏ, rẻ cho câu đơn giản; model lớn cho câu khó.</li><li>Rút gọn ngữ cảnh: giảm số đoạn RAG, tóm tắt lịch sử hội thoại; giới hạn độ dài trả lời.</li></ol><p>Ví dụ: giảm 50% token vào và 30% token ra → $90 + 126 = 216$ USD/ngày ≈ 6.480 USD/tháng, khi đó có lãi so với 9.600 USD.</p>`,
 rub: [{c: 'Tính đúng chi phí token vào và ra mỗi ngày', p: 2}, {c: 'Quy đổi đúng ra tháng (≈ 10.800 USD)', p: 2}, {c: 'Tính lợi ích và so sánh, nhận ra chưa có lãi ở cấu hình hiện tại', p: 2}, {c: 'Đề xuất 3 cách giảm chi phí hợp lý', p: 2}, {c: 'Có định lượng tác động của tối ưu hoặc lợi ích gián tiếp', p: 2}]},

{id: 'TL6', t: 'behav', type: 'essay', lv: 2,
 q: R`<b>Tình huống:</b> Hai ngày trước buổi demo với khách hàng, bạn phát hiện mô hình của nhóm hoạt động kém hẳn trên dữ liệu thực tế của khách (độ chính xác 65% thay vì 90% như báo cáo). Trưởng nhóm đang đi công tác. Bạn sẽ làm gì? Trình bày ngắn gọn các bước và lý do.`,
 model: R`<ol><li><b>Xác minh nhanh</b> (vài giờ): kiểm tra lỗi pipeline (tiền xử lý, định dạng, phiên bản mô hình), so sánh phân phối dữ liệu khách với dữ liệu huấn luyện để biết là bug hay drift.</li><li><b>Báo ngay cho trưởng nhóm</b> qua kênh nhanh nhất, kèm số liệu, nguyên nhân sơ bộ và các phương án; không chờ đến khi gặp.</li><li><b>Đề xuất phương án cho buổi demo</b>: sửa nếu là bug; nếu là drift, trình bày trung thực kết quả trên dữ liệu khách, giải thích nguyên nhân và kế hoạch cải thiện (thu thêm dữ liệu, fine-tune), hoặc đề nghị lùi demo.</li><li><b>Không</b> chọn dữ liệu đẹp để che giấu: mất uy tín khi triển khai thật.</li><li>Sau đó: bổ sung bước kiểm tra trên dữ liệu khách vào quy trình.</li></ol><p>Lý do: trung thực và minh bạch giữ niềm tin lâu dài; hành động chủ động, có dữ liệu và có phương án giúp người quyết định chọn nhanh.</p>`,
 rub: [{c: 'Xác minh nguyên nhân trước (bug hay drift)', p: 2}, {c: 'Báo ngay cho trưởng nhóm, không chờ', p: 2}, {c: 'Đưa phương án cụ thể cho buổi demo', p: 2}, {c: 'Khẳng định trung thực, không che giấu', p: 2}, {c: 'Rút kinh nghiệm về quy trình', p: 2}]}
];
})();
