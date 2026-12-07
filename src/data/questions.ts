export type QuestionLevel = 'M1' | 'M2' | 'M3';

export type QuestionType =
  | 'mcq'
  | 'dual-numeric'
  | 'numeric'
  | 'geometry-5';

export type VisualType =
  | 'none'
  | 'flow-2b'
  | 'geometry-5'
  | 'convenient-7a'
  | 'division-7b'
  | 'backpack-10';

export interface McqOption {
  id: 'A' | 'B' | 'C' | 'D';
  label: string;
}

export interface NumericField {
  id: string;
  prefix: string;
  suffix: string;
  expectedValue: number;
  expectedDisplay: string;
  placeholder?: string;
}

export interface SolutionStep {
  label: string;
  detail: string;
}

export interface QuizQuestion {
  id: string;
  code: string; // e.g., "Câu 1a"
  level: QuestionLevel;
  levelLabel: string;
  pdfPoints: string; // e.g., "1 đ"
  topic: string;
  type: QuestionType;
  prompt: string;
  subNote?: string;
  visual: VisualType;
  options?: McqOption[];
  correctOptionId?: 'A' | 'B' | 'C' | 'D';
  numericFields?: NumericField[];
  hint?: string;
  correctSummary: string;
  solutionSteps: SolutionStep[];
}

export const POINTS_PER_CORRECT = 10;

