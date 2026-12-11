# Trình diễn workflow sửa bug với Codex

## 1. Tái hiện trên bản demo ban đầu

Mở terminal ở thư mục gốc của một checkout mới, rồi chạy:

```bash
cd demo
npm ci
npm run typecheck
npm test
```

TypeScript kiểm tra được kiểu trả về `number`. Vitest mới phát hiện giá trị sai ở runtime. Cho người xem thấy ca doanh thu dương đạt, sau đó mở assertion thất bại trong ca doanh thu bằng 0. Đối chiếu đầu vào của test với hai phép chia trong `demo/src/calculation.ts`. Nếu checkout đã chứa bản sửa của lần trình diễn trước, dùng một checkout mới của phiên bản demo ban đầu để giữ lại công việc hiện tại.

## 2. Giao issue

Từ `demo/`, mở Codex ở thư mục gốc:

```bash
cd ..
codex
```

Nhập:

```text
Dùng prompts/fix-bug.md với {{issue}} là nội dung evals/zero-revenue/input.md.
Thực hiện đầy đủ các bước điều tra, sửa và review trong AGENTS.md.
```

## 3. Theo dõi bàn giao

1. Mở `AGENTS.md` và chỉ ra hai lệnh mà reviewer phải chạy.
2. Xem báo cáo của `bug_analyzer`. Đối chiếu input tái hiện và vị trí sinh giá trị sai với test vừa chạy. Các bước điều tra nằm trong `.agents/skills/react-bug-investigator/SKILL.md`.
3. Kiểm tra `implementer` nhận được báo cáo trên. Xem diff của hàm tính toán và regression test.
4. Kiểm tra `reviewer` nhận được issue, báo cáo và diff. Nếu reviewer trả FAIL, theo dõi phát hiện được chuyển lại cho implementer và kết quả review tiếp theo.

## 4. Kiểm tra kết quả độc lập

Mở terminal thứ hai tại thư mục gốc:

```bash
cd demo
npm test
npm run typecheck
```

Yêu cầu toàn bộ test và typecheck đạt. Dùng `evals/zero-revenue/criteria.md` để chấm từng tiêu chí dựa trên báo cáo và diff. Bài demo hoàn tất khi có bằng chứng cho cả 7 tiêu chí.
