import type { MCQuestion, TFQuestion, EssayQuestion } from "./exam-types"

export const mcData: MCQuestion[] = [
  {
    id: 1,
    question:
      "Một vật có khối lượng m đang chuyển động với tốc độ v. Nếu khối lượng giảm đi một nửa và tốc độ tăng lên gấp 4 lần thì động năng của vật sẽ:",
    options: ["Tăng gấp 2 lần.", "Tăng gấp 4 lần.", "Tăng gấp 8 lần.", "Tăng gấp 16 lần."],
    correct: 2,
    explain:
      "Ta có $$W_{d1} = \\frac{1}{2}mv^2$$. Khi $$m' = m/2$$ và $$v' = 4v$$, thì $$W_{d2} = \\frac{1}{2}(m/2)(4v)^2 = \\frac{1}{2}(m/2)(16v^2) = 8 \\cdot (\\frac{1}{2}mv^2)$$. Vậy tăng gấp 8 lần.",
  },
  {
    id: 2,
    question:
      "Một động cơ có công suất 5kW hoạt động liên tục trong 2 giờ. Công mà động cơ thực hiện được là bao nhiêu kWh?",
    options: ["10 kWh.", "2,5 kWh.", "10.000 kWh.", "3,6.10⁶ J."],
    correct: 0,
    explain:
      "Công thức $$A = P.t$$. Với $$P = 5 \\text{ kW}$$ và $$t = 2 \\text{ h}$$, ta có $$A = 5 \\times 2 = 10 \\text{ kWh}$$.",
  },
  {
    id: 3,
    question: "Trường hợp nào sau đây lực tác dụng sinh công âm?",
    options: [
      "Lực kéo động cơ khi xe tăng tốc.",
      "Trọng lực khi vật rơi tự do.",
      "Lực ma sát trượt khi vật đang chuyển động trên mặt phẳng ngang.",
      "Lực nâng khi cần cẩu nâng hàng lên cao.",
    ],
    correct: 2,
    explain: "Lực ma sát ngược chiều chuyển động (góc $$\\alpha = 180°$$), nên $$A = F.s.\\cos(180°) = -F.s < 0$$.",
  },
  {
    id: 4,
    question:
      "Một vật rơi tự do từ độ cao h xuống đất. Bỏ qua sức cản không khí. Tại vị trí động năng bằng 3 lần thế năng thì độ cao của vật so với mặt đất là:",
    options: ["h/2", "h/3", "h/4", "3h/4"],
    correct: 2,
    explain:
      "Bảo toàn cơ năng: $$W = W_t + W_d = W_t + 3W_t = 4W_t$$. Tại đỉnh: $$W = mgh$$. Tại điểm đó: $$4mgh' = mgh \\Rightarrow h' = h/4$$.",
  },
  {
    id: 5,
    question:
      "Chiếu tia sáng từ môi trường trong suốt có chiết suất n₁ sang môi trường có chiết suất n₂. Nếu n₁ < n₂ thì:",
    options: [
      "Góc khúc xạ r lớn hơn góc tới i.",
      "Góc khúc xạ r nhỏ hơn góc tới i.",
      "Góc khúc xạ r bằng góc tới i.",
      "Tia sáng bị phản xạ toàn phần.",
    ],
    correct: 1,
    explain:
      "Khi ánh sáng đi từ môi trường chiết quang kém sang môi trường chiết quang hơn (n₁ < n₂), tia sáng bị bẻ gãy lại gần pháp tuyến hơn, nên $$r < i$$.",
  },
  {
    id: 6,
    question: "Công thức liên hệ giữa công suất P, lực kéo F và tốc độ v (khi lực cùng hướng chuyển động) là:",
    options: ["$$P = F.v^2$$", "$$P = F/v$$", "$$v = P.F$$", "$$P = F.v$$"],
    correct: 3,
    explain: "Ta có $$P = A/t = (F.s)/t = F.(s/t) = F.v$$.",
  },
  {
    id: 7,
    question:
      "Đặt một vật sáng AB trước thấu kính hội tụ và cách thấu kính một khoảng d = 2f. Ảnh A'B' thu được có đặc điểm:",
    options: [
      "Ảnh ảo, cùng chiều, lớn gấp đôi vật.",
      "Ảnh thật, ngược chiều, bằng vật.",
      "Ảnh thật, ngược chiều, nhỏ hơn vật.",
      "Ảnh thật, ngược chiều, lớn hơn vật.",
    ],
    correct: 1,
    explain:
      "Với thấu kính hội tụ, khi vật đặt tại $$d = 2f$$ thì ảnh thật xuất hiện tại $$d' = 2f$$ và có độ lớn bằng vật.",
  },
  {
    id: 8,
    question:
      "Góc giới hạn phản xạ toàn phần i_gh được tính bằng công thức nào khi ánh sáng truyền từ môi trường n₁ sang môi trường n₂ (với n₁ > n₂)?",
    options: [
      "$$\\sin i_{gh} = n_1/n_2$$",
      "$$\\sin i_{gh} = n_2/n_1$$",
      "$$\\cos i_{gh} = n_2/n_1$$",
      "$$\\tan i_{gh} = n_1/n_2$$",
    ],
    correct: 1,
    explain: "Công thức góc tới hạn: $$\\sin i_{gh} = n_2 / n_1$$.",
  },
  {
    id: 9,
    question: "Vật AB đặt vuông góc với trục chính của một thấu kính phân kì. Ảnh A'B' luôn là:",
    options: [
      "Ảnh thật, ngược chiều, nhỏ hơn vật.",
      "Ảnh ảo, cùng chiều, lớn hơn vật.",
      "Ảnh ảo, cùng chiều, nhỏ hơn vật.",
      "Ảnh thật, cùng chiều, bằng vật.",
    ],
    correct: 2,
    explain: "Tính chất cơ bản của thấu kính phân kì đối với vật thật.",
  },
  {
    id: 10,
    question:
      "Khi ánh sáng trắng truyền qua lăng kính, tia sáng bị lệch về phía đáy và bị tách thành dải màu. Tia lệch nhiều nhất là tia màu:",
    options: ["Đỏ.", "Vàng.", "Lục.", "Tím."],
    correct: 3,
    explain: "Chiết suất của lăng kính đối với ánh sáng tím là lớn nhất, nên tia tím bị lệch nhiều nhất.",
  },
  {
    id: 11,
    question: "Đơn vị nào sau đây KHÔNG phải là đơn vị của năng lượng?",
    options: ["Joule (J).", "Calo.", "Kilowatt giờ (kWh).", "Newton (N)."],
    correct: 3,
    explain: "Newton (N) là đơn vị của lực. kWh là đơn vị năng lượng (công điện).",
  },
  {
    id: 12,
    question: "Để có hiện tượng phản xạ toàn phần, tia sáng phải đi từ:",
    options: [
      "Môi trường có chiết suất nhỏ sang môi trường có chiết suất lớn.",
      "Môi trường có chiết suất lớn sang môi trường có chiết suất nhỏ.",
      "Không khí vào nước.",
      "Nước vào thủy tinh.",
    ],
    correct: 1,
    explain: "Điều kiện cần: Ánh sáng truyền từ môi trường chiết quang hơn sang kém (n₁ > n₂).",
  },
]

