# Cách dùng agent trong dự án

Từ thư mục gốc, cài các gói phụ thuộc và mở Codex.

```bash
npm --prefix demo ci
codex
```

Dán yêu cầu sau để chạy bài sửa lỗi doanh thu bằng 0.

```text
Dùng prompts/fix-bug.md với {{issue}} là nội dung evals/zero-revenue/input.md.
```

## Ba agent phối hợp thế nào?

Codex chính nhận yêu cầu và lần lượt chuyển kết quả giữa ba agent.

1. **`bug_analyzer`** tái hiện lỗi và chỉ ra dòng mã gây lỗi.
2. **`implementer`** nhận báo cáo, sửa mã trong `demo/` và bổ sung hoặc cập nhật kiểm thử hồi quy.
3. **`reviewer`** kiểm tra bản sửa độc lập, chạy `npm test` và `npm run typecheck` trong `demo/`, rồi kết luận `PASS` hoặc `FAIL`.

Nếu chưa đạt, Codex chuyển các điểm cần sửa lại cho `implementer` rồi yêu cầu kiểm tra lại, tối đa hai vòng. Quy trình nằm trong [AGENTS.md](AGENTS.md), còn vai trò của từng agent nằm trong [thư mục cấu hình](.codex/agents/).
