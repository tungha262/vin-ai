/* Sổ tay kiến thức: Claude biên soạn. Công thức viết dạng $...$ (KaTeX). */
(() => {
const R = String.raw;
window.KT = {topics: [
/* ================= MODULE A ================= */
{key: 'prob', m: 'A', name: 'Xác suất & Bayes', cd: ['cd-T03'], html: R`
<h3>Công thức cốt lõi</h3>
<ul>
<li>Biến cố đối: $P(\bar A) = 1 - P(A)$. Thấy chữ <b>"ít nhất một"</b> thì tính $1 - P(\text{không có cái nào})$.</li>
<li>Cộng: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.</li>
<li>Độc lập: $P(A \cap B) = P(A)\,P(B)$. Lặp $n$ lần độc lập, mỗi lần xác suất $p$: $P(\text{ít nhất 1}) = 1-(1-p)^n$.</li>
<li>Có điều kiện: $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.</li>
</ul>
<h3>Định lý Bayes và tỉ lệ nền</h3>
$$P(\text{bệnh} \mid +) = \frac{P(+ \mid \text{bệnh})\,P(\text{bệnh})}{P(+ \mid \text{bệnh})P(\text{bệnh}) + P(+ \mid \text{khỏe})P(\text{khỏe})}$$
<div class="box">Cách nhẩm nhanh: tưởng tượng <b>10.000 người</b>. Bệnh 1% thì có 100 người bệnh, độ nhạy 90% bắt được 90 người. 9.900 người khỏe, FPR 5% báo nhầm 495 người. Vậy $P(\text{bệnh}\mid +) = 90/(90+495) \approx 15{,}4\%$.</div>
<div class="trap">Bẫy kinh điển: nhầm $P(+\mid\text{bệnh})$ (độ nhạy) với $P(\text{bệnh}\mid +)$. Bệnh càng hiếm, kết quả dương tính càng dễ là báo nhầm.</div>
<h3>Tổ hợp</h3>
<ul>
<li>Có thứ tự / có vai trò (trưởng, phó): chỉnh hợp $A_n^k = \dfrac{n!}{(n-k)!}$.</li>
<li>Không thứ tự (chọn nhóm): tổ hợp $C_n^k = \dfrac{n!}{k!(n-k)!}$.</li>
</ul>
<h3>Phân phối hay gặp</h3>
<div class="tw"><table><tr><th>Phân phối</th><th>Dùng khi</th><th>Công thức</th><th>Kỳ vọng · phương sai</th></tr>
<tr><td>Bernoulli</td><td>1 lần thử đúng/sai</td><td>$P(1)=p$</td><td>$p$ · $p(1-p)$</td></tr>
<tr><td>Nhị thức</td><td>số lần thành công trong $n$ lần</td><td>$C_n^k p^k (1-p)^{n-k}$</td><td>$np$ · $np(1-p)$</td></tr>
<tr><td>Poisson</td><td>số sự kiện / đơn vị thời gian</td><td>$\dfrac{\lambda^k e^{-\lambda}}{k!}$</td><td>$\lambda$ · $\lambda$</td></tr>
<tr><td>Chuẩn</td><td>đại lượng liên tục, tổng nhiều yếu tố</td><td>$\mathcal N(\mu,\sigma^2)$</td><td>$\mu$ · $\sigma^2$</td></tr></table></div>
<p>Kỳ vọng tuyến tính: $E[aX+b] = aE[X]+b$; $\mathrm{Var}(aX+b) = a^2\mathrm{Var}(X)$.</p>`},

{key: 'stat', m: 'A', name: 'Thống kê & A/B test', cd: ['cd-T04'], html: R`
<h3>Mô tả dữ liệu</h3>
<ul><li>Trung bình nhạy với ngoại lai; <b>trung vị</b> bền vững hơn (lương, độ trễ, giá nhà).</li>
<li>Quy tắc 68–95–99,7 cho phân phối chuẩn: $\mu \pm 1\sigma$ chứa ~68%, $\pm 2\sigma$ ~95%, $\pm 3\sigma$ ~99,7%.</li>
<li>Độ trễ hệ thống dùng phân vị: p95 = 800 ms nghĩa là 95% request nhanh hơn hoặc bằng 800 ms.</li></ul>
<h3>Sai số chuẩn và khoảng tin cậy</h3>
$$SE = \frac{\sigma}{\sqrt n}, \qquad CI_{95\%} = \bar x \pm 1{,}96\cdot SE$$
<p>Muốn khoảng tin cậy hẹp đi một nửa phải tăng cỡ mẫu <b>gấp 4</b>.</p>
<h3>Kiểm định giả thuyết</h3>
<div class="tw"><table><tr><th></th><th>$H_0$ đúng</th><th>$H_0$ sai</th></tr>
<tr><td>Bác bỏ $H_0$</td><td>Sai lầm loại I ($\alpha$), báo động giả</td><td>Đúng (power $=1-\beta$)</td></tr>
<tr><td>Không bác bỏ</td><td>Đúng</td><td>Sai lầm loại II ($\beta$), bỏ sót</td></tr></table></div>
<ul><li>p-value &lt; $\alpha$ thì bác bỏ $H_0$. <b>p-value không phải xác suất $H_0$ đúng.</b></li>
<li>Tăng cỡ mẫu (giữ $\alpha$) thì power tăng, $\beta$ giảm.</li>
<li>Có ý nghĩa thống kê chưa chắc có ý nghĩa thực tế: xem độ lớn hiệu ứng.</li></ul>
<h3>Thiết kế A/B test</h3>
<p>Cỡ mẫu mỗi nhóm (xấp xỉ, $\alpha=0{,}05$, power 80%): $n \approx \dfrac{16\,p(1-p)}{\delta^2}$ với $\delta$ là mức chênh tuyệt đối muốn phát hiện.</p>
<div class="trap">Bẫy: <b>nhìn trộm</b> (xem kết quả mỗi ngày, dừng khi p &lt; 0,05) làm tăng sai lầm loại I. <b>So sánh nhiều chỉ số</b> cùng lúc cũng vậy, cần hiệu chỉnh (Bonferroni: $\alpha/m$). <b>SRM</b> (tỉ lệ chia nhóm lệch so với thiết kế, ví dụ 50/50 thành 47/53) là dấu hiệu lỗi kỹ thuật, kết quả không tin được.</div>
<h3>Tương quan và nhân quả</h3>
<p>Pearson $r \in [-1, 1]$; $r = 0$ chỉ nghĩa là không có quan hệ <b>tuyến tính</b>. Nghịch lý Simpson: xu hướng trong từng nhóm có thể đảo ngược khi gộp các nhóm do tỉ lệ phân bổ khác nhau.</p>`},

{key: 'linalg', m: 'A', name: 'Đại số tuyến tính', cd: ['cd-T01'], html: R`
<h3>Vector</h3>
<ul><li>Tích vô hướng $u\cdot v = \sum u_i v_i$; chuẩn $\|u\| = \sqrt{u \cdot u}$.</li>
<li>Cosine similarity $\cos\theta = \dfrac{u\cdot v}{\|u\|\,\|v\|} \in [-1,1]$, đo <b>hướng</b>, bỏ qua độ dài. Vector đã chuẩn hóa thì cosine = tích vô hướng.</li></ul>
<h3>Ma trận</h3>
<ul><li>Nhân $(m\times n)\cdot(n\times p) = (m\times p)$: số cột trái phải bằng số hàng phải.</li>
<li>$(AB)^T = B^T A^T$; $(AB)^{-1} = B^{-1}A^{-1}$; phép nhân ma trận <b>không giao hoán</b>.</li>
<li>Ma trận $2\times2$: $\det\begin{bmatrix}a&b\\c&d\end{bmatrix} = ad - bc$, $\;A^{-1} = \dfrac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$.</li>
<li>$\det A = 0$ ⇔ không khả nghịch ⇔ các cột phụ thuộc tuyến tính ⇔ hạng &lt; n.</li>
<li>Ma trận trực giao: $Q^TQ = I$ nên $Q^{-1} = Q^T$.</li></ul>
<h3>Trị riêng, vector riêng</h3>
$$A v = \lambda v, \qquad \det(A - \lambda I) = 0$$
<div class="box">Mẹo ma trận $2\times2$: $\lambda_1+\lambda_2 = \mathrm{tr}(A)$ và $\lambda_1\lambda_2 = \det A$. Ví dụ $\begin{bmatrix}2&1\\1&2\end{bmatrix}$: tổng 4, tích 3, nên $\lambda = 1, 3$.</div>
<h3>PCA và SVD</h3>
<ul><li>PCA tìm hướng có <b>phương sai lớn nhất</b> = vector riêng của ma trận hiệp phương sai; trị riêng = phương sai theo hướng đó.</li>
<li>Tỉ lệ phương sai giữ lại với $k$ thành phần: $\dfrac{\lambda_1+\dots+\lambda_k}{\sum_i \lambda_i}$.</li>
<li>Phải <b>chuẩn hóa</b> dữ liệu trước PCA nếu các đặc trưng khác đơn vị.</li>
<li>SVD: $A = U\Sigma V^T$; giữ $k$ giá trị kỳ dị lớn nhất cho xấp xỉ hạng thấp tốt nhất (nén ảnh, LoRA dựa trên ý tưởng hạng thấp).</li></ul>
<p>Số tham số lớp Linear $n_{in}\to n_{out}$: $n_{in}\cdot n_{out} + n_{out}$ (bias).</p>`},

{key: 'calc', m: 'A', name: 'Giải tích & tối ưu', cd: ['cd-T02'], html: R`
<h3>Đạo hàm cần thuộc</h3>
<div class="tw"><table><tr><th>Hàm</th><th>Đạo hàm</th></tr>
<tr><td>$x^n$</td><td>$n x^{n-1}$</td></tr><tr><td>$e^x$ · $\ln x$</td><td>$e^x$ · $1/x$</td></tr>
<tr><td>Sigmoid $\sigma(x)=\frac{1}{1+e^{-x}}$</td><td>$\sigma(x)(1-\sigma(x))$, lớn nhất $0{,}25$ tại $x=0$</td></tr>
<tr><td>$\tanh x$</td><td>$1-\tanh^2 x$, lớn nhất 1</td></tr>
<tr><td>ReLU $\max(0,x)$</td><td>1 nếu $x&gt;0$, 0 nếu $x&lt;0$</td></tr></table></div>
<p><b>Quy tắc chuỗi:</b> $\dfrac{d}{dx} f(g(x)) = f'(g(x))\,g'(x)$. Lan truyền ngược chính là quy tắc chuỗi áp dụng từ đầu ra ngược về.</p>
<h3>Gradient, Hessian</h3>
<ul><li>Gradient $\nabla f$ = vector đạo hàm riêng, chỉ hướng tăng nhanh nhất.</li>
<li>Tại điểm $\nabla f = 0$: Hessian có trị riêng đều dương → cực tiểu; đều âm → cực đại; <b>trái dấu → điểm yên ngựa</b>.</li></ul>
<h3>Gradient descent và biến thể</h3>
$$w \leftarrow w - \eta\,\nabla L(w)$$
<ul><li>$\eta$ quá lớn: dao động, phân kỳ, NaN. Quá nhỏ: hội tụ rất chậm.</li>
<li>Momentum: cộng dồn hướng cũ, giảm zigzag.</li>
<li>Adam: $m_t$ (trung bình gradient) + $v_t$ (trung bình bình phương gradient) + hiệu chỉnh bias; mặc định $\eta=10^{-3}, \beta_1=0{,}9, \beta_2=0{,}999$. Là phương pháp <b>bậc một</b>.</li></ul>
<h3>Softmax và cross-entropy</h3>
$$\mathrm{softmax}(z)_i = \frac{e^{z_i/T}}{\sum_j e^{z_j/T}}, \qquad L_{CE} = -\log p_{\text{đúng}}$$
<ul><li>Trừ $\max(z)$ trước khi lấy mũ để không tràn số; kết quả không đổi.</li>
<li>Sigmoid + BCE hoặc softmax + CE: gradient theo logit là $p - y$.</li>
<li>$T \to 0$: gần argmax (tất định); $T$ lớn: phân phối phẳng, đa dạng hơn.</li></ul>`},

{key: 'quant', m: 'A', name: 'Định lượng tài nguyên AI', cd: ['cd-T11'], html: R`
<h3>Bộ nhớ mô hình</h3>
<div class="tw"><table><tr><th>Định dạng</th><th>Byte/tham số</th><th>Mô hình 7B</th></tr>
<tr><td>FP32</td><td>4</td><td>28 GB</td></tr><tr><td>FP16 / BF16</td><td>2</td><td>14 GB</td></tr>
<tr><td>INT8</td><td>1</td><td>7 GB</td></tr><tr><td>INT4</td><td>0,5</td><td>3,5 GB</td></tr></table></div>
<ul><li>Huấn luyện đầy đủ với Adam (mixed precision): khoảng <b>16 byte/tham số</b> (trọng số, gradient, $m$, $v$, bản FP32), chưa tính activation.</li>
<li>KV cache: $2 \times \text{số tầng} \times d_{model} \times \text{độ dài chuỗi} \times \text{batch} \times \text{byte}$.</li>
<li>1 GB = $10^9$ byte; 1 GiB = $2^{30} \approx 1{,}074\cdot10^9$ byte.</li></ul>
<h3>Chi phí token</h3>
$$\text{Chi phí} = \frac{\text{token vào}}{10^6}\times \text{giá vào} + \frac{\text{token ra}}{10^6}\times\text{giá ra}$$
<p>Token đầu ra thường đắt gấp 3–5 lần token đầu vào. Giảm chi phí: rút ngắn câu trả lời, prompt caching, dùng model nhỏ cho câu dễ (routing), cache câu trả lời.</p>
<h3>Thông lượng và độ trễ</h3>
<ul><li>Định luật Little: số request đồng thời $= \text{tốc độ đến} \times \text{thời gian xử lý}$.</li>
<li>Batching tăng thông lượng (token/s tổng) nhưng có thể tăng độ trễ từng request.</li>
<li>TTFT (time to first token) quyết định cảm giác "nhanh"; streaming giúp người dùng thấy chữ sớm.</li>
<li>Độ trễ trung bình có cache: $h\cdot t_{cache} + (1-h)(t_{cache}+t_{db})$ với $h$ là hit rate.</li></ul>
<h3>ROI</h3>
$$ROI = \frac{\text{Lợi ích} - \text{Chi phí}}{\text{Chi phí}}$$`},

/* ================= MODULE B ================= */
{key: 'py', m: 'B', name: 'Python', cd: ['cd-T05'], html: R`
<h3>Mutable, aliasing</h3>
<ul><li><code>b = a</code> với list chỉ tạo thêm tên, cùng một đối tượng. Copy nông: <code>a[:]</code>, <code>list(a)</code>, <code>a.copy()</code>; copy sâu: <code>copy.deepcopy</code>.</li>
<li><code>[[0]*3]*3</code> tạo 3 tham chiếu tới <b>cùng một</b> hàng. Dùng <code>[[0]*3 for _ in range(3)]</code>.</li>
<li>Tham số mặc định chỉ tạo một lần: <code>def f(x, a=[])</code> dùng chung list giữa các lần gọi. Dùng <code>a=None</code>.</li>
<li><code>==</code> so sánh giá trị, <code>is</code> so sánh danh tính đối tượng.</li></ul>
<h3>Slicing, chuỗi</h3>
<ul><li><code>s[a:b]</code> lấy từ a đến b−1; <code>s[-3:]</code> 3 phần tử cuối; <code>s[::-1]</code> đảo ngược.</li>
<li>Chuỗi bất biến: <code>s.upper()</code> trả về chuỗi mới.</li></ul>
<h3>Hàm, generator, closure</h3>
<ul><li>Generator <code>(x for x in ...)</code> chỉ duyệt được <b>một lần</b>; lần hai rỗng.</li>
<li>Closure bắt biến theo tên, không theo giá trị: <code>[lambda: i for i in range(3)]</code> đều trả về 2. Sửa: <code>lambda i=i: i</code>.</li>
<li><code>*args</code> nhận tuple, <code>**kwargs</code> nhận dict.</li></ul>
<h3>Ngoại lệ</h3>
<p><code>try → except</code> (khi lỗi) <code>→ else</code> (khi không lỗi) <code>→ finally</code> (luôn chạy, kể cả khi có <code>return</code> trong try).</p>
<h3>dict, set, Counter</h3>
<ul><li>dict giữ thứ tự chèn (Python 3.7+). <code>d.get(k, 0)</code> tránh KeyError.</li>
<li><code>collections.Counter(words).most_common(k)</code>; <code>defaultdict(list)</code> để gom nhóm.</li>
<li>dataclass với trường list: <code>field(default_factory=list)</code>.</li></ul>`},

{key: 'algo', m: 'B', name: 'Cấu trúc dữ liệu & Big-O', cd: ['cd-T07'], html: R`
<h3>Độ phức tạp các thao tác</h3>
<div class="tw"><table><tr><th>Cấu trúc</th><th>Tra cứu</th><th>Thêm</th><th>Ghi chú</th></tr>
<tr><td>list</td><td><code>x in lst</code>: $O(n)$; theo chỉ số $O(1)$</td><td>append $O(1)$; insert(0) $O(n)$</td><td></td></tr>
<tr><td>dict / set</td><td>$O(1)$ trung bình</td><td>$O(1)$</td><td>bảng băm, xấu nhất $O(n)$</td></tr>
<tr><td>heap (heapq)</td><td>min $O(1)$</td><td>push/pop $O(\log n)$</td><td>top-k: heap kích thước k, $O(n\log k)$</td></tr>
<tr><td>deque</td><td></td><td>hai đầu $O(1)$</td><td>hàng đợi BFS</td></tr></table></div>
<h3>Thuật toán</h3>
<ul><li>Tìm kiếm nhị phân trên mảng <b>đã sắp xếp</b>: $O(\log n)$; 1 triệu phần tử cần ~20 bước ($2^{20}\approx10^6$).</li>
<li>Sắp xếp: merge sort $O(n\log n)$ mọi trường hợp; quicksort trung bình $O(n\log n)$, xấu nhất $O(n^2)$. Python dùng Timsort, ổn định.</li>
<li>Hai con trỏ trên mảng đã sắp xếp: tìm cặp có tổng bằng target trong $O(n)$.</li>
<li>Stack: kiểm tra ngoặc, undo. Queue/BFS: đường đi ngắn nhất trên đồ thị không trọng số.</li>
<li>Đệ quy Fibonacci ngây thơ $O(2^n)$; ghi nhớ (memoization) còn $O(n)$.</li></ul>
<h3>Đếm Big-O nhanh</h3>
<ul><li>Hai vòng lồng nhau trên n: $O(n^2)$ (kể cả <code>for j in range(i, n)</code>).</li>
<li>Biến nhân đôi mỗi bước (<code>j *= 2</code>): $O(\log n)$.</li>
<li>Bỏ hằng số và số hạng nhỏ: $O(3n^2 + 5n) = O(n^2)$.</li></ul>`},

{key: 'np', m: 'B', name: 'NumPy', cd: ['cd-T07'], html: R`
<h3>Shape và axis</h3>
<ul><li><code>A.shape == (2, 3)</code>: 2 hàng, 3 cột. <code>A.sum(axis=0)</code> gộp theo hàng, còn shape <code>(3,)</code>; <code>axis=1</code> còn <code>(2,)</code>.</li>
<li><code>keepdims=True</code> giữ chiều để broadcast tiếp, ví dụ chuẩn hóa theo hàng.</li>
<li><code>reshape(-1, 1)</code>: tự suy ra số hàng, 1 cột.</li></ul>
<h3>Broadcasting</h3>
<div class="box">So shape <b>từ phải sang trái</b>; hai chiều khớp khi bằng nhau hoặc một bên bằng 1; mảng ít chiều được thêm 1 ở bên trái. Ví dụ $(3,1) + (4,) \to (3,1)+(1,4) \to (3,4)$. $(2,3) + (2,)$ thì <b>lỗi</b> vì 3 ≠ 2.</div>
<h3>Phép toán</h3>
<ul><li><code>A * B</code>: nhân từng phần tử (cần shape tương thích). <code>A @ B</code>: nhân ma trận $(m,n)@(n,p)$.</li>
<li>Mặt nạ boolean: <code>x[x &lt; 0] = 0</code>; đếm: <code>(x &gt; 0).sum()</code>; <code>np.where(cond, a, b)</code>.</li>
<li>Đếm TP: <code>np.sum((y_true == 1) &amp; (y_pred == 1))</code>. Dùng <code>&amp;</code>, không dùng <code>and</code>.</li></ul>
<h3>View và copy</h3>
<p>Slicing <code>a[:2]</code> trả về <b>view</b>: sửa view làm đổi mảng gốc. Indexing bằng list hoặc mặt nạ trả về <b>copy</b>. Muốn chắc chắn dùng <code>.copy()</code>.</p>
<h3>Vector hóa</h3>
<p>Thay vòng lặp Python bằng phép toán trên cả mảng: nhanh hơn hàng chục đến hàng trăm lần vì chạy bằng C.</p>`},

{key: 'pd', m: 'B', name: 'Pandas', cd: ['cd-T06'], html: R`
<h3>Chọn dữ liệu</h3>
<ul><li><code>df.loc[hàng, cột]</code> theo <b>nhãn</b>, lát cắt <b>bao gồm</b> đầu cuối: <code>df.loc[0:3]</code> ra 4 dòng (index mặc định).</li>
<li><code>df.iloc[0:3]</code> theo <b>vị trí</b>, không gồm cuối: 3 dòng.</li>
<li>Gán có điều kiện: <code>df.loc[df['age'] &gt; 30, 'salary'] = 0</code>. Tránh <code>df[cond]['col'] = ...</code> (chained assignment, có thể không sửa df gốc).</li>
<li>Kết hợp điều kiện: <code>(df.a &gt; 1) &amp; (df.b == 'x')</code>, có ngoặc.</li></ul>
<h3>groupby</h3>
<ul><li><code>df.groupby('store')['revenue'].sum()</code>: một dòng mỗi nhóm.</li>
<li><code>.agg(['sum','mean'])</code> nhiều phép gộp; <code>.transform('mean')</code> trả về <b>cùng số dòng</b> với df (để tạo cột so với trung bình nhóm).</li>
<li><code>pivot_table(index=, columns=, values=, aggfunc=)</code>.</li></ul>
<h3>merge</h3>
<ul><li><code>how='inner'</code> chỉ khóa có ở cả hai; <code>'left'</code> giữ mọi dòng bên trái.</li>
<li>Khóa bên phải bị trùng thì số dòng <b>tăng lên</b> (nhân bản). Kiểm tra bằng <code>validate='one_to_one'</code>.</li></ul>
<h3>Dữ liệu thiếu, kiểu dữ liệu</h3>
<ul><li><code>df.isna().sum()</code> đếm NaN từng cột. <code>mean()</code>, <code>sum()</code> mặc định <b>bỏ qua NaN</b>; <code>count()</code> không đếm NaN.</li>
<li><code>pd.to_datetime</code> rồi <code>.dt.month</code>, <code>.dt.dayofweek</code>; <code>resample('W')</code> theo tuần.</li></ul>`},

{key: 'sql', m: 'B', name: 'SQL & caching', cd: ['cd-T08'], html: R`
<h3>Thứ tự thực thi logic</h3>
<p><code>FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT</code>. Vì vậy WHERE không dùng được alias của SELECT hay hàm gộp; lọc theo hàm gộp dùng <b>HAVING</b>.</p>
<h3>JOIN</h3>
<ul><li>INNER: chỉ dòng khớp. LEFT: giữ mọi dòng bảng trái, phần không khớp là NULL.</li>
<li>Anti-join (khách chưa đặt hàng): <code>LEFT JOIN orders o ON ... WHERE o.id IS NULL</code> hoặc <code>NOT EXISTS</code>.</li>
<li>Điều kiện trên bảng phải đặt ở WHERE sẽ biến LEFT JOIN thành INNER JOIN; muốn giữ thì đặt trong ON.</li></ul>
<h3>NULL</h3>
<ul><li><code>col = NULL</code> luôn không đúng; dùng <code>IS NULL</code>.</li>
<li><code>COUNT(*)</code> đếm mọi dòng; <code>COUNT(col)</code> bỏ NULL; <code>AVG</code> bỏ NULL.</li>
<li><code>NOT IN (subquery có NULL)</code> trả về rỗng: dùng NOT EXISTS.</li></ul>
<h3>Window function</h3>
<pre><code>ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC)  -- đơn mới nhất = 1
LAG(revenue) OVER (ORDER BY day)                                       -- giá trị hôm trước
SUM(revenue) OVER (ORDER BY day ROWS UNBOUNDED PRECEDING)               -- lũy kế</code></pre>
<p>Window không gộp dòng (khác GROUP BY). RANK có nhảy số khi hòa; DENSE_RANK không nhảy.</p>
<h3>Index và cache</h3>
<ul><li>B-tree index cho tra cứu $O(\log n)$ thay vì quét toàn bảng; chỉ mục ghép dùng được theo <b>tiền tố trái</b>.</li>
<li>Cache-aside: đọc cache, miss thì đọc DB rồi ghi cache với TTL. Độ trễ TB $= h\,t_c + (1-h)(t_c + t_{db})$.</li></ul>`},

/* ================= MODULE C ================= */
{key: 'ml', m: 'C', name: 'Học máy & đánh giá', cd: ['cd-T09'], html: R`
<h3>Ma trận nhầm lẫn và chỉ số</h3>
$$P = \frac{TP}{TP+FP}, \quad R = \frac{TP}{TP+FN}, \quad F_1 = \frac{2PR}{P+R}, \quad FPR = \frac{FP}{FP+TN}$$
<ul><li>Precision đi theo <b>cột dự đoán dương</b>, phạt báo nhầm (FP). Recall đi theo <b>hàng thực tế dương</b>, phạt bỏ sót (FN).</li>
<li>Bỏ sót nguy hiểm (ung thư, gian lận) → ưu tiên Recall. Báo nhầm tốn kém (khóa thẻ, spam) → ưu tiên Precision.</li>
<li>Tăng ngưỡng: Precision thường tăng, Recall giảm.</li>
<li>ROC-AUC: xác suất ca dương được chấm cao hơn ca âm; 0,5 = ngẫu nhiên. Dữ liệu <b>mất cân bằng nặng</b>: dùng PR-AUC, F1; không dùng Accuracy.</li>
<li>Hồi quy: MAE bền với ngoại lai; RMSE phạt nặng sai số lớn ($RMSE \ge MAE$).</li></ul>
<h3>Bias–variance</h3>
<div class="tw"><table><tr><th>Dấu hiệu</th><th>Chẩn đoán</th><th>Cách chữa</th></tr>
<tr><td>Train tốt, test kém</td><td>Overfitting (variance cao)</td><td>Thêm dữ liệu, L1/L2, dropout, early stopping, giảm độ phức tạp</td></tr>
<tr><td>Cả hai đều kém</td><td>Underfitting (bias cao)</td><td>Mô hình mạnh hơn, thêm đặc trưng, giảm điều hòa</td></tr></table></div>
<p>L1 (Lasso) đẩy trọng số về <b>đúng 0</b> (chọn đặc trưng); L2 (Ridge) thu nhỏ về gần 0.</p>
<h3>Chia dữ liệu, rò rỉ</h3>
<ul><li>Mọi bước <b>fit</b> (scaler, chọn đặc trưng, điền thiếu) chỉ trên tập train; dùng Pipeline trong cross-validation.</li>
<li>Dữ liệu chuỗi thời gian: chia theo thời gian (TimeSeriesSplit), không xáo trộn.</li>
<li>Độ chính xác cao bất thường (98–99%) là dấu hiệu nghi rò rỉ.</li></ul>
<h3>Thuật toán</h3>
<ul><li>Bagging / Random Forest: cây độc lập song song, giảm <b>variance</b>; chọn ngẫu nhiên đặc trưng để giảm tương quan giữa các cây.</li>
<li>Boosting (XGBoost, LightGBM): cây tuần tự khớp phần dư, giảm <b>bias</b>.</li>
<li>SVM: tối đa lề $2/\|w\|$; $C$ lớn → lề hẹp, dễ overfit; kernel trick tính $K(x,z)$ không cần $\phi(x)$.</li>
<li>k-means: cần chọn K trước, nhạy khởi tạo (k-means++), cực tiểu cục bộ. kNN và SVM nhạy thang đo: chuẩn hóa trước.</li></ul>`},

{key: 'dl', m: 'C', name: 'Deep learning', cd: ['cd-T09', 'cd-T02'], html: R`
<h3>Hàm kích hoạt và gradient</h3>
<ul><li>Sigmoid/tanh bão hòa → <b>vanishing gradient</b> ($\sigma' \le 0{,}25$). ReLU có đạo hàm 1 ở miền dương.</li>
<li>Exploding gradient (loss NaN): gradient clipping, giảm learning rate.</li></ul>
<h3>CNN</h3>
$$H_{out} = \left\lfloor \frac{H_{in} - K + 2P}{S} \right\rfloor + 1, \qquad \#\text{tham số} = (K\cdot K\cdot C_{in} + 1)\cdot C_{out}$$
<ul><li>Kết nối cục bộ + chia sẻ trọng số → ít tham số, nhận mẫu ở mọi vị trí.</li>
<li>Max pooling giảm kích thước, tăng tính bất biến với dịch chuyển nhỏ.</li>
<li>ResNet: $y = F(x) + x$; gradient có số hạng $+I$ chảy thẳng; chữa hiện tượng <b>suy giảm</b> (degradation), không phải overfitting.</li></ul>
<h3>RNN, LSTM</h3>
<p>$c_t = f_t \odot c_{t-1} + i_t \odot \tilde c_t$; $h_t = o_t \odot \tanh(c_t)$. Cổng quên $f_t$ quyết định giữ bao nhiêu $c_{t-1}$; cell state truyền gradient qua phép cộng nên ít bị triệt tiêu.</p>
<h3>Huấn luyện</h3>
<ul><li>Dropout (inverted): tắt ngẫu nhiên khi train, scale $1/(1-p)$; khi suy luận dùng đủ nơ-ron.</li>
<li>BatchNorm: train dùng thống kê batch, eval dùng running mean/var. Quên <code>model.eval()</code> → kết quả dao động. <code>torch.no_grad()</code> mới tắt tính gradient.</li>
<li>Transfer learning ít dữ liệu: đóng băng backbone, train head mới, rồi mở dần vài tầng với LR nhỏ.</li>
<li>Knowledge distillation: softmax của thầy với $T&gt;1$ cho "dark knowledge".</li></ul>`},

{key: 'llm', m: 'C', name: 'LLM & Transformer', cd: ['cd-T10'], html: R`
<h3>Attention</h3>
$$\mathrm{Attention}(Q,K,V) = \mathrm{softmax}\!\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$
<ul><li>Chia $\sqrt{d_k}$ vì phương sai $q\cdot k$ tăng theo $d_k$; tránh softmax bão hòa.</li>
<li>Độ phức tạp $O(n^2 d)$ theo độ dài chuỗi $n$.</li>
<li>Self-attention không biết thứ tự → cần positional encoding (sin/cos, RoPE).</li>
<li>Decoder dùng causal mask: token chỉ nhìn các token trước.</li></ul>
<h3>Sinh văn bản</h3>
<ul><li>Temperature thấp → tất định; cao → đa dạng, dễ bịa. Top-k: chỉ lấy k token cao nhất. Top-p (nucleus): tập nhỏ nhất có tổng xác suất ≥ p.</li>
<li>KV cache: lưu K, V của token cũ để không tính lại; đổi lại tốn VRAM theo độ dài ngữ cảnh.</li>
<li>Context window tính <b>cả</b> token đầu vào và đầu ra. Tiếng Việt thường tốn nhiều token hơn tiếng Anh cho cùng nội dung.</li></ul>
<h3>Huấn luyện và tinh chỉnh</h3>
<ul><li>Pretrain (dự đoán token tiếp theo) → SFT (học theo ví dụ) → RLHF/DPO (căn chỉnh theo sở thích con người).</li>
<li>PPO clip tỉ lệ $\pi_{mới}/\pi_{cũ}$ trong $[1-\varepsilon,1+\varepsilon]$; phạt KL để không trôi xa mô hình gốc.</li>
<li>LoRA: $W + BA$, $B\in\mathbb R^{d\times r}, A\in\mathbb R^{r\times k}$, số tham số huấn luyện $r(d+k)$.</li>
<li>Quantization INT8/INT4: giảm bộ nhớ 2–4 lần, có thể giảm nhẹ chất lượng.</li></ul>
<h3>Chọn giải pháp</h3>
<div class="tw"><table><tr><th>Nhu cầu</th><th>Giải pháp</th></tr>
<tr><td>Kiến thức thay đổi thường xuyên, cần dẫn nguồn</td><td>RAG</td></tr>
<tr><td>Đổi văn phong, định dạng, hành vi cố định</td><td>Fine-tune (LoRA)</td></tr>
<tr><td>Bài toán đơn giản, ít dữ liệu</td><td>Prompt engineering, few-shot</td></tr></table></div>`},

{key: 'rag', m: 'C', name: 'RAG & AI Agent', cd: ['cd-T10'], html: R`
<h3>Pipeline RAG</h3>
<p>Tách tài liệu (chunking) → embedding → lưu vector DB → truy xuất top-k → (rerank) → đưa vào prompt → LLM trả lời kèm trích dẫn.</p>
<ul><li>Chunk quá nhỏ mất ngữ cảnh, quá lớn loãng và tốn token; dùng overlap 10–20%.</li>
<li><b>Hybrid search</b>: BM25 (khớp từ khóa, mã sản phẩm, mã lỗi) + vector (ngữ nghĩa). Reranker cross-encoder chính xác hơn nhưng chậm: chỉ chạy trên top 20–50.</li></ul>
<h3>Đánh giá</h3>
<ul><li>Truy xuất: $\text{recall@}k = \dfrac{\text{số tài liệu liên quan trong top-}k}{\text{tổng số tài liệu liên quan}}$; precision@k; MRR; nDCG (có tính vị trí, giảm theo $\log_2(\text{rank}+1)$).</li>
<li>Sinh: <b>faithfulness</b> (câu trả lời có dựa trên ngữ cảnh không), answer relevance, context precision.</li></ul>
<h3>Agent</h3>
<ul><li>ReAct: Suy nghĩ → Hành động (gọi tool) → Quan sát → lặp. Luôn đặt <b>giới hạn số bước</b>, timeout, ngân sách token.</li>
<li>Quyền tối thiểu cho từng tool; hành động không hoàn tác (xóa, gửi, thanh toán) cần con người duyệt (HITL); ghi log mọi lần gọi tool.</li></ul>
<h3>An toàn</h3>
<ul><li><b>Prompt injection</b> trực tiếp (người dùng) và gián tiếp (lệnh giấu trong tài liệu, email, web được truy xuất). Coi nội dung truy xuất là dữ liệu, không phải lệnh; tách quyền; lọc đầu ra.</li>
<li>Không đưa bí mật vào system prompt (có thể bị lộ).</li>
<li>Kiểm tra và làm sạch đầu ra trước khi chạy như code, SQL hay HTML.</li></ul>`},

{key: 'ops', m: 'C', name: 'MLOps & sản phẩm AI', cd: ['cd-T11'], html: R`
<h3>Drift</h3>
<ul><li><b>Data drift</b>: $P(X)$ đổi (ảnh từ camera mới, khách hàng mới).</li>
<li><b>Concept drift</b>: $P(Y\mid X)$ đổi (chính sách mới làm hành vi mua đổi dù đầu vào giống cũ).</li>
<li>Phát hiện: PSI, KS-test, theo dõi phân phối độ tin cậy, chỉ số khi có nhãn trễ.</li></ul>
<h3>Triển khai an toàn</h3>
<div class="tw"><table><tr><th>Cách</th><th>Ý tưởng</th></tr>
<tr><td>Shadow</td><td>Mô hình mới chạy song song, không ảnh hưởng người dùng, so sánh kết quả</td></tr>
<tr><td>Canary</td><td>Chuyển 1–5% traffic, theo dõi, tăng dần hoặc rollback</td></tr>
<tr><td>A/B test</td><td>Chia ngẫu nhiên, đo chỉ số kinh doanh có ý nghĩa thống kê</td></tr>
<tr><td>Blue/green</td><td>Hai môi trường, chuyển toàn bộ traffic tức thì, rollback nhanh</td></tr></table></div>
<ul><li>CI/CD có <b>cổng eval</b>: điểm trên bộ test chuẩn giảm thì chặn deploy.</li>
<li>Tái lập: quản lý phiên bản dữ liệu (DVC), mô hình (registry), seed, Docker image.</li></ul>
<h3>Serving</h3>
<ul><li>Theo dõi p95/p99, không chỉ trung bình. TTFT, token/s, tỉ lệ lỗi.</li>
<li>Batching, cache, quantization, model nhỏ cho câu dễ.</li></ul>
<h3>Tư duy sản phẩm</h3>
<ul><li>Bắt đầu từ bài toán và chỉ số thành công; kiểm tra rule-based có đủ không trước khi dùng AI.</li>
<li>Offline metric (F1) là đại diện; <b>online/business metric</b> (chuyển đổi, thời gian xử lý, chi phí) mới là đích.</li>
<li>HITL phân luồng: tin cậy cao tự động, vùng phân vân (ví dụ 60–90%) chuyển người kiểm tra.</li>
<li>Khung SFIA: cấp 3 Apply (làm theo phương pháp, tự xử lý việc của mình), 4 Enable (tự chủ, chọn kỹ thuật, dẫn nhóm nhỏ), 5 Ensure/advise (chịu trách nhiệm kết quả, đặt chuẩn, tư vấn).</li></ul>`},

/* ================= MODULE D ================= */
{key: 'logic', m: 'D', name: 'Logic & tư duy phản biện', cd: ['cd-T12'], html: R`
<h3>Mệnh đề kéo theo</h3>
<div class="tw"><table><tr><th>Dạng</th><th>Kết luận</th></tr>
<tr><td>$P \Rightarrow Q$, có $P$</td><td>$Q$ (modus ponens) ✓</td></tr>
<tr><td>$P \Rightarrow Q$, có $\neg Q$</td><td>$\neg P$ (phản đảo, modus tollens) ✓</td></tr>
<tr><td>$P \Rightarrow Q$, có $Q$</td><td>Không kết luận được $P$ (ngụy biện khẳng định hệ quả) ✗</td></tr>
<tr><td>$P \Rightarrow Q$, có $\neg P$</td><td>Không kết luận được $\neg Q$ (ngụy biện phủ định tiền đề) ✗</td></tr></table></div>
<p>$P \Rightarrow Q$ tương đương $\neg Q \Rightarrow \neg P$ và tương đương $\neg P \lor Q$.</p>
<h3>Phủ định và De Morgan</h3>
<ul><li>$\neg(A \land B) = \neg A \lor \neg B$; $\;\neg(A \lor B) = \neg A \land \neg B$.</li>
<li>Phủ định "mọi X đều Y" là "<b>có ít nhất một</b> X không Y". Phủ định "có X là Y" là "không X nào là Y".</li></ul>
<h3>Tam đoạn luận</h3>
<p>Vẽ biểu đồ Venn. "Mọi A là B, một số B là C" <b>không</b> suy ra được "một số A là C".</p>
<h3>Câu đố nói thật / nói dối</h3>
<p>Thử lần lượt từng giả thiết và đếm số câu đúng. Hai câu mâu thuẫn trực tiếp thì đúng một trong hai luôn đúng.</p>
<h3>Ngụy biện và thiên lệch hay gặp</h3>
<ul><li>Tương quan ≠ nhân quả (biến gây nhiễu, tự chọn mẫu, nhân quả ngược). Kiểm chứng bằng thí nghiệm ngẫu nhiên có đối chứng.</li>
<li>Thiên lệch kẻ sống sót: chỉ nhìn các trường hợp thành công còn lại.</li>
<li>Nghịch lý Simpson: gộp nhóm có tỉ lệ khác nhau làm đảo chiều xu hướng.</li>
<li>Người rơm, công kích cá nhân, khái quát vội vàng, trượt dốc.</li></ul>`},

{key: 'law', m: 'D', name: 'Dữ liệu cá nhân & pháp lý', cd: ['cd-T12'], html: R`
<h3>Khung pháp lý Việt Nam</h3>
<ul><li><b>Luật Bảo vệ dữ liệu cá nhân</b> (91/2025/QH15) và <b>Nghị định 356/2025/NĐ-CP</b> hướng dẫn luật, hiệu lực 1/1/2026, thay thế Nghị định 13/2023/NĐ-CP.</li>
<li>Dữ liệu cá nhân <b>cơ bản</b>: họ tên, ngày sinh, số điện thoại, email… Dữ liệu <b>nhạy cảm</b>: sức khỏe, sinh trắc học, vị trí, tài chính, tôn giáo, chính trị, đời sống tình dục, tiền án… cần bảo vệ chặt hơn.</li></ul>
<h3>Nguyên tắc cốt lõi (tương đồng GDPR)</h3>
<ol><li><b>Hợp pháp, minh bạch</b>: thông báo rõ mục đích, phạm vi xử lý.</li>
<li><b>Giới hạn mục đích</b>: thu cho bảo hành không tự động được dùng cho marketing; mục đích mới cần căn cứ mới (thường là sự đồng ý).</li>
<li><b>Tối thiểu hóa</b>: chỉ thu dữ liệu cần thiết.</li>
<li><b>Chính xác</b>, <b>giới hạn lưu trữ</b>, <b>bảo mật</b>, <b>trách nhiệm giải trình</b>.</li></ol>
<h3>Sự đồng ý hợp lệ</h3>
<p>Tự nguyện, rõ ràng, cụ thể cho từng mục đích, có thể chứng minh. <b>Im lặng, không phản hồi hay ô tick sẵn không phải là đồng ý.</b> Chủ thể có quyền rút lại bất cứ lúc nào.</p>
<h3>Quyền của chủ thể dữ liệu</h3>
<p>Được biết, đồng ý, truy cập, chỉnh sửa, xóa, hạn chế xử lý, phản đối, rút lại sự đồng ý, khiếu nại.</p>
<h3>Kỹ thuật bảo vệ</h3>
<ul><li><b>Giả danh hóa</b> (thay tên bằng mã) vẫn còn là dữ liệu cá nhân vì có thể liên kết lại. <b>Ẩn danh hóa</b> không thể định danh lại.</li>
<li>Xóa cột tên không đủ: số điện thoại, địa chỉ, tổ hợp tuổi + khu vực + nghề vẫn định danh được.</li>
<li>Lộ, mất dữ liệu: báo nội bộ ngay, khoanh vùng, lưu bằng chứng, rồi thông báo cơ quan chuyên trách và người bị ảnh hưởng đúng thời hạn luật định. Mốc hay gặp là <b>72 giờ</b> kể từ khi phát hiện.</li></ul>`},

{key: 'ethics', m: 'D', name: 'Đạo đức & an toàn AI', cd: ['cd-T12'], html: R`
<h3>Công bằng</h3>
<ul><li>Dữ liệu lịch sử mang thiên lệch quá khứ; xóa cột nhạy cảm không đủ vì còn <b>đặc trưng đại diện</b> (proxy): tên trường, mã bưu chính, khoảng nghỉ việc.</li>
<li><b>Quy tắc 4/5</b>: tỉ lệ chọn của nhóm thấp / tỉ lệ chọn của nhóm cao nhất &lt; 0,8 là dấu hiệu tác động bất lợi.</li>
<li>Chỉ số: demographic parity (tỉ lệ chọn bằng nhau), equal opportunity (TPR bằng nhau giữa các nhóm).</li></ul>
<h3>EU AI Act theo mức rủi ro</h3>
<div class="tw"><table><tr><th>Mức</th><th>Ví dụ</th><th>Yêu cầu</th></tr>
<tr><td>Không chấp nhận</td><td>Chấm điểm xã hội, thao túng hành vi, nhận diện cảm xúc nơi làm việc</td><td>Cấm</td></tr>
<tr><td>Rủi ro cao</td><td>Sàng lọc CV, chấm điểm tín dụng, giáo dục, hạ tầng trọng yếu, y tế</td><td>Quản lý rủi ro, dữ liệu chất lượng, ghi log, con người giám sát</td></tr>
<tr><td>Rủi ro hạn chế</td><td>Chatbot, deepfake</td><td>Minh bạch: cho biết đang nói chuyện với AI, gắn nhãn nội dung tạo sinh</td></tr>
<tr><td>Tối thiểu</td><td>Lọc spam, game</td><td>Không yêu cầu thêm</td></tr></table></div>
<h3>OWASP Top 10 cho ứng dụng LLM (2025)</h3>
<ol><li>Prompt Injection</li><li>Lộ thông tin nhạy cảm</li><li>Chuỗi cung ứng</li><li>Đầu độc dữ liệu và mô hình</li><li>Xử lý đầu ra không an toàn (XSS, SQL injection từ output)</li><li>Trao quyền quá mức (Excessive Agency)</li><li>Lộ system prompt</li><li>Điểm yếu vector và embedding</li><li>Thông tin sai lệch (bịa đặt)</li><li>Tiêu thụ không giới hạn (chi phí, DoS)</li></ol>
<h3>Nguyên tắc AI đáng tin cậy</h3>
<p>Con người giám sát, an toàn kỹ thuật, quyền riêng tư, minh bạch và giải thích được, công bằng, trách nhiệm giải trình. Quyết định ảnh hưởng lớn đến cá nhân (tuyển dụng, tín dụng) cần giải thích và có người duyệt.</p>`},

{key: 'behav', m: 'D', name: 'Ứng xử nghề nghiệp', cd: ['cd-full-D'], html: R`
<h3>Nguyên tắc chung khi gặp tình huống</h3>
<ol><li><b>Trung thực trước hết</b>: không báo cáo số liệu sai, không che giấu lỗi.</li>
<li><b>Trao đổi trực tiếp, kịp thời, có bằng chứng</b> với người liên quan trước.</li>
<li><b>Đề xuất giải pháp</b>, không chỉ nêu vấn đề.</li>
<li><b>Báo lên đúng kênh</b> khi không giải quyết được; không tự ý hành động sau lưng hay công khai ra ngoài.</li>
<li>Thái độ hợp tác, tôn trọng, <b>không đổ lỗi</b>; rút kinh nghiệm thành quy trình.</li></ol>
<div class="box">Đáp án đúng trong câu tình huống thường là phương án <b>vừa có trách nhiệm vừa thực tế</b>: chủ động nhận lỗi, thông báo sớm, đưa phương án khắc phục và phòng ngừa. Loại các phương án im lặng, đổ lỗi, làm thay người khác mà không trao đổi, hoặc phản ứng cực đoan.</div>
<h3>Tình huống mẫu</h3>
<ul><li><b>Phát hiện lỗi của mình</b> (xóa nhầm dữ liệu, bug lên production): báo ngay, khoanh vùng ảnh hưởng, khắc phục, viết postmortem không đổ lỗi.</li>
<li><b>Deadline không khả thi</b>: báo sớm, đưa lựa chọn đánh đổi (giảm phạm vi, thêm người, lùi hạn) kèm ước lượng.</li>
<li><b>Đồng nghiệp làm sai</b>: góp ý riêng, cụ thể, xây dựng; cùng sửa.</li>
<li><b>Bị yêu cầu làm sai quy định</b>: giải thích rủi ro, đề xuất cách đúng, báo cấp phù hợp nếu bị ép.</li>
<li><b>Dùng công cụ AI với dữ liệu mật</b>: chỉ dùng công cụ được công ty phê duyệt, không dán mã nguồn hay dữ liệu khách hàng vào dịch vụ công cộng.</li></ul>`}
]};
})();
