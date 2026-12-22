/* Module B: Lập trình & Xử lý dữ liệu. Claude biên soạn. */
(() => {
const R = String.raw;
window.BANK_B = [
/* ---------- Python ---------- */
{id: 'B01', t: 'py', lv: 2,
 q: R`Đoạn code sau in ra gì?<pre><code>def add(x, items=[]):
    items.append(x)
    return items

add(1)
print(add(2))</code></pre>`,
 o: [R`<code>[2]</code>`, R`<code>[1]</code>`, R`Lỗi TypeError`, R`<code>[1, 2]</code>`], a: 3,
 w: [R`Đúng nếu mỗi lần gọi tạo list mới, nhưng Python không làm vậy.`, R`Bỏ qua lần gọi thứ hai.`, R`Code hợp lệ.`, null],
 k: R`Giá trị mặc định <code>[]</code> được tạo <b>một lần</b> khi định nghĩa hàm; mọi lần gọi dùng chung list đó.`,
 d: R`<h4>Cách sửa</h4><pre><code>def add(x, items=None):
    if items is None:
        items = []
    items.append(x)
    return items</code></pre>Cùng bẫy với dict, set và dataclass (dùng <code>field(default_factory=list)</code>).`},
{id: 'B02', t: 'py', lv: 1, type: 'out',
 q: R`Đoạn code in ra gì?<pre><code>a = [1, 2, 3]
b = a
b.append(4)
print(a)</code></pre>`,
 ans: '[1, 2, 3, 4]',
 k: R`<code>b = a</code> không copy: hai tên cùng trỏ tới một list.`,
 d: R`Muốn copy: <code>b = a.copy()</code>, <code>a[:]</code> hoặc <code>list(a)</code> (copy nông). List lồng nhau cần <code>copy.deepcopy</code>. Kiểm tra: <code>a is b</code> trả về <code>True</code>.`},
{id: 'B03', t: 'py', lv: 2,
 q: R`Kết quả của đoạn code?<pre><code>g = [[0] * 3] * 3
g[0][0] = 1
print(g)</code></pre>`,
 o: [R`<code>[[1, 0, 0], [0, 0, 0], [0, 0, 0]]</code>`, R`<code>[[1, 0, 0], [1, 0, 0], [1, 0, 0]]</code>`, R`<code>[[1, 1, 1], [0, 0, 0], [0, 0, 0]]</code>`, R`Lỗi IndexError`], a: 1,
 w: [R`Chỉ đúng nếu 3 hàng là 3 list khác nhau.`, null, R`Nhầm chiều hàng và cột.`, R`Chỉ số hợp lệ.`],
 k: R`<code>* 3</code> ở ngoài nhân bản <b>tham chiếu</b>: cả 3 hàng là cùng một list.`,
 d: R`Cách tạo đúng: <code>g = [[0] * 3 for _ in range(3)]</code>. Trong NumPy: <code>np.zeros((3, 3))</code>.`},
{id: 'B04', t: 'py', lv: 1, type: 'out',
 q: R`Đoạn code in ra gì?<pre><code>s = "machine"
print(s[-3:] + s[:2])</code></pre>`,
 ans: 'inema', acc: ["'inema'"],
 k: R`<code>s[-3:]</code> = "ine", <code>s[:2]</code> = "ma" → "inema".`,
 d: R`Chỉ số âm đếm từ cuối: <code>s[-1]</code> = "e". Lát cắt <code>[a:b]</code> lấy từ a đến b−1; bỏ trống a là từ đầu, bỏ trống b là tới cuối.`},
{id: 'B05', t: 'py', lv: 1,
 q: R`<code>[x * x for x in range(6) if x % 2 == 0]</code> cho kết quả?`,
 o: [R`<code>[0, 4, 16]</code>`, R`<code>[4, 16, 36]</code>`, R`<code>[1, 9, 25]</code>`, R`<code>[0, 4, 16, 36]</code>`], a: 0,
 w: [null, R`range(6) là 0..5, không có 6.`, R`Đó là các số lẻ.`, R`Thêm 36 sai vì 6 không thuộc range(6).`],
 k: R`x chẵn trong 0..5 là 0, 2, 4 → bình phương 0, 4, 16.`,
 d: R`Cú pháp: <code>[biểu_thức for x in iterable if điều_kiện]</code>. <code>range(n)</code> chạy từ 0 đến n−1.`},
{id: 'B06', t: 'py', lv: 2,
 q: R`Đoạn code in ra gì?<pre><code>g = (x * 2 for x in range(3))
print(list(g), list(g))</code></pre>`,
 o: [R`<code>[0, 2, 4] [0, 2, 4]</code>`, R`<code>[0, 2, 4] []</code>`, R`<code>[] []</code>`, R`Lỗi StopIteration`], a: 1,
 w: [R`Generator không tự quay lại từ đầu.`, null, R`Lần đầu vẫn có đủ phần tử.`, R`<code>list()</code> tự xử lý StopIteration.`],
 k: R`Generator chỉ duyệt được <b>một lần</b>; lần thứ hai đã cạn nên rỗng.`,
 d: R`Generator tiết kiệm bộ nhớ (sinh từng phần tử) nhưng không lưu lại. Cần dùng nhiều lần thì chuyển thành list hoặc tạo generator mới.`},
{id: 'B07', t: 'py', lv: 3,
 q: R`Đoạn code in ra gì?<pre><code>fs = [lambda: i for i in range(3)]
print([f() for f in fs])</code></pre>`,
 o: [R`<code>[0, 1, 2]</code>`, R`<code>[2, 2, 2]</code>`, R`<code>[0, 0, 0]</code>`, R`Lỗi NameError`], a: 1,
 w: [R`Đúng nếu lambda bắt giá trị tại thời điểm tạo, nhưng Python bắt theo tên.`, null, R`i không giữ giá trị đầu.`, R`i vẫn truy cập được qua closure.`],
 k: R`Closure bắt biến <b>theo tên</b>; khi gọi, i đã là 2 (late binding).`,
 d: R`Sửa bằng tham số mặc định để chốt giá trị: <code>[lambda i=i: i for i in range(3)]</code> → <code>[0, 1, 2]</code>.`},
{id: 'B08', t: 'py', lv: 2,
 q: R`Đoạn code in ra theo thứ tự nào?<pre><code>def f():
    try:
        return "A"
    finally:
        print("B")

print(f())</code></pre>`,
 o: [R`<code>A</code> rồi <code>B</code>`, R`<code>B</code> rồi <code>A</code>`, R`Chỉ <code>A</code>`, R`Chỉ <code>B</code>`], a: 1,
 w: [R`finally chạy trước khi hàm thực sự trả về.`, null, R`finally luôn chạy.`, R`Giá trị trả về vẫn được in.`],
 k: R`<code>finally</code> luôn chạy trước khi rời hàm, nên in "B" trước, sau đó <code>print</code> bên ngoài in "A".`,
 d: R`Thứ tự: <code>try</code> → (<code>except</code> nếu lỗi) → (<code>else</code> nếu không lỗi) → <code>finally</code>. finally dùng để đóng file, giải phóng kết nối.`},
{id: 'B09', t: 'py', lv: 1, type: 'out',
 q: R`Đoạn code in ra gì?<pre><code>d = {}
for w in "ai is ai".split():
    d[w] = d.get(w, 0) + 1
print(d)</code></pre>`,
 ans: "{'ai': 2, 'is': 1}",
 k: R`Đếm tần suất, dict giữ thứ tự chèn: <code>{'ai': 2, 'is': 1}</code>.`,
 d: R`<code>d.get(w, 0)</code> trả về 0 nếu chưa có khóa. Tương đương: <code>collections.Counter("ai is ai".split())</code>.`},

/* ---------- Thuật toán ---------- */
{id: 'B10', t: 'algo', lv: 1,
 q: R`Cần kiểm tra 1 triệu mã giao dịch có nằm trong danh sách đen 100.000 mã. Cách hiệu quả nhất?`,
 o: [R`Chuyển danh sách đen thành <code>set</code>, mỗi lần <code>x in s</code> trung bình $O(1)$`, R`Giữ <code>list</code> và dùng <code>x in lst</code>`, R`Sắp xếp lại danh sách đen trước mỗi lần kiểm tra`, R`Hai vòng lặp lồng nhau`], a: 0,
 w: [null, R`Mỗi lần $O(m)$ → $10^{11}$ phép so sánh.`, R`Mỗi lần sắp xếp tốn $O(m\log m)$.`, R`$O(nm)$, chậm nhất.`],
 k: R`Set là bảng băm: tổng chi phí khoảng $O(n+m)$ thay vì $O(nm)$.`,
 d: R`Tạo set tốn $O(m)$ một lần; 1 triệu lần tra cứu $O(1)$. Cách khác chấp nhận được: sắp xếp một lần rồi tìm nhị phân $O(n\log m)$.`},
{id: 'B11', t: 'algo', lv: 2,
 q: R`Luồng $10^8$ điểm số đến lần lượt, cần giữ 100 điểm cao nhất với bộ nhớ nhỏ. Cách nào phù hợp?`,
 o: [R`Lưu hết vào list rồi sắp xếp`, R`Tìm kiếm nhị phân trên luồng`, R`So sánh mỗi phần tử với tất cả phần tử khác`, R`Min-heap kích thước 100: phần tử mới lớn hơn đỉnh thì thay thế`], a: 3,
 w: [R`Tốn $O(n)$ bộ nhớ, không phù hợp với luồng lớn.`, R`Luồng chưa được sắp xếp.`, R`$O(n^2)$.`, null],
 k: R`Min-heap kích thước k: $O(n\log k)$ thời gian, $O(k)$ bộ nhớ.`,
 d: R`Đỉnh min-heap là phần tử nhỏ nhất trong top-k hiện tại. Phần tử mới lớn hơn đỉnh thì <code>heapreplace</code>. Python: <code>heapq.nlargest(100, stream)</code>.`},
{id: 'B12', t: 'algo', lv: 1, type: 'num',
 q: R`Tìm kiếm nhị phân trên mảng đã sắp xếp gồm 1.000.000 phần tử cần <b>tối đa</b> khoảng bao nhiêu lần so sánh?`,
 ans: 20, tol: 0, unit: 'lần',
 k: R`$\lceil \log_2 10^6 \rceil = 20$ vì $2^{20} = 1.048.576$.`,
 d: R`Mỗi lần so sánh loại một nửa khoảng tìm kiếm: $10^6 \to 5\cdot10^5 \to \dots \to 1$ sau khoảng 20 bước. So với tìm tuần tự cần tới $10^6$ bước.`},
{id: 'B13', t: 'algo', lv: 2,
 q: R`Độ phức tạp thời gian của đoạn code?<pre><code>for i in range(n):
    j = 1
    while j &lt; n:
        j *= 2</code></pre>`,
 o: [R`$O(n)$`, R`$O(n^2)$`, R`$O(n\log n)$`, R`$O(\log n)$`], a: 2,
 w: [R`Bỏ qua vòng while.`, R`Vòng trong không chạy n lần.`, null, R`Bỏ qua vòng for ngoài.`],
 k: R`Vòng ngoài n lần × vòng trong $\log_2 n$ lần (j nhân đôi) = $O(n\log n)$.`,
 d: R`Biến tăng gấp đôi (hoặc chia đôi) mỗi bước → số bước logarit. Biến tăng 1 mỗi bước → tuyến tính.`},
{id: 'B14', t: 'algo', lv: 2,
 q: R`Hàm Fibonacci đệ quy <code>fib(n) = fib(n-1) + fib(n-2)</code> không ghi nhớ có độ phức tạp nào, và ghi nhớ (memoization) giảm xuống còn bao nhiêu?`,
 o: [R`$O(n)$ → $O(1)$`, R`$O(2^n)$ → $O(n)$`, R`$O(n^2)$ → $O(n)$`, R`$O(n\log n)$ → $O(\log n)$`], a: 1,
 w: [R`Bản không ghi nhớ gọi lặp lại rất nhiều lần.`, null, R`Cây gọi phân nhánh đôi, không phải bình phương.`, R`Không có phép chia đôi nào.`],
 k: R`Cây đệ quy phân nhánh 2 → hàm mũ; ghi nhớ thì mỗi giá trị chỉ tính một lần → $O(n)$.`,
 d: R`<pre><code>from functools import lru_cache
@lru_cache(None)
def fib(n):
    return n if n &lt; 2 else fib(n-1) + fib(n-2)</code></pre>Đây là ý tưởng cốt lõi của quy hoạch động.`},
{id: 'B15', t: 'algo', lv: 2,
 q: R`Cho mảng <b>đã sắp xếp</b>, tìm hai phần tử có tổng bằng target. Cách tối ưu về thời gian và bộ nhớ?`,
 o: [R`Hai vòng lặp lồng nhau, $O(n^2)$`, R`Hai con trỏ ở hai đầu, dịch vào trong, $O(n)$ thời gian, $O(1)$ bộ nhớ`, R`Sắp xếp lại rồi tìm nhị phân cho mọi cặp`, R`Đệ quy thử mọi tập con`], a: 1,
 w: [R`Đúng nhưng chậm.`, null, R`Mảng đã sắp xếp sẵn; thừa bước.`, R`$O(2^n)$.`],
 k: R`Tổng nhỏ hơn target thì tăng con trỏ trái, lớn hơn thì giảm con trỏ phải.`,
 d: R`<pre><code>l, r = 0, len(a) - 1
while l &lt; r:
    s = a[l] + a[r]
    if s == target: return l, r
    if s &lt; target: l += 1
    else: r -= 1</code></pre>Mảng chưa sắp xếp: dùng set/dict, $O(n)$ thời gian và $O(n)$ bộ nhớ.`},
{id: 'B16', t: 'algo', lv: 1,
 q: R`Cấu trúc dữ liệu nào phù hợp nhất để kiểm tra một chuỗi ngoặc như <code>"([]{})"</code> có hợp lệ không?`,
 o: [R`Hàng đợi (queue)`, R`Ngăn xếp (stack)`, R`Heap`, R`Bảng băm`], a: 1,
 w: [R`Queue vào trước ra trước, không khớp được ngoặc lồng.`, null, R`Heap dùng cho min/max.`, R`Chỉ hỗ trợ ánh xạ ngoặc mở–đóng, không đủ.`],
 k: R`Gặp ngoặc mở thì push, gặp ngoặc đóng thì pop và so khớp (vào sau ra trước).`,
 d: R`Cuối cùng stack phải rỗng. Độ phức tạp $O(n)$. Stack cũng dùng cho undo, duyệt DFS, đánh giá biểu thức.`},
{id: 'B17', t: 'algo', lv: 2,
 q: R`Tìm đường đi qua <b>ít cạnh nhất</b> giữa hai nút trong đồ thị không trọng số. Thuật toán phù hợp?`,
 o: [R`DFS`, R`BFS`, R`Sắp xếp topo`, R`Tìm kiếm nhị phân`], a: 1,
 w: [R`DFS không đảm bảo đường ngắn nhất.`, null, R`Dùng cho đồ thị có hướng không chu trình, không tìm đường ngắn nhất.`, R`Không áp dụng cho đồ thị.`],
 k: R`BFS duyệt theo từng lớp khoảng cách, lần đầu chạm đích là đường ngắn nhất.`,
 d: R`BFS dùng hàng đợi (<code>collections.deque</code>), $O(V+E)$. Đồ thị có trọng số dương: Dijkstra.`},

/* ---------- NumPy ---------- */
{id: 'B18', t: 'np', lv: 2,
 q: R`<code>a = np.ones((3, 1))</code>, <code>b = np.arange(4)</code>. <code>(a + b).shape</code> là?`,
 o: [R`<code>(3, 4)</code>`, R`<code>(3, 1)</code>`, R`Lỗi ValueError`, R`<code>(4, 3)</code>`], a: 0,
 w: [null, R`Bỏ qua chiều được mở rộng.`, R`Hai shape tương thích.`, R`Đảo chiều.`],
 k: R`$(4,) \to (1,4)$; $(3,1)$ và $(1,4)$ mở rộng thành $(3,4)$.`,
 d: R`So từ phải sang trái: 1 và 4 → 4; 3 và (thiếu → 1) → 3. Kết quả mỗi hàng là <code>[1, 2, 3, 4]</code>.`},
{id: 'B19', t: 'np', lv: 1,
 q: R`<code>A</code> có shape <code>(2, 3)</code>. <code>A.sum(axis=0).shape</code> là?`,
 o: [R`<code>(2,)</code>`, R`<code>(3,)</code>`, R`<code>(1, 3)</code>`, R`<code>()</code>`], a: 1,
 w: [R`Đó là axis=1.`, null, R`Chỉ đúng khi keepdims=True.`, R`Đó là A.sum() không có axis.`],
 k: R`axis=0 gộp theo chiều hàng (chiều 0 biến mất), còn lại 3 cột.`,
 d: R`Mẹo: <b>axis là chiều bị gộp mất</b>. <code>axis=0</code> → tổng từng cột; <code>axis=1</code> → tổng từng hàng.`},
{id: 'B20', t: 'np', lv: 2,
 q: R`Phép nào sau đây báo lỗi? (<code>A</code> shape <code>(2, 3)</code>, <code>B</code> shape <code>(3, 2)</code>)`,
 o: [R`<code>A @ B</code>`, R`<code>B @ A</code>`, R`<code>A * B</code>`, R`<code>A.T * B</code>`], a: 2,
 w: [R`(2,3)@(3,2) = (2,2), hợp lệ.`, R`(3,2)@(2,3) = (3,3), hợp lệ.`, null, R`A.T có shape (3,2), cùng shape với B.`],
 k: R`<code>*</code> là nhân từng phần tử: (2,3) và (3,2) không broadcast được.`,
 d: R`<code>@</code> là nhân ma trận (cần số cột trái = số hàng phải); <code>*</code> cần shape bằng nhau hoặc broadcast được.`},
{id: 'B21', t: 'np', lv: 2, type: 'num',
 q: R`<pre><code>x = np.array([3, -1, 4, -2])
x[x &lt; 0] = 0
print(x.mean())</code></pre>Kết quả in ra là?`,
 ans: 1.75, tol: 0.0005,
 k: R`Sau khi thay số âm: [3, 0, 4, 0]; trung bình $7/4 = 1{,}75$.`,
 d: R`Mặt nạ boolean <code>x &lt; 0</code> chọn các vị trí âm và gán 0 tại chỗ. Tương đương <code>np.where(x &lt; 0, 0, x)</code> hoặc <code>np.clip(x, 0, None)</code>.`},
{id: 'B22', t: 'np', lv: 2,
 q: R`<pre><code>a = np.arange(5)
b = a[1:3]
b[0] = 99
print(a)</code></pre>In ra gì?`,
 o: [R`<code>[0 1 2 3 4]</code>`, R`<code>[0 99 2 3 4]</code>`, R`<code>[99 1 2 3 4]</code>`, R`Lỗi`], a: 1,
 w: [R`Lát cắt NumPy không phải bản sao.`, null, R`b[0] ứng với a[1], không phải a[0].`, R`Gán hợp lệ.`],
 k: R`Slicing trả về <b>view</b>: sửa b là sửa a. b[0] chính là a[1].`,
 d: R`Khác list Python (slicing tạo bản sao). Muốn tách riêng: <code>b = a[1:3].copy()</code>. Fancy indexing (<code>a[[1, 2]]</code>) và mặt nạ boolean trả về copy.`},
{id: 'B23', t: 'np', lv: 1,
 q: R`<code>y_true = np.array([1, 0, 1, 1])</code>, <code>y_pred = np.array([1, 1, 0, 1])</code>. Biểu thức nào đếm đúng số True Positive?`,
 o: [R`<code>np.sum((y_true == 1) &amp; (y_pred == 1))</code>`, R`<code>np.sum(y_true and y_pred)</code>`, R`<code>len(y_true == y_pred)</code>`, R`<code>np.sum(y_true + y_pred == 1)</code>`], a: 0,
 w: [null, R`<code>and</code> với mảng gây lỗi "truth value is ambiguous".`, R`len luôn bằng 4.`, R`Đếm các vị trí lệch nhau (FP + FN).`],
 k: R`Dùng <code>&amp;</code> cho phép AND từng phần tử, có ngoặc quanh từng điều kiện. Kết quả 2.`,
 d: R`FP: <code>((y_true == 0) &amp; (y_pred == 1)).sum()</code>; FN: <code>((y_true == 1) &amp; (y_pred == 0)).sum()</code>. Ngoặc bắt buộc vì <code>&amp;</code> có độ ưu tiên cao hơn <code>==</code>.`},

/* ---------- Pandas ---------- */
{id: 'B24', t: 'pd', lv: 2,
 q: R`Đặt lương bằng 0 cho nhân viên trên 30 tuổi trong <code>df</code>. Cách nào đúng?`,
 o: [R`<code>df[df['age'] &gt; 30]['salary'] = 0</code>`, R`<code>df['salary'].apply(lambda x: 0)</code>`, R`<code>df.loc[df['age'] &gt; 30, 'salary'] = 0</code>`, R`<code>df.drop(df['age'] &gt; 30)</code>`], a: 2,
 w: [R`Chained assignment: có thể gán vào bản sao, df gốc không đổi.`, R`Không gán lại và áp dụng cho mọi dòng.`, null, R`Xóa dòng, sai yêu cầu.`],
 k: R`<code>.loc[điều_kiện, cột]</code> chọn và gán trong một bước trên chính df.`,
 d: R`Pandas cảnh báo SettingWithCopyWarning với cách A. Từ pandas 3 (Copy-on-Write), cách A chắc chắn không sửa df gốc.`},
{id: 'B25', t: 'pd', lv: 2,
 q: R`Với index mặc định 0, 1, 2, …, <code>len(df.loc[0:3])</code> và <code>len(df.iloc[0:3])</code> lần lượt là?`,
 o: [R`3 và 3`, R`4 và 3`, R`3 và 4`, R`4 và 4`], a: 1,
 w: [R`loc theo nhãn bao gồm cả nhãn cuối.`, null, R`Đảo ngược.`, R`iloc theo vị trí không gồm cuối.`],
 k: R`<code>loc</code> theo nhãn, lát cắt <b>gồm</b> nhãn cuối (0..3); <code>iloc</code> theo vị trí như Python (0..2).`,
 d: R`Ghi nhớ: <code>iloc</code> = integer location (giống list), <code>loc</code> = label (bao gồm hai đầu).`},
{id: 'B26', t: 'pd', lv: 3, type: 'num',
 q: R`Bảng <code>customers</code> có 4 khách. Bảng <code>orders</code>: khách 1 có 2 đơn, khách 2 có 1 đơn, khách 3 không có đơn, khách 4 có 3 đơn. <code>customers.merge(orders, on='cid', how='left')</code> có bao nhiêu dòng?`,
 ans: 7, tol: 0, unit: 'dòng',
 k: R`$2 + 1 + 1 + 3 = 7$: khách 3 vẫn giữ 1 dòng (cột đơn hàng là NaN).`,
 d: R`Left join giữ mọi dòng bên trái; khóa khớp nhiều dòng bên phải thì nhân bản. Inner join sẽ ra $2+1+3 = 6$ dòng.`},
{id: 'B27', t: 'pd', lv: 1, type: 'num',
 q: R`<code>pd.Series([2, None, 4, 6]).mean()</code> trả về bao nhiêu?`,
 ans: 4, tol: 0.0005,
 k: R`mean() mặc định bỏ qua NaN: $(2+4+6)/3 = 4$.`,
 d: R`Nếu muốn coi giá trị thiếu là 0: <code>s.fillna(0).mean()</code> = 3. <code>s.count()</code> = 3 (không đếm NaN), <code>len(s)</code> = 4.`},
{id: 'B28', t: 'pd', lv: 2,
 q: R`Cần thêm cột chênh lệch doanh thu mỗi đơn so với <b>trung bình của cửa hàng đó</b>, giữ nguyên số dòng. Dùng gì?`,
 o: [R`<code>df.groupby('store')['rev'].mean()</code>`, R`<code>df['rev'] - df.groupby('store')['rev'].transform('mean')</code>`, R`<code>df.groupby('store')['rev'].agg('mean')</code>`, R`<code>df.pivot_table(values='rev', index='store')</code>`], a: 1,
 w: [R`Trả về 1 dòng mỗi cửa hàng, không khớp số dòng của df.`, null, R`Giống A.`, R`Cũng gộp thành 1 dòng mỗi cửa hàng.`],
 k: R`<code>transform</code> trả về kết quả cùng độ dài với df, gắn giá trị nhóm vào từng dòng.`,
 d: R`agg/mean: n dòng → số nhóm. transform: n dòng → n dòng. Dùng transform cho chuẩn hóa theo nhóm, tỉ trọng trong nhóm, điền thiếu bằng trung bình nhóm.`},
{id: 'B29', t: 'pd', lv: 1,
 q: R`Cách nhanh nhất để đếm số giá trị thiếu ở <b>từng cột</b> của DataFrame?`,
 o: [R`<code>df.isna().sum()</code>`, R`<code>df.count()</code>`, R`<code>len(df) - df.shape[1]</code>`, R`<code>df.dropna()</code>`], a: 0,
 w: [null, R`Đếm giá trị <b>không</b> thiếu.`, R`Không liên quan.`, R`Xóa dòng có thiếu, không đếm.`],
 k: R`<code>isna()</code> tạo mặt nạ True/False, <code>sum()</code> đếm True theo cột.`,
 d: R`Tỉ lệ thiếu: <code>df.isna().mean()</code>. Tổng toàn bảng: <code>df.isna().sum().sum()</code>.`},

/* ---------- SQL ---------- */
{id: 'B30', t: 'sql', lv: 2,
 q: R`<code>customers(id, name)</code>, <code>orders(id, customer_id, order_date)</code>. Truy vấn nào lấy khách hàng <b>chưa từng đặt hàng</b>?`,
 o: [R`<code>... JOIN orders o ON c.id = o.customer_id WHERE o.id IS NULL</code>`, R`<code>... LEFT JOIN orders o ON c.id = o.customer_id WHERE o.id IS NULL</code>`, R`<code>... WHERE id IN (SELECT customer_id FROM orders)</code>`, R`<code>... LEFT JOIN orders o ON ... WHERE o.order_date &gt; '2026-01-01'</code>`], a: 1,
 w: [R`INNER JOIN không bao giờ tạo o.id NULL.`, null, R`Lấy ngược lại: khách đã đặt hàng.`, R`Điều kiện WHERE trên bảng phải biến LEFT thành INNER.`],
 k: R`Anti-join: LEFT JOIN giữ mọi khách; khách không có đơn có <code>o.id</code> NULL.`,
 d: R`Cách tương đương:<pre><code>SELECT c.id FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);</code></pre>Cẩn thận <code>NOT IN</code> khi subquery có NULL: kết quả rỗng.`},
{id: 'B31', t: 'sql', lv: 1,
 q: R`Lấy các cửa hàng có <b>hơn 100 đơn hàng</b>. Điều kiện <code>COUNT(*) &gt; 100</code> đặt ở đâu?`,
 o: [R`WHERE`, R`HAVING`, R`ORDER BY`, R`ON`], a: 1,
 w: [R`WHERE chạy trước GROUP BY nên chưa có COUNT.`, null, R`Chỉ sắp xếp, không lọc.`, R`Dùng cho điều kiện nối bảng.`],
 k: R`Lọc theo hàm gộp sau khi nhóm dùng HAVING.`,
 d: R`<pre><code>SELECT store_id, COUNT(*) AS n
FROM orders
GROUP BY store_id
HAVING COUNT(*) &gt; 100;</code></pre>Thứ tự logic: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.`},
{id: 'B32', t: 'sql', lv: 1, type: 'num',
 q: R`Bảng <code>users</code> có 5 dòng, trong đó cột <code>email</code> có 2 giá trị NULL. <code>SELECT COUNT(email) FROM users</code> trả về?`,
 ans: 3, tol: 0,
 k: R`<code>COUNT(cột)</code> bỏ qua NULL: $5 - 2 = 3$. <code>COUNT(*)</code> mới ra 5.`,
 d: R`Các hàm gộp SUM, AVG, MIN, MAX, COUNT(cột) đều bỏ qua NULL. AVG(cột) chia cho số giá trị không NULL.`},
{id: 'B33', t: 'sql', lv: 1,
 q: R`Vì sao <code>SELECT * FROM users WHERE phone = NULL</code> luôn trả về rỗng?`,
 o: [R`Vì cột phone không được có NULL`, R`Vì so sánh với NULL cho kết quả UNKNOWN, không phải TRUE; phải dùng <code>IS NULL</code>`, R`Vì thiếu GROUP BY`, R`Vì NULL bằng chuỗi rỗng`], a: 1,
 w: [R`Cột có thể có NULL.`, null, R`Không liên quan.`, R`NULL khác chuỗi rỗng ''.`],
 k: R`SQL dùng logic ba giá trị; <code>= NULL</code> luôn UNKNOWN nên WHERE loại hết.`,
 d: R`Đúng: <code>WHERE phone IS NULL</code> hoặc <code>IS NOT NULL</code>. Thay NULL: <code>COALESCE(phone, 'không có')</code>.`},
{id: 'B34', t: 'sql', lv: 2,
 q: R`Lấy <b>đơn hàng mới nhất</b> của mỗi khách hàng. Cách nào đúng?`,
 o: [R`<code>ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC)</code> rồi lọc bằng 1`, R`<code>SELECT * FROM orders ORDER BY order_date DESC LIMIT 1</code>`, R`<code>GROUP BY customer_id</code> rồi <code>SELECT *</code>`, R`<code>RANK() OVER (ORDER BY order_date)</code>`], a: 0,
 w: [null, R`Chỉ lấy 1 đơn của toàn bảng.`, R`SELECT * với GROUP BY không hợp lệ ở hầu hết hệ quản trị.`, R`Không chia theo khách và sắp xếp tăng dần.`],
 k: R`Đánh số trong từng khách theo ngày giảm dần, giữ dòng số 1.`,
 d: R`<pre><code>WITH r AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id
                               ORDER BY order_date DESC) AS rn
  FROM orders)
SELECT * FROM r WHERE rn = 1;</code></pre>Window function không gộp dòng, khác GROUP BY.`},
{id: 'B35', t: 'sql', lv: 2,
 q: R`Tính doanh thu hôm nay trừ doanh thu hôm trước cho từng ngày. Hàm cửa sổ phù hợp?`,
 o: [R`<code>LAG(revenue) OVER (ORDER BY day)</code>`, R`<code>LEAD(revenue) OVER (ORDER BY day)</code>`, R`<code>SUM(revenue) OVER ()</code>`, R`<code>COUNT(*) OVER (PARTITION BY day)</code>`], a: 0,
 w: [null, R`LEAD lấy giá trị ngày <b>sau</b>.`, R`Tổng toàn bảng.`, R`Đếm số dòng mỗi ngày.`],
 k: R`<code>revenue - LAG(revenue) OVER (ORDER BY day)</code>; ngày đầu tiên cho NULL.`,
 d: R`LAG(x, n) lấy giá trị n dòng trước; LEAD lấy n dòng sau. Lũy kế: <code>SUM(revenue) OVER (ORDER BY day)</code>.`},
{id: 'B36', t: 'sql', lv: 2, type: 'num',
 q: R`Dịch vụ dùng cache trước database. Truy vấn cache 2 ms, database 50 ms, hit rate 80%. Khi miss, hệ thống tra cache rồi mới truy vấn database. Độ trễ trung bình là bao nhiêu ms?`,
 ans: 12, tol: 0.05, unit: 'ms',
 k: R`$0{,}8\cdot2 + 0{,}2\cdot(2+50) = 1{,}6 + 10{,}4 = 12$ ms.`,
 d: R`Không có cache: 50 ms. Tăng hit rate lên 95%: $0{,}95\cdot2 + 0{,}05\cdot52 = 4{,}5$ ms. Cache càng hiệu quả khi database càng chậm và dữ liệu được đọc lặp lại nhiều.`},
{id: 'B37', t: 'sql', lv: 2,
 q: R`Truy vấn <code>SELECT * FROM users WHERE email = ?</code> trên bảng 10 triệu dòng mất 3 giây. Cách cải thiện hiệu quả nhất?`,
 o: [R`Tạo index (B-tree) trên cột email`, R`Thêm <code>ORDER BY email</code>`, R`Đổi <code>SELECT *</code> thành <code>SELECT COUNT(*)</code>`, R`Tăng thời gian timeout`], a: 0,
 w: [null, R`Sắp xếp làm chậm thêm.`, R`Thay đổi ý nghĩa truy vấn.`, R`Không giải quyết nguyên nhân.`],
 k: R`Không có index thì quét toàn bảng $O(n)$; B-tree index cho tra cứu $O(\log n)$.`,
 d: R`Index tăng tốc đọc nhưng làm chậm ghi và tốn dung lượng. Chỉ mục ghép (a, b) dùng được cho điều kiện trên a hoặc (a, b), không dùng được cho riêng b (quy tắc tiền tố trái).`}
];
})();
