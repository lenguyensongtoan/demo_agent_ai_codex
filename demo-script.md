# Live Demo Script — Codex

## 1. Giới thiệu

> Workflow này xử lý bug software bằng một pipeline nhiều agent trên Codex. Bốn pillars — context, reusable prompt + eval, custom skill và subagents — được nối thành một luồng có handoff và quality gate rõ ràng.

## 2. Trình bày 4 pillars

Mở lần lượt các file sau:

1. `AGENTS.md` — context, engineering rules và quality gates của repository.
2. `prompts/fix-bug.md` — prompt điều phối có thể tái sử dụng.
3. `.agents/skills/react-bug-investigator/SKILL.md` — skill điều tra bug React/TypeScript và numeric boundary.
4. `.codex/agents/` — ba Codex subagent `bug_analyzer`, `implementer`, `reviewer`.
5. `evals/zero-revenue/criteria.md` — tiêu chí đánh giá khách quan.

Nhấn mạnh rằng Codex tự đọc `AGENTS.md` khi được mở tại root repository, nhận diện repo-scoped skill trong `.agents/skills/` và custom agent trong `.codex/agents/`.

## 3. Chuẩn bị trạng thái bug cho live demo

Repository hiện có thể đang ở trạng thái đã sửa, nên trước buổi demo hãy kiểm tra:

```bash
cd /Users/toan/Desktop/agentic-bug-fix-workflow/demo
npm install
npm test
```

Nếu cả hai test đang PASS, mở `demo/src/calculation.ts` và tạm đưa hai phép tính về trạng thái buggy:

```ts
const profitMargin = (grossProfit / revenue) * 100;
const profitMarginAfter = (profit / revenue) * 100;
```

Không sửa hoặc xóa regression test trong `demo/tests/calculation.test.ts`.

Chạy lại:

```bash
npm test
```

Kết quả cần trình chiếu trước khi gọi Codex:

```text
tests/calculation.test.ts
1 passed, 1 failed
expected NaN to be 0
```

Đây là bằng chứng tái hiện bug: khi `revenue = 0`, phép chia `0 / 0` tạo ra `NaN`.

## 4. Khởi động Codex

Từ root project:

```bash
cd /Users/toan/Desktop/agentic-bug-fix-workflow
hash -r
codex
```

Nếu terminal vẫn chưa nhận lệnh, dùng đường dẫn đã cài:

```bash
/opt/homebrew/bin/codex
```

## 5. Chạy reusable prompt

Dán prompt sau vào Codex:

```text
Use prompts/fix-bug.md with this issue:

When revenue is zero, profitMargin and profitMarginAfter must never return NaN or Infinity.
Fix the bug using the repository agentic workflow.
```

## 6. Theo dõi pipeline

Trong lúc Codex chạy, trình bày tuần tự các stage:

1. Main agent đọc `AGENTS.md` và issue.
2. `bug_analyzer` tái hiện lỗi, dùng `react-bug-investigator`, xác định root cause nhưng không sửa code.
3. Main agent chuyển structured analysis report sang `implementer`.
4. `implementer` thêm guard tại domain calculation và giữ nguyên public API.
5. Main agent chuyển issue, analyzer report và diff sang `reviewer`.
6. `reviewer` chạy `npm test` và `npm run typecheck`, sau đó trả `PASS` hoặc `FAIL` kèm bằng chứng.
7. Nếu `FAIL`, actionable findings được gửi lại `implementer`; tối đa hai repair iterations.

Có thể dùng `/agent` trong Codex CLI để xem và chuyển giữa các agent thread.

Pipeline mong đợi:

```text
User issue
  ↓
Main Codex agent + AGENTS.md
  ↓
bug_analyzer + react-bug-investigator
  ↓
Structured root-cause report
  ↓
implementer
  ↓
Minimal fix + regression test
  ↓
reviewer
  ↓
Tests and typecheck PASS
  ↓
Final report
```

## 7. Chứng minh kết quả

Sau khi Codex hoàn tất, thoát hoặc mở terminal khác và chạy:

```bash
cd /Users/toan/Desktop/agentic-bug-fix-workflow/demo
npm test
npm run typecheck
```

Kết quả mong đợi:

```text
Test Files  1 passed
Tests       2 passed
tsc --noEmit
```

Kiểm tra fix trong `demo/src/calculation.ts`:

```ts
const profitMargin = revenue === 0 ? 0 : (grossProfit / revenue) * 100;
const profitMarginAfter = revenue === 0 ? 0 : (profit / revenue) * 100;
```

Sau đó đối chiếu output của workflow với `evals/zero-revenue/criteria.md`. Chỉ kết luận thành công khi mọi tiêu chí và cả hai quality gates đều PASS.

## 8. Kết luận

> Điểm chính không phải AI có thể viết một dòng guard chia cho 0. Điểm chính là bug được xử lý bằng workflow có repository context, capability chuyên biệt, delegation tuần tự, handoff có cấu trúc, regression safety và quality gate có thể kiểm chứng.

## Checklist trước khi thuyết trình

- [ ] `codex --version` chạy được.
- [ ] Dependencies trong `demo/` đã được cài.
- [ ] Source đã được đưa về trạng thái buggy, nhưng regression test vẫn được giữ nguyên.
- [ ] `npm test` thể hiện đúng 1 PASS và 1 FAIL trước khi chạy Codex.
- [ ] Codex được mở tại root repository.
- [ ] Có sẵn terminal thứ hai để chạy validation cuối.
- [ ] Sau demo, `npm test` và `npm run typecheck` đều PASS.