export const tfData: TFQuestion[] = [
  {
    id: 1,
    statement: "Xét các phát biểu về Cơ năng và Sự chuyển hóa năng lượng:",
    items: [
      {
        text: "Cơ năng của vật luôn được bảo toàn trong mọi trường hợp, kể cả khi có ma sát.",
        isTrue: false,
        explain: "❌ Sai. Nếu có ma sát, một phần cơ năng chuyển hóa thành nhiệt năng.",
      },
      {
        text: "Một vật ném thẳng đứng lên cao: Thế năng tăng, động năng giảm.",
        isTrue: true,
        explain: "✓ Đúng. Khi lên cao tốc độ giảm (Wđ giảm) và độ cao tăng (Wt tăng).",
      },
      {
        text: "Hiệu suất của máy cơ đơn giản luôn nhỏ hơn 1 (hay < 100%).",
        isTrue: true,
        explain: "✓ Đúng. Vì luôn có công hao phí do ma sát.",
      },
      { text: "Khi lò xo bị nén, nó dự trữ thế năng đàn hồi.", isTrue: true, explain: "✓ Đúng." },
    ],
  },
  {
    id: 2,
    statement: "Xét các phát biểu về Quang học:",
    items: [
      {
        text: "Thấu kính hội tụ luôn cho ảnh ảo lớn hơn vật.",
        isTrue: true,
        explain: "✓ Đúng với trường hợp tạo ảnh ảo (d < f). Ảnh ảo của TKHT luôn lớn hơn vật.",
      },
      {
        text: "Thấu kính phân kì có thể dùng để chữa tật viễn thị.",
        isTrue: false,
        explain: "❌ Sai. Thấu kính phân kì chữa tật cận thị. Viễn thị dùng thấu kính hội tụ.",
      },
      {
        text: "Khi góc tới i = 0°, góc khúc xạ r cũng bằng 0°.",
        isTrue: true,
        explain: "✓ Đúng. Tia sáng vuông góc mặt phân cách truyền thẳng.",
      },
      {
        text: "Khi xảy ra phản xạ toàn phần, vẫn còn một phần ánh sáng bị khúc xạ sang môi trường thứ hai.",
        isTrue: false,
        explain: "❌ Sai. Phản xạ 'toàn phần' nghĩa là không còn tia khúc xạ.",
      },
    ],
  },
]