export const BACKPACK_DATA = [
  { day: 'Thứ Hai', shortDay: 'T2', weight: 3.4 },
  { day: 'Thứ Ba', shortDay: 'T3', weight: 3.8 },
  { day: 'Thứ Tư', shortDay: 'T4', weight: 2.9 },
  { day: 'Thứ Năm', shortDay: 'T5', weight: 4.1 },
  { day: 'Thứ Sáu', shortDay: 'T6', weight: 3.3 },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1a',
    code: 'Câu 1a',
    level: 'M1',
    levelLabel: 'Nhận biết',
    pdfPoints: '1 đ',
    topic: 'Chia số thập phân cho số tự nhiên',
    type: 'mcq',
    prompt: 'Kết quả phép chia 67,2 : 12 là:',
    visual: 'none',
    options: [
      { id: 'A', label: '0,56' },
      { id: 'B', label: '5,6' },
      { id: 'C', label: '56,6' },
      { id: 'D', label: '5,06' },
    ],
    correctOptionId: 'B',
    correctSummary: 'B. 5,6',
    solutionSteps: [
      { label: 'Bước 1', detail: 'Chia phần nguyên: 67 chia 12 được 5 (5 × 12 = 60), dư 7.' },
      { label: 'Bước 2', detail: 'Viết dấu phẩy vào thương rồi hạ 2 được 72. Lấy 72 : 12 = 6.' },
      { label: 'Kết luận', detail: '67,2 : 12 = 5,6.' },
    ],
  },
  {
    id: 'q1b',
    code: 'Câu 1b',
    level: 'M1',
    levelLabel: 'Nhận biết',
    pdfPoints: '1 đ',
    topic: 'Nhân nhẩm số thập phân với 10, 100, 1000',
    type: 'mcq',
    prompt: 'Số 15,08 nhân với số nào để được 1508?',
    visual: 'none',
    options: [
      { id: 'A', label: '10' },
      { id: 'B', label: '100' },
      { id: 'C', label: '1000' },
      { id: 'D', label: '10000' },
    ],
    correctOptionId: 'B',
    correctSummary: 'B. 100',
    solutionSteps: [
      { label: 'Nhận xét', detail: 'Từ 15,08 thành 1508, dấu phẩy đã dịch chuyển sang bên phải 2 chữ số.' },
      { label: 'Quy tắc', detail: 'Muốn dịch dấu phẩy sang phải 2 chữ số, ta nhân số đó với 100.' },
      { label: 'Kiểm tra', detail: '15,08 × 100 = 1508.' },
    ],
  },
  {
    id: 'q2a',
    code: 'Câu 2a',
    level: 'M1',
    levelLabel: 'Nhận biết',
    pdfPoints: '1 đ',
    topic: 'Dịch chuyển dấu phẩy số thập phân',
    type: 'mcq',
    prompt: 'Khi chuyển dấu phẩy của số 143,1 sang bên trái ba chữ số thì số đó đã giảm đi bao nhiêu lần?',
    visual: 'none',
    options: [
      { id: 'A', label: '10 lần' },
      { id: 'B', label: '100 lần' },
      { id: 'C', label: '1000 lần' },
      { id: 'D', label: '10000 lần' },
    ],
    correctOptionId: 'C',
    correctSummary: 'C. 1000 lần',
    solutionSteps: [
      { label: 'Quy tắc', detail: 'Chuyển dấu phẩy sang bên trái 1, 2, 3 chữ số tức là chia cho 10, 100, 1000.' },
      { label: 'Áp dụng', detail: 'Chuyển dấu phẩy của 143,1 sang trái 3 chữ số được 0,1431 (tức 143,1 : 1000).' },
      { label: 'Kết luận', detail: 'Số đó đã giảm đi 1000 lần.' },
    ],
  },
  {
    id: 'q2b',
    code: 'Câu 2b',
    level: 'M1',
    levelLabel: 'Nhận biết',
    pdfPoints: '1 đ',
    topic: 'Chuỗi phép tính nhân, chia nhẩm',
    type: 'mcq',
    prompt: 'Các số thích hợp điền vào ô trống theo thứ tự từ trái sang phải là:',
    visual: 'flow-2b',
    options: [
      { id: 'A', label: '304; 3,04; 30,4' },
      { id: 'B', label: '3040; 30,4; 0,304' },
      { id: 'C', label: '3040; 3,04; 0,304' },
      { id: 'D', label: '304; 3,04; 0,0304' },
    ],
    correctOptionId: 'D',
    correctSummary: 'D. 304; 3,04; 0,0304',
    solutionSteps: [
      { label: 'Ô trống 1', detail: '3,04 × 100 = 304 (dịch dấu phẩy sang phải 2 chữ số).' },
      { label: 'Ô trống 2', detail: '304 × 0,01 = 3,04 (nhân 0,01 tức dịch dấu phẩy sang trái 2 chữ số).' },
      { label: 'Ô trống 3', detail: '3,04 : 100 = 0,0304 (chia 100 tức dịch dấu phẩy sang trái 2 chữ số).' },
    ],
  },
  {
    id: 'q3',
    code: 'Câu 3',
    level: 'M1',
    levelLabel: 'Nhận biết',
    pdfPoints: '0,5 đ',
    topic: 'Đổi đơn vị đo độ dài và diện tích',
    type: 'dual-numeric',
    prompt: 'Điền số thập phân thích hợp vào chỗ trống:',
    visual: 'none',
    numericFields: [
      {
        id: 'dm',
        prefix: '1,12 cm =',
        suffix: 'dm',
        expectedValue: 0.112,
        expectedDisplay: '0,112',
        placeholder: 'Ví dụ: 0,112',
      },
      {
        id: 'cm2',
        prefix: '13,8 mm² =',
        suffix: 'cm²',
        expectedValue: 0.138,
        expectedDisplay: '0,138',
        placeholder: 'Ví dụ: 0,138',
      },
    ],
    hint: 'Nhớ bảng đơn vị đo: 1 dm = 10 cm; 1 cm² = 100 mm².',
    correctSummary: '1,12 cm = 0,112 dm  và  13,8 mm² = 0,138 cm²',
    solutionSteps: [
      { label: 'Đổi cm sang dm', detail: 'Vì 1 dm = 10 cm nên 1,12 cm = 1,12 : 10 = 0,112 dm.' },
      { label: 'Đổi mm² sang cm²', detail: 'Vì 1 cm² = 100 mm² nên 13,8 mm² = 13,8 : 100 = 0,138 cm².' },
    ],
  },
  {
    id: 'q4',
    code: 'Câu 4',
    level: 'M2',
    levelLabel: 'Thông hiểu',
    pdfPoints: '1 đ',
    topic: 'Giải toán có lời văn (Phép nhân số thập phân)',
    type: 'numeric',
    prompt:
      'Mỗi ngày 1 con bò sữa cho 14,5 lít sữa. Hỏi trang trại nhà bác Ba nuôi 70 con bò sữa thì mỗi ngày bác thu hoạch được bao nhiêu lít sữa?',
    visual: 'none',
    numericFields: [
      {
        id: 'milk',
        prefix: 'Đáp số:',
        suffix: 'lít sữa',
        expectedValue: 1015,
        expectedDisplay: '1015',
        placeholder: 'Nhập số lít sữa...',
      },
    ],
    hint: 'Lấy số lít sữa của 1 con bò nhân với tổng số con bò.',
    correctSummary: '1015 lít sữa',
    solutionSteps: [
      { label: 'Tóm tắt', detail: '1 con bò: 14,5 lít/ngày  |  70 con bò: ? lít/ngày.' },
      {
        label: 'Bài giải',
        detail: 'Mỗi ngày trang trại nhà bác Ba thu hoạch được số lít sữa là: 14,5 × 70 = 1015 (lít).',
      },
      { label: 'Đáp số', detail: '1015 lít sữa.' },
    ],
  },
  {
    id: 'q5',
    code: 'Câu 5',
    level: 'M1',
    levelLabel: 'Nhận biết',
    pdfPoints: '1 đ',
    topic: 'Hình tam giác và hình thang',
    type: 'geometry-5',
    prompt: 'Quan sát hình vẽ và hãy nêu tên đáy và đường cao tương ứng của tam giác ABD và hình thang BECD.',
    visual: 'geometry-5',
    hint: 'Chạm vào hai nút trên hình để làm nổi bật Tam giác ABD và Hình thang BECD, chú ý các kí hiệu góc vuông tại A và E.',
    correctSummary: 'Tam giác ABD: đáy AB, đường cao AD (hoặc đáy AD, đường cao AB)  ·  Hình thang BECD: hai đáy BE và DC, đường cao EC',
    solutionSteps: [
      {
        label: 'Tam giác ABD',
        detail:
          'Là tam giác vuông tại A (góc BAD = 90°). Nếu chọn đáy là AB thì đường cao tương ứng là AD (hoặc đáy AD, đường cao tương ứng là AB).',
      },
      {
        label: 'Hình thang BECD',
        detail:
          'Có cạnh BE song song với cạnh DC nên hai đáy là BE và DC. Cạnh bên EC vuông góc với hai đáy (góc BEC = 90°) nên EC là đường cao tương ứng.',
      },
    ],
  },
  {
    id: 'q6',
    code: 'Câu 6',
    level: 'M2',
    levelLabel: 'Thông hiểu',
    pdfPoints: '1 đ',
    topic: 'Hình học thực tế (Hình chữ nhật)',
    type: 'numeric',
    prompt:
      'Vườn cây ăn quả nhà ông ngoại dạng hình chữ nhật có chiều rộng 15,6 m, chiều dài bằng 5/3 chiều rộng. Ông đã dùng phần đất có diện tích 39 m² dọc theo chiều rộng (như hình vẽ) để xây chuồng heo. Tính chiều dài phần đất còn lại của khu vườn?',
    visual: 'none',
    numericFields: [
      {
        id: 'length',
        prefix: 'Chiều dài còn lại:',
        suffix: 'm',
        expectedValue: 23.5,
        expectedDisplay: '23,5',
        placeholder: 'Ví dụ: 23,5',
      },
    ],
    hint: 'Tính chiều dài cả khu vườn trước (15,6 × 5/3), sau đó trừ đi chiều dài phần chuồng heo (39 : 15,6).',
    correctSummary: '23,5 m',
    solutionSteps: [
      {
        label: 'Bước 1',
        detail: 'Chiều dài ban đầu của khu vườn là: 15,6 × 5/3 = (15,6 : 3) × 5 = 26 (m).',
      },
      {
        label: 'Bước 2',
        detail: 'Chiều dài phần đất xây chuồng heo là: 39 : 15,6 = 2,5 (m).',
      },
      {
        label: 'Bước 3',
        detail: 'Chiều dài phần đất còn lại của khu vườn là: 26 - 2,5 = 23,5 (m).',
      },
    ],
  },
  {
    id: 'q7a',
    code: 'Câu 7a',
    level: 'M2',
    levelLabel: 'Thông hiểu',
    pdfPoints: '1 đ',
    topic: 'Tính bằng cách thuận tiện',
    type: 'numeric',
    prompt: 'Tính bằng cách thuận tiện:  0,25 × 1,08 × 0,04',
    visual: 'convenient-7a',
    numericFields: [
      {
        id: 'conv',
        prefix: 'Kết quả =',
        suffix: '',
        expectedValue: 0.0108,
        expectedDisplay: '0,0108',
        placeholder: 'Nhập kết quả...',
      },
    ],
    hint: 'Nhóm (0,25 × 0,04) lại để tạo thành số tròn 0,01 rồi nhân với 1,08.',
    correctSummary: '0,0108',
    solutionSteps: [
      { label: 'Nhóm số', detail: '0,25 × 1,08 × 0,04 = (0,25 × 0,04) × 1,08' },
      { label: 'Tính trong ngoặc', detail: '= 0,01 × 1,08' },
      { label: 'Kết quả', detail: '= 0,0108' },
    ],
  },
  {
    id: 'q7b',
    code: 'Câu 7b',
    level: 'M2',
    levelLabel: 'Thông hiểu',
    pdfPoints: '1 đ',
    topic: 'Đặt tính rồi tính (Chia hai số thập phân)',
    type: 'numeric',
    prompt: 'Đặt tính rồi tính:  2,286 : 1,8',
    visual: 'division-7b',
    numericFields: [
      {
        id: 'div',
        prefix: '2,286 : 1,8 =',
        suffix: '',
        expectedValue: 1.27,
        expectedDisplay: '1,27',
        placeholder: 'Nhập thương...',
      },
    ],
    hint: 'Bỏ dấu phẩy ở số chia 1,8 thành 18, đồng thời dời dấu phẩy ở số bị chia sang phải 1 chữ số thành 22,86 rồi chia.',
    correctSummary: '1,27',
    solutionSteps: [
      {
        label: 'Chuyển phép chia',
        detail: 'Chuyển dấu phẩy sang phải 1 chữ số ở cả hai số: 2,286 : 1,8 = 22,86 : 18.',
      },
      {
        label: 'Chia lần lượt',
        detail: '22 : 18 = 1 (dư 4); viết dấu phẩy; hạ 8 được 48 : 18 = 2 (dư 12); hạ 6 được 126 : 18 = 7.',
      },
      { label: 'Kết quả', detail: '2,286 : 1,8 = 1,27.' },
    ],
  },
  {
    id: 'q8',
    code: 'Câu 8',
    level: 'M2',
    levelLabel: 'Thông hiểu',
    pdfPoints: '1 đ',
    topic: 'Giải toán có lời văn (Khối lượng)',
    type: 'numeric',
    prompt:
      'Một can dầu ăn chứa 10 lít dầu. Biết một lít dầu ăn cân nặng 0,9 kg, can rỗng cân nặng 0,45 kg. Hỏi can dầu đó cân nặng bao nhiêu ki-lô-gam?',
    visual: 'none',
    numericFields: [
      {
        id: 'oil',
        prefix: 'Can dầu nặng:',
        suffix: 'kg',
        expectedValue: 9.45,
        expectedDisplay: '9,45',
        placeholder: 'Ví dụ: 9,45',
      },
    ],
    hint: 'Cân nặng cả can dầu = cân nặng 10 lít dầu + cân nặng vỏ can rỗng.',
    correctSummary: '9,45 kg',
    solutionSteps: [
      { label: 'Bước 1', detail: 'Khối lượng của 10 lít dầu ăn là: 0,9 × 10 = 9 (kg).' },
      { label: 'Bước 2', detail: 'Can dầu đó cân nặng tất cả là: 9 + 0,45 = 9,45 (kg).' },
      { label: 'Đáp số', detail: '9,45 kg.' },
    ],
  },
  {
    id: 'q9',
    code: 'Câu 9',
    level: 'M3',
    levelLabel: 'Vận dụng',
    pdfPoints: '2 đ',
    topic: 'Toán tổng hợp & đổi đơn vị yến sang kg',
    type: 'numeric',
    prompt:
      'Nhà cô Sáu có hai chuồng lợn, mỗi chuồng nuôi 4 con lợn. Mỗi ngày, một con lợn ăn hết 0,125 yến cám. Hỏi mỗi ngày đàn lợn nhà cô Sáu ăn hết bao nhiêu ki-lô-gam cám?',
    visual: 'none',
    numericFields: [
      {
        id: 'feed',
        prefix: 'Mỗi ngày ăn hết:',
        suffix: 'kg cám',
        expectedValue: 10,
        expectedDisplay: '10',
        placeholder: 'Nhập số kg...',
      },
    ],
    hint: 'Tìm tổng số con lợn (2 chuồng × 4 con), chú ý đổi 1 yến = 10 kg.',
    correctSummary: '10 kg',
    solutionSteps: [
      { label: 'Bước 1', detail: 'Đàn lợn nhà cô Sáu có tất cả số con là: 4 × 2 = 8 (con).' },
      { label: 'Bước 2', detail: 'Đổi: 0,125 yến = 0,125 × 10 = 1,25 kg (vì 1 yến = 10 kg).' },
      {
        label: 'Bước 3',
        detail: 'Mỗi ngày đàn lợn ăn hết số ki-lô-gam cám là: 1,25 × 8 = 10 (kg).',
      },
      { label: 'Đáp số', detail: '10 kg cám.' },
    ],
  },
  {
    id: 'q10',
    code: 'Câu 10',
    level: 'M1',
    levelLabel: 'Nhận biết',
    pdfPoints: '0,5 đ',
    topic: 'Thống kê & đọc biểu đồ khối lượng',
    type: 'mcq',
    prompt:
      'Tìm hiểu về khối lượng cặp sách của một bạn học sinh trong 5 ngày học. Quan sát biểu đồ khối lượng bên dưới, nhận định nào sau đây là ĐÚNG?',
    subNote:
      'Lưu ý: Phiếu đề gốc chỉ hiển thị câu dẫn mở đầu của Câu 10; trò chơi bổ sung bảng số liệu 5 ngày học để các em hoàn thành trọn vẹn đến câu cuối cùng.',
    visual: 'backpack-10',
    options: [
      {
        id: 'A',
        label: 'Thứ Năm nặng nhất (4,1 kg), Thứ Tư nhẹ nhất (2,9 kg), tổng 5 ngày là 17,5 kg.',
      },
      {
        id: 'B',
        label: 'Thứ Ba nặng nhất (3,8 kg), Thứ Tư nhẹ nhất (2,9 kg), tổng 5 ngày là 17,5 kg.',
      },
      {
        id: 'C',
        label: 'Thứ Năm nặng nhất (4,1 kg), Thứ Hai nhẹ nhất (3,4 kg), tổng 5 ngày là 16,5 kg.',
      },
      {
        id: 'D',
        label: 'Thứ Sáu nặng nhất (3,3 kg), Thứ Tư nhẹ nhất (2,9 kg), tổng 5 ngày là 18,5 kg.',
      },
    ],
    correctOptionId: 'A',
    correctSummary: 'A. Thứ Năm nặng nhất (4,1 kg), Thứ Tư nhẹ nhất (2,9 kg), tổng 5 ngày là 17,5 kg.',
    solutionSteps: [
      { label: 'So sánh', detail: 'Trong 5 ngày: 4,1 kg (Thứ Năm) lớn nhất và 2,9 kg (Thứ Tư) nhỏ nhất.' },
      { label: 'Tính tổng', detail: '3,4 + 3,8 + 2,9 + 4,1 + 3,3 = 17,5 (kg).' },
      { label: 'Kết luận', detail: 'Đáp án A chính xác.' },
    ],
  },
];

/**
 * Parses Vietnamese/international decimal strings like "0,112", " 23.5 m ", "1 015"
 */
export function parseStudentNumber(raw: string): number | null {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/(lít sữa|lít|kg cám|kg|cm²|mm²|dm|cm|m²|m|lần)/g, '')
    .replace(/\s+/g, '')
    .replace(/,/g, '.');

  if (!cleaned || !/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return null;
  }
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

export function numbersMatch(actual: number | null, expected: number): boolean {
  if (actual === null) return false;
  return Math.abs(actual - expected) < 1e-6;
}
