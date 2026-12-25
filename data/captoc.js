/* Bộ ôn cấp tốc 40 câu. Claude biên soạn.
   ct: công thức / quy tắc, lt: lý thuyết, g: giải từng bước. */
(() => {
const R = String.raw;
const Q = [
/* ================= MODULE C ================= */
{id: 'CT01', t: 'ml', lv: 2, type: 'num',
 q: R`Mô hình phát hiện khách sắp rời bỏ có kết quả: TP = 45, FP = 15, FN = 30, TN = 910. Tính <b>Recall</b>.`,
 ans: 0.6, tol: 0.001,
 k: R`Recall $= 45/(45+30) = 0{,}6$: bắt được 60% khách thật sự rời bỏ.`,
 ct: R`$$\text{Recall} = \frac{TP}{TP+FN} \qquad \text{Precision} = \frac{TP}{TP+FP} \qquad F_1 = \frac{2TP}{2TP+FP+FN}$$`,
 lt: R`<ul><li><b>Recall</b>: trong các ca <b>thực tế dương</b>, bắt được bao nhiêu. Phạt bỏ sót (FN).</li><li><b>Precision</b>: trong các ca <b>dự đoán dương</b>, đúng bao nhiêu. Phạt báo nhầm (FP).</li><li>Accuracy ở đây là 95,5% nhưng vẫn bỏ sót 40% khách rời bỏ: dữ liệu lệch lớp thì đừng tin Accuracy.</li></ul>`,
 g: R`<ol><li>Số ca thực tế dương: $TP + FN = 45 + 30 = 75$.</li><li>Recall $= 45/75 = 0{,}6$.</li><li>Tính thêm: Precision $= 45/60 = 0{,}75$; $F_1 = 90/135 \approx 0{,}667$.</li></ol>`},

{id: 'CT02', t: 'ml', lv: 2,
 q: R`Mô hình chống gian lận đang dùng ngưỡng 0,5 và có Recall 60%. Công ty muốn bắt được nhiều gian lận hơn mà <b>không huấn luyện lại</b>. Nên làm gì và chấp nhận điều gì?`,
 o: [R`Hạ ngưỡng xuống, ví dụ 0,3; Recall tăng, Precision thường giảm`, R`Tăng ngưỡng lên 0,8; cả Recall và Precision cùng tăng`, R`Hạ ngưỡng xuống; ROC-AUC của mô hình sẽ tăng`, R`Giữ ngưỡng; chỉ có thể tăng Recall bằng cách thêm dữ liệu`], a: 0,
 w: [null, R`Tăng ngưỡng thì chỉ báo khi rất chắc, nên bỏ sót nhiều hơn.`, R`AUC tính trên mọi ngưỡng nên không đổi khi chọn ngưỡng khác.`, R`Đổi ngưỡng là cách nhanh nhất, không cần dữ liệu mới.`],
 k: R`Ngưỡng thấp hơn thì nhiều giao dịch bị gắn cờ hơn: bớt bỏ sót, thêm báo nhầm.`,
 ct: R`$$\hat y = 1 \iff p \ge \text{ngưỡng}$$<p>Ngưỡng ↓ ⇒ TP ↑, FP ↑, FN ↓ ⇒ Recall ↑, Precision thường ↓.</p>`,
 lt: R`<ul><li>Bỏ sót đắt (gian lận, bệnh hiểm nghèo) → ưu tiên Recall.</li><li>Báo nhầm đắt (khóa nhầm thẻ, lọc nhầm thư) → ưu tiên Precision.</li><li>Chọn ngưỡng theo chi phí của FP và FN, đo trên tập validation.</li></ul>`,
 g: R`<ol><li>Mục tiêu "bắt được nhiều hơn" = giảm FN = tăng Recall.</li><li>Không huấn luyện lại nên chỉ còn cách đổi ngưỡng.</li><li>Hạ ngưỡng giảm FN nhưng tăng FP, nên phải chuẩn bị người kiểm tra thêm các ca bị gắn cờ.</li></ol>`},

{id: 'CT03', t: 'ml', lv: 3, type: 'num',
 q: R`Mô hình chấm điểm 2 mẫu <b>dương</b>: 0,9 và 0,4; 3 mẫu <b>âm</b>: 0,6; 0,3; 0,2. Tính <b>ROC-AUC</b> (làm tròn 3 chữ số).`,
 ans: 0.833, tol: 0.002,
 k: R`Có $2\times3 = 6$ cặp (dương, âm), 5 cặp xếp đúng thứ tự: $AUC = 5/6 \approx 0{,}833$.`,
 ct: R`$$AUC = \frac{\text{số cặp xếp đúng}}{\text{số dương}\times\text{số âm}}$$<p>Đây là xác suất một mẫu dương ngẫu nhiên có điểm cao hơn một mẫu âm ngẫu nhiên. Cặp bằng điểm tính 0,5.</p>`,
 lt: R`<ul><li>Đường ROC vẽ $TPR = \frac{TP}{TP+FN}$ theo $FPR = \frac{FP}{FP+TN}$ khi quét mọi ngưỡng; AUC là diện tích bên dưới.</li><li>0,5 = đoán bừa, 1 = xếp hạng hoàn hảo, dưới 0,5 = xếp ngược.</li><li>Khi lớp dương rất hiếm, xem thêm PR-AUC.</li></ul>`,
 g: R`<ol><li>Mẫu dương 0,9 lớn hơn cả 0,6; 0,3; 0,2 → 3 cặp đúng.</li><li>Mẫu dương 0,4 lớn hơn 0,3 và 0,2, nhỏ hơn 0,6 → 2 cặp đúng.</li><li>Tổng $5/6 \approx 0{,}833$.</li></ol>`},

{id: 'CT04', t: 'ml', lv: 2, type: 'num',
 q: R`SVM tuyến tính tìm được $w = (3, 4)$, $b = -2$. <b>Độ rộng lề</b> (khoảng cách giữa hai siêu phẳng $w\cdot x + b = \pm1$) bằng bao nhiêu?`,
 ans: 0.4, tol: 0.001,
 k: R`Lề $= 2/\|w\| = 2/5 = 0{,}4$. Hệ số $b$ không ảnh hưởng độ rộng lề.`,
 ct: R`$$\text{Lề} = \frac{2}{\|w\|}, \qquad \min_{w,b,\xi}\ \tfrac12\|w\|^2 + C\sum_i \xi_i$$<p>với điều kiện $y_i(w\cdot x_i+b)\ge 1-\xi_i$ và $\xi_i\ge0$.</p>`,
 lt: R`<ul><li>SVM tìm siêu phẳng có lề <b>lớn nhất</b>, tức là $\|w\|$ nhỏ nhất.</li><li><b>Hard-margin</b>: không cho điểm nào vi phạm, chỉ dùng khi dữ liệu tách được tuyến tính.</li><li><b>Soft-margin</b>: cho vi phạm $\xi_i$ và phạt bằng $C$. $C$ lớn → lề hẹp, dễ overfit; $C$ nhỏ → lề rộng, chịu nhiễu tốt.</li><li>Chỉ các <b>support vector</b> (nằm trên hoặc trong lề) quyết định siêu phẳng.</li></ul>`,
 g: R`<ol><li>$\|w\| = \sqrt{3^2+4^2} = 5$.</li><li>Lề $= 2/5 = 0{,}4$. Khoảng cách từ siêu phẳng tới mỗi mép là $1/5 = 0{,}2$.</li></ol>`},

{id: 'CT05', t: 'ml', lv: 2,
 q: R`Mô hình nhận dạng ảnh có lỗi train 22%, lỗi validation 23%, trong khi con người chỉ sai 3%. Việc nào nên làm <b>trước</b>?`,
 o: [R`Thu thập thêm thật nhiều dữ liệu cùng loại`, R`Tăng dropout và L2`, R`Dùng mô hình mạnh hơn, huấn luyện lâu hơn hoặc giảm điều hòa`, R`Dừng huấn luyện sớm hơn`], a: 2,
 w: [R`Lỗi train đã cao, thêm dữ liệu cùng loại không giúp mô hình học được nhiều hơn.`, R`Điều hòa mạnh hơn làm underfit nặng thêm.`, null, R`Mô hình còn chưa học đủ, dừng sớm càng tệ.`],
 k: R`Lỗi train cao và gần bằng lỗi validation là <b>underfitting</b> (bias cao).`,
 ct: R`$$\text{Bias} \approx \text{lỗi train} - \text{lỗi con người}, \qquad \text{Variance} \approx \text{lỗi val} - \text{lỗi train}$$`,
 lt: R`<div class="tw"><table><tr><th></th><th>Underfit (bias cao)</th><th>Overfit (variance cao)</th></tr><tr><td>Dấu hiệu</td><td>train kém, val kém</td><td>train tốt, val kém</td></tr><tr><td>Cách chữa</td><td>mô hình mạnh hơn, thêm đặc trưng, train lâu hơn, giảm điều hòa</td><td>thêm dữ liệu, augmentation, L1/L2, dropout, early stopping</td></tr></table></div>`,
 g: R`<ol><li>Bias $\approx 22 - 3 = 19\%$, rất lớn.</li><li>Variance $\approx 23 - 22 = 1\%$, nhỏ.</li><li>Vấn đề chính là bias, nên tăng năng lực mô hình.</li></ol>`},

{id: 'CT06', t: 'calc', lv: 3, type: 'num', m: 'C',
 q: R`Adam với $\beta_1 = 0{,}9$, khởi tạo $m_0 = 0$. Bước đầu tiên gradient $g_1 = 2$. Giá trị mômen bậc một <b>đã hiệu chỉnh bias</b> $\hat m_1$ là bao nhiêu?`,
 ans: 2, tol: 0.001,
 k: R`$m_1 = 0{,}1\cdot 2 = 0{,}2$; $\hat m_1 = 0{,}2/(1-0{,}9) = 2$, đúng bằng gradient thật.`,
 ct: R`$$m_t = \beta_1 m_{t-1} + (1-\beta_1)g_t, \qquad v_t = \beta_2 v_{t-1} + (1-\beta_2)g_t^2$$$$\hat m_t = \frac{m_t}{1-\beta_1^t}, \quad \hat v_t = \frac{v_t}{1-\beta_2^t}, \quad w_t = w_{t-1} - \eta\,\frac{\hat m_t}{\sqrt{\hat v_t}+\epsilon}$$`,
 lt: R`<ul><li>Adam = <b>Momentum</b> ($m_t$: hướng đi trung bình) + <b>RMSProp</b> ($v_t$: chỉnh bước riêng cho từng tham số).</li><li>Vì $m_0 = v_0 = 0$ nên những bước đầu bị kéo về 0; phép chia cho $1-\beta^t$ sửa lại điều đó.</li><li>Mặc định: $\eta = 0{,}001$, $\beta_1 = 0{,}9$, $\beta_2 = 0{,}999$. Adam là phương pháp bậc một, không tính Hessian.</li></ul>`,
 g: R`<ol><li>$m_1 = 0{,}9\cdot 0 + 0{,}1\cdot 2 = 0{,}2$.</li><li>$\hat m_1 = 0{,}2/(1-0{,}9^1) = 0{,}2/0{,}1 = 2$.</li></ol>`},

{id: 'CT07', t: 'dl', lv: 3,
 q: R`Ảnh $64\times64\times3$ qua lớp Conv2D có 32 bộ lọc $5\times5$, stride 2, padding 2, có bias. Kích thước đầu ra và số tham số là?`,
 o: [R`$32\times32\times32$ và 2.432 tham số`, R`$32\times32\times32$ và 832 tham số`, R`$64\times64\times32$ và 2.432 tham số`, R`$31\times31\times32$ và 2.400 tham số`], a: 0,
 w: [null, R`Quên nhân 3 kênh đầu vào: $(5\cdot5+1)\cdot32 = 832$.`, R`Quên stride 2 làm giảm một nửa kích thước.`, R`Quên cộng 1 trong công thức kích thước và quên bias.`],
 k: R`Kích thước $\lfloor(64-5+4)/2\rfloor+1 = 32$; tham số $(5\cdot5\cdot3+1)\cdot32 = 2.432$.`,
 ct: R`$$W_{\text{ra}} = \left\lfloor\frac{W-K+2P}{S}\right\rfloor + 1, \qquad \#\text{tham số} = (K\cdot K\cdot C_{\text{vào}} + 1)\cdot C_{\text{ra}}$$`,
 lt: R`<ul><li>Mỗi bộ lọc trải hết chiều sâu đầu vào và tạo ra <b>một</b> kênh đầu ra.</li><li>Số tham số không phụ thuộc kích thước ảnh vì trọng số được <b>chia sẻ</b> ở mọi vị trí.</li><li>Pooling không có tham số học được.</li></ul>`,
 g: R`<ol><li>$\lfloor(64-5+2\cdot2)/2\rfloor + 1 = \lfloor31{,}5\rfloor + 1 = 32$.</li><li>32 bộ lọc → 32 kênh: $32\times32\times32$.</li><li>Một bộ lọc: $5\cdot5\cdot3 + 1 = 76$; cả lớp: $76\cdot32 = 2.432$.</li></ol>`},

{id: 'CT08', t: 'dl', lv: 2,
 q: R`Mạng CNN thường 56 tầng có <b>lỗi train</b> cao hơn mạng 20 tầng. Hiện tượng này là gì và ResNet xử lý ra sao?`,
 o: [R`Overfitting; ResNet thêm dropout vào mỗi tầng`, R`Suy giảm (degradation) do mạng sâu khó tối ưu; ResNet dùng kết nối tắt $y = F(x) + x$`, R`Data drift; ResNet huấn luyện lại thường xuyên`, R`Thiếu tham số; ResNet dùng bộ lọc lớn hơn`], a: 1,
 w: [R`Overfitting thì lỗi train phải thấp.`, null, R`Drift xảy ra sau khi triển khai, không liên quan độ sâu mạng.`, R`Mạng 56 tầng có nhiều tham số hơn, không phải thiếu.`],
 k: R`Lỗi <b>train</b> cao hơn nghĩa là khó tối ưu, không phải overfitting. Kết nối tắt cho gradient đi thẳng.`,
 ct: R`$$y = F(x) + x, \qquad \frac{\partial y}{\partial x} = \frac{\partial F}{\partial x} + I$$`,
 lt: R`<ul><li>Gradient qua nhiều tầng là tích nhiều đạo hàm nhỏ hơn 1 nên co dần về 0 (<b>vanishing gradient</b>).</li><li>Số hạng $I$ bảo đảm luôn có một đường cho gradient đi thẳng về tầng đầu.</li><li>Tầng nào không cần thiết thì chỉ việc học $F(x) = 0$, khi đó khối trở thành ánh xạ đồng nhất.</li></ul>`,
 g: R`<ol><li>So lỗi train: 56 tầng &gt; 20 tầng → loại overfitting.</li><li>Về lý thuyết mạng sâu hơn ít nhất phải bằng mạng nông (các tầng thừa làm đồng nhất), nên đây là lỗi tối ưu.</li><li>Kết nối tắt giúp học ánh xạ đồng nhất dễ dàng.</li></ol>`},

{id: 'CT09', t: 'dl', lv: 2, type: 'num',
 q: R`Một ô LSTM (1 chiều) có $c_{t-1} = 4$, cổng quên $f_t = 0{,}5$, cổng vào $i_t = 0{,}2$, ứng viên $\tilde c_t = -1$. Tính cell state mới $c_t$.`,
 ans: 1.8, tol: 0.001,
 k: R`$c_t = 0{,}5\cdot4 + 0{,}2\cdot(-1) = 1{,}8$.`,
 ct: R`$$c_t = f_t \odot c_{t-1} + i_t \odot \tilde c_t, \qquad h_t = o_t \odot \tanh(c_t)$$$$f_t = \sigma(W_f[h_{t-1},x_t]+b_f)$$`,
 lt: R`<ul><li><b>Cổng quên</b> $f_t$: giữ lại bao nhiêu phần của $c_{t-1}$.</li><li><b>Cổng vào</b> $i_t$: ghi thêm bao nhiêu thông tin mới $\tilde c_t$.</li><li><b>Cổng ra</b> $o_t$: đưa bao nhiêu ra $h_t$.</li><li>Cell state cập nhật bằng phép <b>cộng</b> nên gradient ít bị triệt tiêu hơn RNN thường.</li></ul>`,
 g: R`<ol><li>Phần giữ lại: $0{,}5\times4 = 2$.</li><li>Phần thêm mới: $0{,}2\times(-1) = -0{,}2$.</li><li>$c_t = 2 - 0{,}2 = 1{,}8$.</li></ol>`},

{id: 'CT10', t: 'llm', lv: 3, type: 'num',
 q: R`Transformer có $d_{model} = 512$ và 8 head. Với một cặp query–key có tích vô hướng $q\cdot k = 16$, điểm attention <b>sau khi chia tỉ lệ</b> (trước softmax) là bao nhiêu?`,
 ans: 2, tol: 0.001,
 k: R`$d_k = 512/8 = 64$, nên điểm $= 16/\sqrt{64} = 2$.`,
 ct: R`$$\text{Attention}(Q,K,V) = \text{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V, \qquad d_k = \frac{d_{model}}{\text{số head}}$$`,
 lt: R`<ul><li>Tích $q\cdot k$ có phương sai tăng theo $d_k$; chia $\sqrt{d_k}$ để softmax không bão hòa, gradient không quá nhỏ.</li><li>Nhiều head giúp mỗi head chú ý một kiểu quan hệ khác nhau.</li><li>Chi phí theo độ dài chuỗi là $O(n^2)$. Decoder dùng causal mask để không nhìn token tương lai.</li></ul>`,
 g: R`<ol><li>Mỗi head: $d_k = 512/8 = 64$.</li><li>$\sqrt{64} = 8$.</li><li>$16/8 = 2$. Lỗi hay gặp: chia cho 64 hoặc cho $\sqrt{512}$.</li></ol>`},

{id: 'CT11', t: 'llm', lv: 2, type: 'num',
 q: R`Xác suất token tiếp theo lần lượt là 0,45; 0,25; 0,15; 0,10; 0,05. Với <b>top-p = 0,8</b>, có bao nhiêu token được giữ lại để lấy mẫu?`,
 ans: 3, tol: 0, unit: 'token',
 k: R`Cộng dồn: 0,45 → 0,70 → 0,85 ≥ 0,8 nên giữ 3 token.`,
 ct: R`$$\text{Tập giữ lại} = \text{tập nhỏ nhất có } \sum p_i \ge p, \qquad p_i(T) = \frac{e^{z_i/T}}{\sum_j e^{z_j/T}}$$`,
 lt: R`<ul><li><b>Top-k</b>: luôn giữ đúng $k$ token. <b>Top-p</b>: số token thay đổi theo độ chắc chắn của mô hình.</li><li><b>Temperature</b> $T$ thấp → phân phối nhọn, ổn định; cao → đa dạng, dễ lạc đề.</li><li>Temperature thấp không chữa được việc bịa thông tin khi mô hình thiếu kiến thức.</li></ul>`,
 g: R`<ol><li>Sắp xếp giảm dần rồi cộng dồn.</li><li>Sau 2 token: 0,70 &lt; 0,8, chưa đủ.</li><li>Sau 3 token: 0,85 ≥ 0,8, dừng. Chuẩn hóa lại 3 xác suất rồi lấy mẫu.</li></ol>`},

{id: 'CT12', t: 'llm', lv: 3,
 q: R`Một hãng muốn trợ lý viết trả lời khách theo <b>đúng giọng văn riêng</b> (có 5.000 mẫu chuẩn), đồng thời báo <b>giá và tồn kho cập nhật từng giờ</b>. Phương án hợp lý nhất?`,
 o: [R`Chỉ fine-tune, và fine-tune lại mỗi giờ khi giá đổi`, R`Chỉ tăng temperature để câu văn tự nhiên hơn`, R`Fine-tune (ví dụ LoRA) cho giọng văn, còn giá và tồn kho lấy lúc trả lời qua RAG hoặc gọi API`, R`Huấn luyện mô hình mới từ đầu trên 5.000 mẫu`], a: 2,
 w: [R`Tốn kém, không kịp, và mô hình vẫn có thể nhớ nhầm giá cũ.`, R`Temperature không cung cấp giọng văn riêng hay dữ liệu mới.`, null, R`5.000 mẫu quá ít để huấn luyện từ đầu.`],
 k: R`Hành vi, giọng văn cố định → fine-tune. Kiến thức thay đổi → lấy từ ngoài lúc trả lời.`,
 ct: R`$$\text{LoRA: } W' = W + BA, \qquad \#\text{tham số học} = r(d+k)$$<p>Quy tắc: <b>cách nói</b> → fine-tune; <b>điều cần biết</b> → RAG hoặc tool.</p>`,
 lt: R`<ul><li>Thứ tự nên thử: prompt → few-shot → RAG/tool → fine-tune, từ rẻ đến đắt.</li><li>RAG dẫn được nguồn và cập nhật ngay khi tài liệu đổi.</li><li>Số liệu có cấu trúc (giá, tồn kho) thường nên gọi API/SQL thay vì tìm theo embedding.</li></ul>`,
 g: R`<ol><li>Tách yêu cầu: giọng văn (ổn định) và số liệu (đổi từng giờ).</li><li>Giọng văn có 5.000 mẫu → đủ cho LoRA.</li><li>Số liệu → truy xuất lúc trả lời, không nhồi vào trọng số.</li></ol>`},

{id: 'CT13', t: 'rag', lv: 2, type: 'num',
 q: R`Đánh giá bộ truy xuất trên 3 câu hỏi, tài liệu đúng <b>đầu tiên</b> nằm ở hạng 1, 2 và 4. Tính <b>MRR</b> (làm tròn 3 chữ số).`,
 ans: 0.583, tol: 0.002,
 k: R`$MRR = (1 + 1/2 + 1/4)/3 = 1{,}75/3 \approx 0{,}583$.`,
 ct: R`$$MRR = \frac1N\sum_{i=1}^N \frac{1}{\text{rank}_i}, \qquad \text{recall@}k = \frac{\text{số tài liệu đúng trong top-}k}{\text{tổng số tài liệu đúng}}, \qquad \text{precision@}k = \frac{\text{số tài liệu đúng trong top-}k}{k}$$`,
 lt: R`<ul><li>MRR chỉ quan tâm tài liệu đúng <b>đầu tiên</b> xuất hiện sớm hay muộn.</li><li>Lỗi RAG tách làm hai: <b>truy xuất</b> (recall@k, MRR) và <b>sinh</b> (faithfulness: câu trả lời có bám tài liệu không).</li><li>Tìm mã sản phẩm, số hiệu: dùng hybrid search (BM25 + vector) rồi rerank.</li></ul>`,
 g: R`<ol><li>Nghịch đảo hạng: $1;\ 0{,}5;\ 0{,}25$.</li><li>Tổng 1,75, chia 3 câu hỏi ≈ 0,583.</li><li>Câu nào không tìm thấy tài liệu đúng thì đóng góp 0 nhưng vẫn tính vào mẫu số.</li></ol>`},

{id: 'CT14', t: 'ops', lv: 2,
 q: R`Ứng dụng cho vay mở rộng sang nhóm khách trẻ. Tuổi và thu nhập đầu vào khác hẳn trước, nhưng <b>với cùng một hồ sơ</b> thì khả năng trả nợ không đổi. Đây là hiện tượng gì?`,
 o: [R`Concept drift: $P(Y\mid X)$ thay đổi`, R`Data drift: $P(X)$ thay đổi`, R`Rò rỉ dữ liệu`, R`Overfitting`], a: 1,
 w: [R`Đề nói cùng hồ sơ thì khả năng trả nợ không đổi, nên $P(Y\mid X)$ giữ nguyên.`, null, R`Không có thông tin tương lai lọt vào lúc huấn luyện.`, R`Đây là thay đổi sau triển khai, không phải lỗi lúc huấn luyện.`],
 k: R`Phân phối đầu vào đổi, quan hệ đầu vào–nhãn giữ nguyên → <b>data drift</b>.`,
 ct: R`$$\text{Data drift: } P(X) \text{ đổi} \qquad \text{Concept drift: } P(Y\mid X) \text{ đổi}$$`,
 lt: R`<ul><li>Data drift phát hiện được ngay từ đầu vào: PSI, KS-test.</li><li>Concept drift cần nhãn thật (thường đến muộn) để thấy chỉ số giảm.</li><li>Triển khai mô hình mới an toàn: shadow (chạy ngầm) → canary (1–5% người dùng) → A/B test → toàn bộ, luôn có đường rollback.</li></ul>`,
 g: R`<ol><li>$X$ = tuổi, thu nhập: thay đổi.</li><li>$Y\mid X$ = khả năng trả nợ của cùng hồ sơ: không đổi.</li><li>Kết luận data drift. Vẫn nên đánh giá lại vì mô hình ít thấy khách trẻ khi huấn luyện.</li></ol>`},

/* ================= MODULE B ================= */
{id: 'CT15', t: 'py', lv: 2,
 q: R`Đoạn code in ra gì?<pre><code>def dem(x, d={}):
    d[x] = d.get(x, 0) + 1
    return d

dem('a')
dem('b')
print(dem('a'))</code></pre>`,
 o: [R`<code>{'a': 1}</code>`, R`<code>{'a': 2, 'b': 1}</code>`, R`<code>{'a': 1, 'b': 1}</code>`, R`Lỗi KeyError`], a: 1,
 w: [R`Chỉ đúng nếu mỗi lần gọi có dict mới.`, null, R`Lần gọi thứ ba làm 'a' tăng lên 2.`, R`<code>d.get(x, 0)</code> trả về 0 khi chưa có khóa nên không lỗi.`],
 k: R`Dict mặc định tạo <b>một lần</b> khi định nghĩa hàm và dùng chung cho cả ba lần gọi.`,
 ct: R`<p>Quy tắc: giá trị mặc định được tính <b>một lần</b> lúc chạy dòng <code>def</code>. Đừng dùng list, dict, set làm mặc định.</p><pre><code>def dem(x, d=None):
    if d is None:
        d = {}</code></pre>`,
 lt: R`<ul><li><b>Mutable</b> (sửa được tại chỗ): list, dict, set. <b>Immutable</b>: int, float, str, tuple.</li><li>Biến trong Python là tên trỏ tới đối tượng; nhiều tên có thể trỏ cùng một đối tượng.</li></ul>`,
 g: R`<ol><li>Lần 1: d = {'a': 1}.</li><li>Lần 2, vẫn dict cũ: {'a': 1, 'b': 1}.</li><li>Lần 3: 'a' tăng lên 2 → {'a': 2, 'b': 1}.</li></ol>`},

{id: 'CT16', t: 'py', lv: 3,
 q: R`Đoạn code in ra gì?<pre><code>a = [[1, 2], [3]]
b = a.copy()
b[0].append(9)
b.append([4])
print(a)</code></pre>`,
 o: [R`<code>[[1, 2], [3]]</code>`, R`<code>[[1, 2, 9], [3], [4]]</code>`, R`<code>[[1, 2, 9], [3]]</code>`, R`<code>[[1, 2], [3], [4]]</code>`], a: 2,
 w: [R`Chỉ đúng với <code>copy.deepcopy</code>.`, R`<code>b.append</code> chỉ thêm vào list ngoài của b.`, null, R`Ngược lại: phần tử trong bị ảnh hưởng, list ngoài thì không.`],
 k: R`<code>copy()</code> là copy <b>nông</b>: list ngoài là mới, các list con vẫn dùng chung.`,
 ct: R`<div class="tw"><table><tr><th>Cách viết</th><th>List ngoài</th><th>List con</th></tr><tr><td><code>b = a</code></td><td>chung</td><td>chung</td></tr><tr><td><code>a.copy()</code>, <code>a[:]</code>, <code>list(a)</code></td><td>mới</td><td>chung</td></tr><tr><td><code>copy.deepcopy(a)</code></td><td>mới</td><td>mới</td></tr></table></div>`,
 lt: R`<p>Cùng nguyên nhân với bẫy <code>[[0]*3]*3</code>: ba hàng là ba tham chiếu tới một list. Tạo đúng: <code>[[0]*3 for _ in range(3)]</code>.</p>`,
 g: R`<ol><li><code>b[0]</code> và <code>a[0]</code> là cùng một list → thêm 9 thì cả hai thấy.</li><li><code>b.append([4])</code> sửa list ngoài của b, a không đổi.</li><li>a = <code>[[1, 2, 9], [3]]</code>.</li></ol>`},

{id: 'CT17', t: 'np', lv: 2, type: 'num',
 q: R`Kết quả in ra là bao nhiêu?<pre><code>a = np.ones((3, 1))
b = np.arange(4)
print((a * b).sum())</code></pre>`,
 ans: 18, tol: 0.001,
 k: R`Kết quả có shape (3, 4), mỗi hàng là 0, 1, 2, 3 (tổng 6), ba hàng là 18.`,
 ct: R`<p>Quy tắc broadcasting: so shape <b>từ phải sang trái</b>; hai chiều khớp khi <b>bằng nhau</b> hoặc <b>một bên bằng 1</b>; thiếu chiều thì thêm 1 vào bên trái.</p>$$(3,1)\ \&\ (4,) \to (3,1)\ \&\ (1,4) \to (3,4)$$`,
 lt: R`<ul><li><code>np.arange(4)</code> = <code>[0, 1, 2, 3]</code>, không có số 4.</li><li><code>*</code> nhân từng phần tử; <code>@</code> nhân ma trận.</li><li>(2,3) với (2,) báo lỗi vì 3 khác 2; sửa bằng <code>reshape(-1, 1)</code> để thành (2,1).</li></ul>`,
 g: R`<ol><li>Shape chung: (3, 4).</li><li>Mỗi hàng: 1 × [0, 1, 2, 3], tổng 6.</li><li>$3\times6 = 18$.</li></ol>`},

{id: 'CT18', t: 'np', lv: 3,
 q: R`<code>X</code> có shape <code>(100, 5)</code>. Muốn chia mỗi <b>hàng</b> cho tổng của chính hàng đó. Cách nào đúng?`,
 o: [R`<code>X / X.sum(axis=1)</code>`, R`<code>X / X.sum(axis=0)</code>`, R`<code>X / X.sum()</code>`, R`<code>X / X.sum(axis=1, keepdims=True)</code>`], a: 3,
 w: [R`Tổng có shape (100,), so với (100, 5) thì 5 khác 100 → báo lỗi.`, R`Chạy được nhưng chia theo tổng từng cột.`, R`Chia cho tổng toàn mảng.`, null],
 k: R`<code>keepdims=True</code> giữ shape (100, 1) nên broadcast đúng theo hàng.`,
 ct: R`<p><b>axis là chiều bị gộp mất.</b> Với shape (m, n):</p><ul><li><code>sum(axis=0)</code> → (n,): tổng từng cột.</li><li><code>sum(axis=1)</code> → (m,): tổng từng hàng.</li><li><code>sum(axis=1, keepdims=True)</code> → (m, 1).</li></ul>`,
 lt: R`<p>Chuẩn hóa theo <b>cột</b> (đặc trưng) thì không cần keepdims: <code>(X - X.mean(axis=0)) / X.std(axis=0)</code> vì (100, 5) và (5,) khớp nhau. Softmax theo hàng luôn cần <code>keepdims=True</code>.</p>`,
 g: R`<ol><li>Tổng mỗi hàng → gộp chiều cột → axis=1.</li><li>Để chia được, shape phải là (100, 1).</li><li>(100, 5) / (100, 1) → (100, 5) ✓.</li></ol>`},

{id: 'CT19', t: 'pd', lv: 3, type: 'num',
 q: R`Bảng trái có cột khóa <code>k</code> = A, A, B. Bảng phải có <code>k</code> = A, A, C. <code>left.merge(right, on='k', how='inner')</code> có bao nhiêu dòng?`,
 ans: 4, tol: 0, unit: 'dòng',
 k: R`Khóa A: 2 dòng trái × 2 dòng phải = 4. B và C không khớp nên bị loại.`,
 ct: R`$$\text{Số dòng inner} = \sum_{k} n_{\text{trái}}(k)\times n_{\text{phải}}(k)$$<p>Left join cộng thêm mỗi dòng trái không khớp 1 dòng.</p>`,
 lt: R`<ul><li>inner: chỉ khóa có ở cả hai; left: giữ mọi dòng trái; outer: giữ cả hai bên.</li><li>Khóa trùng ở cả hai bên làm số dòng <b>phình ra</b>, khiến tổng doanh thu bị cộng lặp. Kiểm tra bằng <code>validate='one_to_many'</code> hoặc đếm dòng trước và sau.</li></ul>`,
 g: R`<ol><li>A: $2\times2 = 4$.</li><li>B: $1\times0 = 0$; C: $0\times1 = 0$.</li><li>Inner: 4 dòng. (Left sẽ là 5, outer là 6.)</li></ol>`},

{id: 'CT20', t: 'pd', lv: 2,
 q: R`Cửa hàng X có 3 dòng với <code>v</code> = 10, NaN, 20. <code>df.groupby('store')['v'].agg(['mean', 'count', 'size'])</code> cho dòng X giá trị nào?`,
 o: [R`mean 10, count 3, size 3`, R`mean 15, count 2, size 3`, R`mean NaN, count 2, size 3`, R`mean 15, count 3, size 2`], a: 1,
 w: [R`Coi NaN là 0 và chia cho 3, pandas không làm vậy.`, null, R`Pandas mặc định bỏ qua NaN khi tính mean.`, R`Đảo ngược count và size.`],
 k: R`mean và count bỏ qua NaN; size đếm mọi dòng.`,
 ct: R`<div class="tw"><table><tr><th>Hàm</th><th>NaN</th></tr><tr><td>sum, mean, min, max, std</td><td>bỏ qua</td></tr><tr><td>count</td><td>không đếm</td></tr><tr><td>size, len</td><td>có đếm</td></tr></table></div>`,
 lt: R`<ul><li>SQL giống hệt: <code>COUNT(cột)</code> bỏ NULL, <code>COUNT(*)</code> đếm hết, <code>AVG</code> bỏ NULL.</li><li><code>agg</code>: mỗi nhóm một dòng. <code>transform</code>: giữ nguyên số dòng ban đầu.</li><li><code>loc[0:3]</code> lấy cả nhãn 3 (4 dòng); <code>iloc[0:3]</code> thì không (3 dòng).</li></ul>`,
 g: R`<ol><li>mean = (10 + 20)/2 = 15.</li><li>count = 2 giá trị khác NaN.</li><li>size = 3 dòng.</li></ol>`},

{id: 'CT21', t: 'sql', lv: 2,
 q: R`Lấy các cửa hàng có <b>tổng doanh thu của đơn đã hoàn tất</b> trên 100 triệu. Truy vấn nào đúng?`,
 o: [R`<code>WHERE SUM(amount) &gt; 100000000 GROUP BY store_id</code>`, R`<code>GROUP BY store_id HAVING status = 'done' AND amount &gt; 100000000</code>`, R`<code>WHERE status = 'done' GROUP BY store_id HAVING SUM(amount) &gt; 100000000</code>`, R`<code>WHERE status = 'done' AND amount &gt; 100000000 GROUP BY store_id</code>`], a: 2,
 w: [R`WHERE chạy trước khi nhóm nên không dùng được SUM.`, R`status và amount là giá trị từng dòng, không phải của nhóm.`, null, R`Lọc từng đơn trên 100 triệu, không phải tổng của cửa hàng.`],
 k: R`Lọc từng dòng dùng WHERE, lọc theo tổng của nhóm dùng HAVING.`,
 ct: R`<p>Thứ tự chạy: <code>FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT</code></p>`,
 lt: R`<ul><li>Vì SELECT chạy sau WHERE nên trong WHERE không dùng được bí danh (alias) đặt ở SELECT.</li><li>Đưa điều kiện vào WHERE khi có thể: lọc sớm nên nhanh hơn.</li></ul>`,
 g: R`<pre><code>SELECT store_id, SUM(amount) AS total
FROM orders
WHERE status = 'done'
GROUP BY store_id
HAVING SUM(amount) &gt; 100000000;</code></pre>`},

{id: 'CT22', t: 'sql', lv: 3,
 q: R`Đếm số đơn của <b>mọi</b> khách, khách chưa mua phải hiện <b>0</b>. Với <code>FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.id</code>, nên dùng hàm đếm nào?`,
 o: [R`<code>COUNT(*)</code>`, R`<code>COUNT(o.id)</code>`, R`<code>COUNT(c.id)</code>`, R`<code>SUM(o.id)</code>`], a: 1,
 w: [R`Khách chưa mua vẫn có 1 dòng (cột đơn hàng là NULL) nên ra 1.`, null, R`c.id không NULL nên cũng ra 1.`, R`Cộng các mã đơn, không phải đếm.`],
 k: R`Khách chưa mua có <code>o.id</code> là NULL, và <code>COUNT(o.id)</code> bỏ qua NULL nên ra 0.`,
 ct: R`<p><code>COUNT(*)</code>: đếm dòng. <code>COUNT(cột)</code>: đếm giá trị khác NULL. <code>COUNT(DISTINCT cột)</code>: đếm giá trị khác nhau.</p>`,
 lt: R`<ul><li>LEFT JOIN giữ mọi dòng bảng trái, phần không khớp là NULL.</li><li>Tìm khách <b>chưa mua</b>: thêm <code>WHERE o.id IS NULL</code>.</li><li>So sánh NULL phải dùng <code>IS NULL</code>, không dùng <code>= NULL</code>.</li><li>Đặt điều kiện của bảng phải ở WHERE sẽ làm mất các dòng NULL; muốn giữ thì đặt trong ON.</li></ul>`,
 g: R`<ol><li>Khách có 3 đơn → 3 dòng → <code>COUNT(o.id)</code> = 3.</li><li>Khách không có đơn → 1 dòng toàn NULL ở phần o → <code>COUNT(o.id)</code> = 0 ✓, còn <code>COUNT(*)</code> = 1 ✗.</li></ol>`},

{id: 'CT23', t: 'sql', lv: 2,
 q: R`Doanh số bốn nhân viên: 100, 90, 90, 80. Khi xếp giảm dần, <code>RANK()</code> và <code>DENSE_RANK()</code> của người có 80 lần lượt là?`,
 o: [R`4 và 3`, R`3 và 4`, R`4 và 4`, R`3 và 3`], a: 0,
 w: [null, R`Đảo ngược hai hàm.`, R`DENSE_RANK không nhảy số nên không thể là 4.`, R`RANK có nhảy số sau khi hòa.`],
 k: R`RANK: 1, 2, 2, <b>4</b> (nhảy số). DENSE_RANK: 1, 2, 2, <b>3</b> (không nhảy).`,
 ct: R`<div class="tw"><table><tr><th>Doanh số</th><th>ROW_NUMBER</th><th>RANK</th><th>DENSE_RANK</th></tr><tr><td>100</td><td>1</td><td>1</td><td>1</td></tr><tr><td>90</td><td>2</td><td>2</td><td>2</td></tr><tr><td>90</td><td>3</td><td>2</td><td>2</td></tr><tr><td>80</td><td>4</td><td>4</td><td>3</td></tr></table></div>`,
 lt: R`<ul><li>Cú pháp: <code>HÀM() OVER (PARTITION BY nhóm ORDER BY cột DESC)</code>.</li><li>Window function <b>không</b> gộp dòng, khác GROUP BY.</li><li>Lấy dòng mới nhất mỗi nhóm: ROW_NUMBER rồi lọc = 1. So với dòng trước: LAG; dòng sau: LEAD.</li></ul>`,
 g: R`<ol><li>RANK = 1 + số người có doanh số cao hơn = 1 + 3 = 4.</li><li>DENSE_RANK = 1 + số <b>mức</b> doanh số cao hơn (100 và 90) = 1 + 2 = 3.</li></ol>`},

{id: 'CT24', t: 'algo', lv: 2, type: 'num',
 q: R`Với n = 100, dòng <code>dem += 1</code> chạy bao nhiêu lần?<pre><code>for i in range(n):
    for j in range(i):
        dem += 1</code></pre>`,
 ans: 4950, tol: 0, unit: 'lần',
 k: R`$0+1+\dots+99 = 100\cdot99/2 = 4950$, tức là $O(n^2)$.`,
 ct: R`$$\sum_{i=0}^{n-1} i = \frac{n(n-1)}{2} = O(n^2)$$`,
 lt: R`<ul><li>Bỏ hằng số và số hạng nhỏ: $\frac{n^2}{2} - \frac n2 = O(n^2)$.</li><li>Thứ tự tăng: $O(1) &lt; O(\log n) &lt; O(n) &lt; O(n\log n) &lt; O(n^2) &lt; O(2^n)$.</li><li>Biến nhân đôi mỗi bước → $\log n$ vòng. Tìm nhị phân $O(\log n)$, cần mảng đã sắp xếp.</li></ul>`,
 g: R`<ol><li>Vòng trong chạy i lần, với i từ 0 đến 99.</li><li>Tổng $= 100\cdot99/2 = 4950$.</li></ol>`},

{id: 'CT25', t: 'algo', lv: 2,
 q: R`Mảng <b>chưa sắp xếp</b> có n số, kiểm tra có hai số nào tổng bằng S không. Cách nhanh nhất về thời gian trung bình?`,
 o: [R`Hai vòng lặp lồng nhau: $O(n^2)$`, R`Sắp xếp rồi dùng hai con trỏ: $O(n\log n)$`, R`Duyệt một lần, lưu các số đã gặp vào set và tìm $S - x$: $O(n)$`, R`Tìm nhị phân trực tiếp trên mảng: $O(\log n)$`], a: 2,
 w: [R`Đúng kết quả nhưng chậm nhất.`, R`Đúng kết quả, tốn ít bộ nhớ hơn, nhưng chậm hơn cách dùng set.`, null, R`Tìm nhị phân cần mảng đã sắp xếp.`],
 k: R`Set tra cứu trung bình $O(1)$, nên một lượt duyệt là đủ: $O(n)$ thời gian, $O(n)$ bộ nhớ.`,
 ct: R`<div class="tw"><table><tr><th>Thao tác</th><th>Độ phức tạp</th></tr><tr><td><code>x in set/dict</code></td><td>$O(1)$ trung bình</td></tr><tr><td><code>x in list</code></td><td>$O(n)$</td></tr><tr><td>sắp xếp</td><td>$O(n\log n)$</td></tr><tr><td>heap push/pop</td><td>$O(\log n)$</td></tr><tr><td>top-k bằng heap</td><td>$O(n\log k)$</td></tr></table></div>`,
 lt: R`<p>Đánh đổi kinh điển: dùng thêm bộ nhớ (bảng băm) để giảm thời gian. Mảng đã sắp xếp sẵn thì hai con trỏ tốt hơn: $O(n)$ thời gian, $O(1)$ bộ nhớ.</p>`,
 g: R`<pre><code>seen = set()
for x in a:
    if S - x in seen:
        return True
    seen.add(x)
return False</code></pre>`},

/* ================= MODULE A ================= */
{id: 'CT26', t: 'prob', lv: 3, type: 'num',
 q: R`20% email là spam. Cụm "trúng thưởng" xuất hiện trong 50% email spam và 5% email thường. Một email có cụm này. Xác suất nó là spam? (thập phân, làm tròn 3 chữ số)`,
 ans: 0.714, tol: 0.002,
 k: R`$\dfrac{0{,}5\cdot0{,}2}{0{,}5\cdot0{,}2 + 0{,}05\cdot0{,}8} = \dfrac{0{,}10}{0{,}14} \approx 0{,}714$.`,
 ct: R`$$P(A\mid B) = \frac{P(B\mid A)\,P(A)}{P(B\mid A)\,P(A) + P(B\mid \bar A)\,P(\bar A)}$$`,
 lt: R`<ul><li>$P(A)$: xác suất ban đầu (prior). $P(A\mid B)$: xác suất sau khi có bằng chứng (posterior).</li><li>Bẫy: $P(\text{có cụm từ}\mid\text{spam}) = 0{,}5$ khác $P(\text{spam}\mid\text{có cụm từ})$.</li><li>Naive Bayes áp dụng công thức này với giả định các từ độc lập nhau khi biết lớp.</li></ul>`,
 g: R`<p>Nhẩm với 1.000 email:</p><ol><li>200 spam → 100 có cụm từ.</li><li>800 thường → 40 có cụm từ.</li><li>$100/(100+40) \approx 0{,}714$.</li></ol>`},

{id: 'CT27', t: 'prob', lv: 3, type: 'num',
 q: R`Mỗi lần chạy, agent hoàn thành nhiệm vụ với xác suất 30%, các lần độc lập. Cần chạy <b>ít nhất</b> bao nhiêu lần để xác suất có ít nhất một lần thành công đạt từ 95% trở lên?`,
 ans: 9, tol: 0, unit: 'lần',
 k: R`Cần $1 - 0{,}7^n \ge 0{,}95$. $0{,}7^8 \approx 0{,}058$ chưa đủ, $0{,}7^9 \approx 0{,}040$ đủ, nên $n = 9$.`,
 ct: R`$$P(\text{ít nhất 1}) = 1 - (1-p)^n \ \Rightarrow\ n \ge \frac{\ln(1-P)}{\ln(1-p)}$$`,
 lt: R`<ul><li>Gặp "ít nhất một" thì tính biến cố đối "không lần nào".</li><li>Độc lập mới được nhân xác suất.</li><li>$\ln(1-p)$ âm nên khi chia phải đổi chiều bất đẳng thức; kết quả lẻ thì làm tròn <b>lên</b>.</li></ul>`,
 g: R`<ol><li>$0{,}7^n \le 0{,}05$.</li><li>$n \ge \ln0{,}05/\ln0{,}7 = 2{,}996/0{,}357 \approx 8{,}4$.</li><li>Làm tròn lên: $n = 9$.</li></ol>`},

{id: 'CT28', t: 'stat', lv: 3,
 q: R`Trong 900 người dùng có 90 người mua hàng (10%). Khoảng tin cậy 95% của tỉ lệ mua là?`,
 o: [R`$[9{,}0\%;\ 11{,}0\%]$`, R`$[8{,}0\%;\ 12{,}0\%]$ (làm tròn)`, R`$[5{,}0\%;\ 15{,}0\%]$`, R`$[9{,}9\%;\ 10{,}1\%]$`], a: 1,
 w: [R`Chỉ cộng trừ 1 lần SE, tương ứng khoảng 68%.`, null, R`Rộng quá, nhầm mức 5% là sai số.`, R`Quên lấy căn khi tính SE.`],
 k: R`$SE = \sqrt{0{,}1\cdot0{,}9/900} = 0{,}01$, nên khoảng là $10\% \pm 1{,}96\%$.`,
 ct: R`$$SE = \sqrt{\frac{\hat p(1-\hat p)}{n}}, \qquad \hat p \pm 1{,}96\cdot SE$$<p>Với trung bình: $\bar x \pm 1{,}96\cdot\sigma/\sqrt n$.</p>`,
 lt: R`<ul><li>Muốn khoảng hẹp đi một nửa cần <b>gấp 4 lần</b> dữ liệu.</li><li>p-value &lt; 0,05 → bác bỏ $H_0$; p-value <b>không</b> phải xác suất $H_0$ đúng.</li><li>Sai lầm loại I ($\alpha$): báo có khác biệt khi không có. Loại II ($\beta$): bỏ sót khác biệt thật. Power $= 1-\beta$.</li></ul>`,
 g: R`<ol><li>$\hat p = 90/900 = 0{,}1$.</li><li>$SE = \sqrt{0{,}09/900} = \sqrt{0{,}0001} = 0{,}01$.</li><li>$0{,}1 \pm 0{,}0196 = [8{,}04\%;\ 11{,}96\%]$.</li></ol>`},

{id: 'CT29', t: 'prob', lv: 2, type: 'num',
 q: R`Biến ngẫu nhiên có 3 giá trị với xác suất $\frac12, \frac14, \frac14$. Tính <b>Shannon entropy</b> theo bit ($\log_2$).`,
 ans: 1.5, tol: 0.001, unit: 'bit',
 k: R`$H = \frac12\cdot1 + \frac14\cdot2 + \frac14\cdot2 = 1{,}5$ bit.`,
 ct: R`$$H(P) = -\sum_i p_i\log_2 p_i = \sum_i p_i \log_2\frac{1}{p_i}$$`,
 lt: R`<ul><li>Entropy đo mức <b>bất định</b>. Chắc chắn một kết quả → $H = 0$.</li><li>Lớn nhất khi phân phối <b>đều</b>: $H = \log_2 K$ với $K$ giá trị (ở đây là $\log_2 3 \approx 1{,}585$).</li><li>Cây quyết định chọn cách tách làm entropy giảm nhiều nhất (information gain).</li></ul>`,
 g: R`<ol><li>$\log_2 2 = 1$, $\log_2 4 = 2$.</li><li>$0{,}5\cdot1 + 0{,}25\cdot2 + 0{,}25\cdot2 = 0{,}5+0{,}5+0{,}5 = 1{,}5$.</li></ol>`},

{id: 'CT30', t: 'prob', lv: 3,
 q: R`Phát biểu nào về <b>KL divergence</b> $D_{KL}(P\|Q)$ là <b>sai</b>?`,
 o: [R`Luôn không âm, bằng 0 khi và chỉ khi $P = Q$`, R`Cross-entropy $H(P,Q) = H(P) + D_{KL}(P\|Q)$`, R`Có thể vô hạn nếu $Q$ gán xác suất 0 cho điều $P$ cho là xảy ra được`, R`Là một khoảng cách đối xứng: $D_{KL}(P\|Q) = D_{KL}(Q\|P)$`], a: 3,
 w: [R`Đúng, đây là bất đẳng thức Gibbs.`, R`Đúng; vì vậy khi $P$ cố định, tối thiểu cross-entropy chính là tối thiểu KL.`, R`Đúng, vì có $\log(p/0)$.`, null],
 k: R`KL <b>không đối xứng</b>, nên không phải là khoảng cách theo nghĩa toán học.`,
 ct: R`$$D_{KL}(P\|Q) = \sum_i p_i\log\frac{p_i}{q_i} \ge 0, \qquad H(P,Q) = -\sum_i p_i\log q_i = H(P) + D_{KL}(P\|Q)$$`,
 lt: R`<ul><li>Ý nghĩa: lượng thông tin mất thêm khi dùng $Q$ để xấp xỉ $P$.</li><li>Dùng trong: VAE, knowledge distillation, RLHF (giữ mô hình không trôi xa bản gốc), t-SNE.</li><li>Phân loại với nhãn one-hot: $H(P) = 0$ nên cross-entropy = KL $= -\log q_{\text{đúng}}$.</li></ul>`,
 g: R`<p>Phản ví dụ, $P = (0{,}5;\ 0{,}5)$, $Q = (0{,}25;\ 0{,}75)$, dùng $\log_2$:</p><ol><li>$D_{KL}(P\|Q) = 0{,}5\log_2 2 + 0{,}5\log_2\frac23 \approx 0{,}208$.</li><li>$D_{KL}(Q\|P) = 0{,}25\log_2\frac12 + 0{,}75\log_2\frac32 \approx 0{,}189$.</li><li>Hai giá trị khác nhau → không đối xứng.</li></ol>`},

{id: 'CT31', t: 'calc', lv: 2, type: 'num',
 q: R`Một nơ-ron sigmoid có đầu ra $\sigma(x) = 0{,}8$. Đạo hàm $\sigma'(x)$ tại điểm đó là bao nhiêu?`,
 ans: 0.16, tol: 0.0005,
 k: R`$\sigma' = 0{,}8\cdot(1-0{,}8) = 0{,}16$; không cần biết $x$.`,
 ct: R`$$\sigma(x) = \frac{1}{1+e^{-x}}, \qquad \sigma'(x) = \sigma(x)\,(1-\sigma(x)) \le 0{,}25$$`,
 lt: R`<ul><li>Lớn nhất 0,25 tại $x = 0$; khi $|x|$ lớn đạo hàm gần 0 (bão hòa) → vanishing gradient.</li><li>$\tanh' = 1-\tanh^2 \le 1$. ReLU' = 1 khi $x&gt;0$, 0 khi $x&lt;0$.</li><li>Sigmoid + binary cross-entropy: gradient theo logit gọn lại thành $p - y$.</li></ul>`,
 g: R`<ol><li>Có sẵn $\sigma(x) = 0{,}8$.</li><li>$0{,}8\times0{,}2 = 0{,}16$.</li></ol>`},

{id: 'CT32', t: 'calc', lv: 3,
 q: R`Hàm $f(x,y) = x^2 + 4xy + y^2$ có gradient bằng 0 tại $(0,0)$. Điểm này là?`,
 o: [R`Điểm yên ngựa`, R`Cực tiểu`, R`Cực đại`, R`Không đủ thông tin`], a: 0,
 w: [null, R`Hai đạo hàm bậc hai $f_{xx}, f_{yy}$ dương chưa đủ, phải xét cả $f_{xy}$.`, R`Cực đại cần mọi trị riêng âm.`, R`Hessian có định thức khác 0 nên kết luận được.`],
 k: R`Hessian $\begin{bmatrix}2&4\\4&2\end{bmatrix}$ có trị riêng 6 và −2, trái dấu → yên ngựa.`,
 ct: R`$$H = \begin{bmatrix} f_{xx} & f_{xy}\\ f_{yx} & f_{yy}\end{bmatrix}, \qquad \lambda_1+\lambda_2 = \text{tr}(H), \quad \lambda_1\lambda_2 = \det H$$`,
 lt: R`<p>Tại điểm có gradient bằng 0:</p><ul><li>Mọi trị riêng dương → cực tiểu.</li><li>Mọi trị riêng âm → cực đại.</li><li>Trái dấu → yên ngựa. Có trị riêng 0 → chưa kết luận được.</li></ul><p>Mẹo với hàm 2 biến: $\det H &lt; 0$ là yên ngựa ngay; $\det H &gt; 0$ thì xem dấu của $f_{xx}$.</p>`,
 g: R`<ol><li>$f_{xx} = 2$, $f_{yy} = 2$, $f_{xy} = 4$.</li><li>$\det H = 4 - 16 = -12 &lt; 0$ → yên ngựa.</li><li>Kiểm tra: tổng 4, tích −12 → $\lambda = 6, -2$. Thật vậy $f(1,-1) = -2 &lt; 0$ còn $f(1,1) = 6 &gt; 0$.</li></ol>`},

{id: 'CT33', t: 'calc', lv: 2, type: 'num',
 q: R`Tối thiểu $f(w) = w^2 - 4w$ bằng gradient descent, $w_0 = 5$, learning rate $\eta = 0{,}25$. Tính $w_1$.`,
 ans: 3.5, tol: 0.001,
 k: R`$f'(5) = 2\cdot5-4 = 6$; $w_1 = 5 - 0{,}25\cdot6 = 3{,}5$.`,
 ct: R`$$w_{t+1} = w_t - \eta\,\nabla f(w_t)$$`,
 lt: R`<ul><li>Gradient chỉ hướng <b>tăng</b> nhanh nhất, nên phải đi ngược lại (dấu trừ).</li><li>$\eta$ quá lớn: dao động, phân kỳ, NaN. Quá nhỏ: hội tụ chậm.</li><li>SGD dùng một mẫu, mini-batch dùng một nhóm mẫu, batch dùng toàn bộ dữ liệu cho mỗi bước.</li></ul>`,
 g: R`<ol><li>$f'(w) = 2w - 4$.</li><li>$f'(5) = 6$.</li><li>$w_1 = 5 - 1{,}5 = 3{,}5$, đang tiến về cực tiểu $w^* = 2$ (nghiệm của $2w-4=0$).</li></ol>`},

{id: 'CT34', t: 'quant', lv: 2,
 q: R`GPU có 16 GB bộ nhớ, cần chừa 2 GB cho KV cache. Muốn chạy mô hình <b>13 tỉ tham số</b> với độ chính xác số <b>cao nhất có thể</b>. Chọn định dạng nào?`,
 o: [R`FP32`, R`FP16`, R`INT8`, R`INT4`], a: 2,
 w: [R`Cần $13\times4 = 52$ GB.`, R`Cần $13\times2 = 26$ GB, vượt 14 GB.`, null, R`Vừa (6,5 GB) nhưng kém chính xác hơn INT8, trong khi INT8 vẫn vừa.`],
 k: R`Còn 14 GB cho trọng số; INT8 cần $13\times1 = 13$ GB nên vừa.`,
 ct: R`$$\text{Bộ nhớ (GB)} = \text{số tham số (tỉ)} \times \text{byte mỗi tham số}$$<p>FP32: 4 · FP16/BF16: 2 · INT8: 1 · INT4: 0,5.</p>`,
 lt: R`<ul><li>Đây chỉ là bộ nhớ trọng số khi <b>suy luận</b>; còn KV cache tăng theo độ dài ngữ cảnh và batch.</li><li>Huấn luyện đầy đủ với Adam tốn khoảng 16 byte/tham số.</li><li>Chi phí API = (token vào / 1 triệu) × giá vào + (token ra / 1 triệu) × giá ra.</li></ul>`,
 g: R`<ol><li>Dành cho trọng số: $16 - 2 = 14$ GB.</li><li>FP16: 26 GB ✗. INT8: 13 GB ✓. INT4: 6,5 GB ✓.</li><li>Trong các định dạng vừa, INT8 chính xác hơn.</li></ol>`},

/* ================= MODULE D ================= */
{id: 'D35', t: 'logic', lv: 3,
 q: R`"<b>Chỉ khi</b> qua vòng bài test thì mới được mời phỏng vấn." Kết luận nào chắc chắn đúng?`,
 o: [R`Ai qua bài test đều được mời phỏng vấn`, R`An được mời phỏng vấn, vậy An đã qua bài test`, R`Bình không được mời phỏng vấn, vậy Bình trượt bài test`, R`Qua bài test là điều kiện đủ để được phỏng vấn`], a: 1,
 w: [R`Qua test là điều kiện cần, chưa chắc đủ.`, null, R`Bình có thể đã qua test nhưng không được mời vì lý do khác.`, R`Là điều kiện <b>cần</b>, không phải đủ.`],
 k: R`"Chỉ khi Q thì P" nghĩa là $P \Rightarrow Q$: được phỏng vấn ⇒ đã qua test.`,
 ct: R`$$\text{"Nếu P thì Q"}: P\Rightarrow Q \qquad \text{"P chỉ khi Q"}: P\Rightarrow Q$$$$P\Rightarrow Q \;\equiv\; \neg Q\Rightarrow\neg P \;\equiv\; \neg P\lor Q$$`,
 lt: R`<ul><li>$P\Rightarrow Q$: P là điều kiện <b>đủ</b> cho Q; Q là điều kiện <b>cần</b> cho P.</li><li>Suy được: có P ⇒ Q; có ¬Q ⇒ ¬P.</li><li><b>Không</b> suy được: có Q ⇒ P; có ¬P ⇒ ¬Q.</li></ul>`,
 g: R`<ol><li>P = được phỏng vấn, Q = qua test; đề cho $P\Rightarrow Q$.</li><li>An có P → có Q ✓.</li><li>Bình có ¬P → không suy ra gì về Q.</li></ol>`},

{id: 'D36', t: 'logic', lv: 2,
 q: R`Phủ định của câu "Có ít nhất một nhân viên <b>chưa</b> học khóa an toàn dữ liệu" là?`,
 o: [R`Mọi nhân viên đều chưa học`, R`Có ít nhất một nhân viên đã học`, R`Mọi nhân viên đều đã học`, R`Có đúng một nhân viên đã học`], a: 2,
 w: [R`Câu này còn làm cho câu gốc đúng, không phải phủ định.`, R`Có thể đúng cùng lúc với câu gốc.`, null, R`Không liên quan số lượng "đúng một".`],
 k: R`Phủ định "tồn tại người chưa học" là "không ai chưa học" = "mọi người đều đã học".`,
 ct: R`$$\neg(\exists x\,P(x)) \equiv \forall x\,\neg P(x), \qquad \neg(\forall x\,P(x)) \equiv \exists x\,\neg P(x)$$$$\neg(A\land B)\equiv\neg A\lor\neg B, \qquad \neg(A\lor B)\equiv\neg A\land\neg B$$`,
 lt: R`<p>Kiểm tra nhanh: một câu và phủ định của nó phải luôn có <b>đúng một</b> câu đúng, không thể cùng đúng hay cùng sai.</p>`,
 g: R`<ol><li>P(x) = "x chưa học". Câu gốc: $\exists x\,P(x)$.</li><li>Phủ định: $\forall x\,\neg P(x)$ = mọi người đều đã học.</li></ol>`},

{id: 'D37', t: 'logic', lv: 3,
 q: R`Bốn việc A, B, C, D làm lần lượt. A làm trước B; C làm <b>ngay sau</b> B; D không làm cuối; A không làm đầu. Việc nào làm <b>thứ ba</b>?`,
 o: [R`A`, R`B`, R`C`, R`D`], a: 1,
 w: [R`A làm thứ hai.`, null, R`C làm cuối, ngay sau B.`, R`D làm đầu tiên.`],
 k: R`Thứ tự duy nhất: D, A, B, C.`,
 ct: R`<p>Cách làm: (1) gộp các việc bắt buộc liền nhau thành một khối; (2) liệt kê các cách xếp còn lại; (3) loại dần bằng từng điều kiện.</p>`,
 lt: R`<p>"<b>Ngay sau</b>" (liền kề) khác "<b>sau</b>" (có thể cách quãng). Nên dùng điều kiện chặt nhất trước để số trường hợp còn ít nhất.</p>`,
 g: R`<ol><li>Khối [BC] vì C ngay sau B; A đứng trước khối.</li><li>Các cách xếp A, [BC], D: A-BC-D, A-D-BC, D-A-BC.</li><li>D không cuối → loại A-BC-D. A không đầu → loại A-D-BC.</li><li>Còn D, A, B, C → thứ ba là B.</li></ol>`},

{id: 'D38', t: 'law', lv: 2,
 q: R`Công ty có 20.000 CV thu thập để <b>tuyển dụng</b>. Nhóm AI muốn dùng chúng huấn luyện một mô hình bán cho khách hàng khác. Cách làm phù hợp?`,
 o: [R`Dùng luôn, vì ứng viên đã tự nguyện nộp CV`, R`Dùng sau khi xóa cột họ tên là đủ`, R`Đây là mục đích mới: cần xin đồng ý riêng, hoặc chỉ dùng dữ liệu đã khử nhận dạng thật sự; làm việc với bộ phận pháp lý trước`, R`Thông báo trên website, ai không phản hồi coi như đồng ý`], a: 2,
 w: [R`Họ chỉ đồng ý cho mục đích tuyển dụng.`, R`Số điện thoại, trường, nơi làm việc vẫn nhận ra được người đó.`, null, R`Im lặng không phải là đồng ý.`],
 k: R`Nguyên tắc <b>giới hạn mục đích</b>: dùng cho việc khác thì cần căn cứ mới.`,
 ct: R`<p>Bốn điều kiểm tra nhanh: đúng <b>mục đích</b> đã xin phép? chỉ lấy phần <b>tối thiểu</b> cần dùng? có <b>đồng ý</b> rõ ràng, chủ động? có <b>bảo mật</b> và thời hạn lưu?</p>`,
 lt: R`<ul><li>Khung hiện hành tại Việt Nam: <b>Luật Bảo vệ dữ liệu cá nhân</b> (91/2025/QH15) và <b>Nghị định 356/2025/NĐ-CP</b>, hiệu lực từ 1/1/2026, thay cho Nghị định 13/2023.</li><li><b>Giả danh hóa</b> (thay tên bằng mã, còn nối lại được) vẫn là dữ liệu cá nhân. <b>Khử nhận dạng</b> thật sự thì không xác định lại được người đó.</li><li>Người cung cấp dữ liệu có quyền rút lại sự đồng ý.</li></ul>`,
 g: R`<ol><li>Mục đích gốc: tuyển dụng. Mục đích mới: huấn luyện sản phẩm thương mại.</li><li>Khác mục đích → sự đồng ý cũ không bao trùm.</li><li>Chọn phương án xin đồng ý riêng hoặc khử nhận dạng, có pháp lý rà soát.</li></ol>`},

{id: 'D39', t: 'ethics', lv: 3, type: 'num',
 q: R`Mô hình tuyển dụng: nhóm A có 50 ứng viên <b>đủ năng lực</b>, chọn 40; nhóm B có 40 ứng viên đủ năng lực, chọn 24. Chênh lệch <b>TPR</b> giữa hai nhóm (chỉ số equal opportunity) là bao nhiêu?`,
 ans: 0.2, tol: 0.001,
 k: R`$TPR_A = 40/50 = 0{,}8$; $TPR_B = 24/40 = 0{,}6$; chênh lệch 0,2.`,
 ct: R`$$\text{Equal opportunity: } TPR_A = TPR_B, \qquad TPR = \frac{TP}{TP+FN}$$$$\text{Demographic parity: tỉ lệ chọn bằng nhau}, \qquad \text{Quy tắc 4/5: } \frac{\text{tỉ lệ chọn thấp}}{\text{tỉ lệ chọn cao}} \ge 0{,}8$$`,
 lt: R`<ul><li>Equal opportunity: người <b>đủ năng lực</b> ở mọi nhóm có cơ hội được chọn như nhau.</li><li>Bỏ cột giới tính chưa đủ, vì còn đặc trưng đại diện (proxy) như trường học, khoảng nghỉ việc.</li><li>Tuyển dụng thuộc nhóm <b>rủi ro cao</b> theo EU AI Act: cần con người giám sát, ghi log, quản lý rủi ro.</li></ul>`,
 g: R`<ol><li>TPR chỉ xét người đủ năng lực.</li><li>A: 0,8; B: 0,6.</li><li>$0{,}8 - 0{,}6 = 0{,}2$: người giỏi ở nhóm B bị bỏ sót nhiều gấp đôi (40% so với 20%).</li></ol>`},

{id: 'D40', t: 'behav', lv: 2,
 q: R`Bạn thấy đồng nghiệp vừa dán danh sách khách hàng thật (tên, số điện thoại) vào một chatbot công cộng để nhờ làm báo cáo. Việc nên làm <b>trước tiên</b>?`,
 o: [R`Bỏ qua vì không phải việc của mình`, R`Đăng lên nhóm chung toàn công ty để cảnh cáo`, R`Nhắc riêng để dừng ngay, cùng báo cho bộ phận bảo mật theo quy trình, rồi gợi ý cách làm an toàn`, R`Tự đăng nhập tài khoản của đồng nghiệp để xóa hội thoại`], a: 2,
 w: [R`Để rủi ro dữ liệu tiếp diễn.`, R`Bêu tên công khai, dễ làm lộ thêm và khiến người khác giấu lỗi.`, null, R`Truy cập trái phép và có thể xóa mất bằng chứng.`],
 k: R`Dừng thiệt hại, báo đúng kênh, đưa giải pháp; không che giấu và không bêu xấu.`,
 ct: R`<p>Khung trả lời câu tình huống: <b>Dừng</b> thiệt hại → <b>Báo</b> sớm, đúng người, có dữ kiện → <b>Khắc phục</b> → <b>Phòng ngừa</b> lặp lại.</p>`,
 lt: R`<ul><li>Dữ liệu gửi lên dịch vụ ngoài có thể bị lưu lại; chỉ dùng công cụ được công ty phê duyệt.</li><li>Khi chọn đáp án, loại phương án: im lặng, đổ lỗi, làm sau lưng, phản ứng cực đoan.</li><li>Phương án đúng thường vừa giữ nguyên tắc, vừa hợp tác và có bước tiếp theo cụ thể.</li></ul>`,
 g: R`<ol><li>Dữ liệu cá nhân đã ra ngoài → đây là sự cố, phải báo chứ không chỉ nhắc nhau.</li><li>Nhắc riêng và trực tiếp để dừng ngay.</li><li>Gợi ý thay thế: công cụ nội bộ hoặc dữ liệu đã khử nhận dạng.</li></ol>`}
];
const sec = (t, h) => `<h4>${t}</h4>${h}`;
Q.forEach(q => {
  q.id = q.id.replace(/^D(\d+)$/, 'CT$1');
  q.dt = 'Công thức, lý thuyết và cách giải';
  q.ct = q.ct.replace(/,?\s*\\q?quad\s*/g, () => '$$$$'); // mỗi công thức một dòng cho màn hình hẹp
  q.d = sec('Công thức cần nhớ', q.ct) + sec('Lý thuyết', q.lt) + sec('Giải từng bước', q.g);
});
window.BANK_CT = Q;
})();