export const essayData: EssayQuestion[] = [
  {
    id: 1,
    question:
      "Một máy bơm nước đưa được <strong>1,5 m³</strong> nước lên cao <strong>10m</strong> trong thời gian <strong>10 phút</strong>. Lấy <strong>ρ<sub>nước</sub> = 1000 kg/m³</strong> và <strong>g = 10 m/s²</strong>.<br><br><strong>Tính công có ích thực hiện được.</strong>",
    solution: `<ul class="list-disc pl-5 space-y-2">
      <li><strong>Tính công có ích (A ích):</strong><br>
      - Khối lượng nước: $$m = \\rho.V = 1000 \\times 1,5 = 1500 \\text{ kg}$$.<br>
      - Trọng lượng nước: $$P = 10.m = 15000 \\text{ N}$$.<br>
      - Công có ích để nâng nước: $$A_{ci} = P.h = 15000 \\times 10 = 150.000 \\text{ J}$$ (hoặc <strong>150 kJ</strong>).</li>
    </ul>`,
  },
  {
    id: 2,
    question:
      "Một vật sáng AB cao <strong>2cm</strong> đặt vuông góc với trục chính của thấu kính hội tụ có tiêu cự <strong>f = 12 cm</strong>. Vật cách thấu kính một đoạn <strong>d = 8 cm</strong>.<br><br><strong>a) Vẽ ảnh minh họa (không cần đúng tỉ lệ tuyệt đối).</strong><br><strong>b) Xác định vị trí của ảnh (cách thấu kính bao nhiêu) và chiều cao của ảnh.</strong>",
    solution: `<ul class="list-disc pl-5 space-y-2">
      <li><strong>a) Vẽ ảnh:</strong><br>
      Vì $$d < f$$ (8 < 12), vật nằm trong khoảng tiêu cự. Ảnh tạo thành là <strong>ảnh ảo</strong>, cùng chiều và lớn hơn vật.</li>
      
      <li><strong>b) Tính toán:</strong><br>
      - Áp dụng công thức thấu kính: $$\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d'}$$<br>
      $$\\Rightarrow \\frac{1}{d'} = \\frac{1}{f} - \\frac{1}{d} = \\frac{1}{12} - \\frac{1}{8}$$<br>
      $$\\frac{1}{d'} = \\frac{2}{24} - \\frac{3}{24} = -\\frac{1}{24}$$<br>
      $$\\Rightarrow d' = -24 \\text{ cm}$$.<br>
      (Dấu âm chứng tỏ là ảnh ảo, cách thấu kính 24 cm).<br>
      <br>
      - Độ phóng đại ảnh: $$k = -\\frac{d'}{d} = -\\frac{-24}{8} = 3$$.<br>
      - Chiều cao ảnh: $$h' = |k|.h = 3 \\times 2 = 6 \\text{ cm}$$.<br>
      <strong>Kết luận:</strong> Ảnh ảo, cách thấu kính 24cm, cao 6cm.</li>
    </ul>`,
  },
  {
    id: 3,
    question:
      "Chiếu một tia sáng từ benzen có chiết suất <strong>n₁ = 1,5</strong> ra không khí <strong>(n₂ = 1)</strong>.<br><br><strong>a) Tính góc khúc xạ khi góc tới i = 30°.</strong><br><strong>b) Tính góc tới hạn i_gh. Nếu chiếu tia sáng với góc tới i = 45° thì hiện tượng gì xảy ra?</strong>",
    solution: `<ul class="list-disc pl-5 space-y-2">
      <li><strong>a) Tính góc khúc xạ (i = 30°):</strong><br>
      Áp dụng định luật khúc xạ: $$n_1 \\sin i = n_2 \\sin r$$<br>
      $$1,5 \\cdot \\sin(30°) = 1 \\cdot \\sin r$$<br>
      $$1,5 \\cdot 0,5 = \\sin r \\Rightarrow \\sin r = 0,75$$<br>
      $$\\Rightarrow r \\approx 48° 35'$$.</li>
      
      <li><strong>b) Góc tới hạn và hiện tượng:</strong><br>
      - Công thức: $$\\sin i_{gh} = \\frac{n_2}{n_1} = \\frac{1}{1,5} = \\frac{2}{3} \\approx 0,667$$<br>
      $$\\Rightarrow i_{gh} \\approx 41° 48'$$.<br>
      - Khi chiếu với góc tới $$i = 45°$$:<br>
      Ta thấy $$i = 45° > i_{gh}$$ (45 > 41,8).<br>
      Do đó, sẽ xảy ra hiện tượng <strong>Phản xạ toàn phần</strong>. Tia sáng không khúc xạ ra không khí mà bị phản xạ ngược lại môi trường benzen.</li>
    </ul>`,
  },
]
