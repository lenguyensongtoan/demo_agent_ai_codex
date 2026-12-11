# Sửa bug TypeScript bằng Codex

Repo này minh họa cách giao một issue cho Codex, từ tái hiện lỗi đến kiểm tra bản sửa. Bài tập nằm trong `demo/`. Hàm `calculateProfit` tính đúng với bộ dữ liệu doanh thu dương, nhưng trả về `NaN` hoặc `-Infinity` cho biên lợi nhuận khi doanh thu bằng 0.

## Chạy từ một checkout mới

Dùng Node.js 24 và npm để chạy demo. Các phiên bản Node.js được hỗ trợ nằm trong [demo/package.json](demo/package.json). Khi mở Codex, đánh dấu repo là project tin cậy để Codex nạp cấu hình của project. [Tài liệu cấu hình Codex](https://developers.openai.com/codex/config-basic)

Từ thư mục gốc của repo, chạy lần lượt:

```bash
cd demo
npm ci
npm run typecheck
npm test
```

Ở trạng thái ban đầu, typecheck phải đạt. Trong kết quả Vitest, ca doanh thu dương phải đạt và ca doanh thu bằng 0 phải thất bại ở phép so sánh biên lợi nhuận với 0. Nếu npm báo thiếu package hoặc Vitest không tìm thấy test, bước tái hiện chưa thành công.

## Giao issue cho Codex

Từ thư mục `demo/`, chạy:

```bash
cd ..
codex
```

Nhập yêu cầu sau:

```text
Dùng prompts/fix-bug.md. Giá trị của {{issue}} là nội dung evals/zero-revenue/input.md.
Sửa lỗi trong demo/ theo quy trình ở AGENTS.md.
```

| Bước | Trách nhiệm | Đầu ra |
|---|---|---|
| `bug_analyzer` | Tái hiện lỗi, dùng skill điều tra để lần theo phép tính | Input gây lỗi, nguyên nhân, vị trí cần sửa và rủi ro |
| `implementer` | Nhận báo cáo, sửa logic và bổ sung hoặc cập nhật regression test | Diff và test cho hành vi mong đợi |
| `reviewer` | Đối chiếu issue, báo cáo và diff, chạy hai lệnh kiểm tra trong `demo/` | PASS hoặc FAIL kèm bằng chứng |

Khi reviewer trả FAIL, Codex chuyển các phát hiện cho implementer rồi yêu cầu review lại. Sau tối đa hai vòng sửa tiếp theo, Codex báo phần còn vướng nếu vẫn còn lỗi.

## Xác nhận kết quả

Từ thư mục gốc, chạy lại:

```bash
cd demo
npm test
npm run typecheck
```

Sau khi sửa, cả hai lệnh phải thành công. Khi doanh thu bằng 0, cả hai tỷ lệ phải bằng 0 và số tiền lãi/lỗ vẫn phản ánh chi phí. Dùng [bảng chấm golden case](evals/zero-revenue/criteria.md) để đánh giá cả bản sửa và báo cáo bàn giao. [Bản giải tham khảo](reference-solution/) dành cho bước đối chiếu sau demo.

## Tài liệu trong repo

- [AGENTS.md](AGENTS.md) quy định phạm vi thay đổi, thứ tự bàn giao và lệnh kiểm tra.
- [Cấu hình subagent](.codex/agents/) khai báo vai trò và hướng dẫn riêng cho từng agent.
- [Skill điều tra](.agents/skills/react-bug-investigator/SKILL.md) hướng dẫn tìm nơi phát sinh giá trị sai trong React/TypeScript.
- [Prompt sửa bug](prompts/fix-bug.md) dùng lại được cho issue khác qua biến `{{issue}}`.
- [Kịch bản demo](demo-script.md) và [checklist](submission-checklist.md) dùng khi trình diễn workflow.
