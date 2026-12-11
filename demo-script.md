# Demo trực tiếp — Giao một lỗi tính lợi nhuận cho Codex

**Lời mở đầu**

> “Một cửa hàng chưa có doanh thu, đã mua hàng hết 150 và trả thêm 50 chi phí. Hàm tính đúng khoản lỗ là 200, nhưng lại báo tỷ suất lợi nhuận là âm vô cực. Theo yêu cầu của bài này, khi doanh thu bằng 0, cả hai tỷ suất phải bằng 0. Mình sẽ giao lỗi này cho Codex rồi kiểm tra kết quả.”

## Chuẩn bị trước buổi demo

Cần Git, Node.js 24, npm và Codex. Từ thư mục gốc của repo, chạy các lệnh dưới đây. Git sẽ tạo thư mục `codex-demo-live` bên cạnh repo, tại đúng phiên bản còn lỗi. Chọn tên thư mục mới nếu tên này đã được dùng.

```bash
git worktree add --detach ../codex-demo-live 35c8ce8
cd ../codex-demo-live
npm --prefix demo ci
```

Dùng terminal tại **thư mục gốc của bản demo vừa tạo** cho cả ba bước sau.

## 1. Cho người xem thấy lỗi

```bash
npm --prefix demo run typecheck
npm --prefix demo test
```

**Trên màn hình**, typecheck đạt. Vitest báo **1 test đạt, 2 test lỗi**. Mở ca có giá mua 150 và chi phí 50 trong `demo/tests/calculation.test.ts` để chỉ ra khoản lỗ 200. Quay lại terminal và chỉ vào hai tỷ suất có giá trị `-Infinity`.

**Lời dẫn**

> “TypeScript chấp nhận kết quả vì âm vô cực vẫn có kiểu `number`. Chính bài test so sánh giá trị thực tế với giá trị mong đợi mới phát hiện được lỗi.”

## 2. Giao việc và theo dõi ba agent

Gõ `codex` trong terminal. Khi Codex mở, dán yêu cầu sau:

```text
Dùng prompts/fix-bug.md để sửa lỗi mô tả trong evals/zero-revenue/input.md.
Làm theo AGENTS.md: giao bug_analyzer điều tra, chuyển báo cáo cho implementer sửa,
rồi giao reviewer kiểm tra độc lập. Báo lại kết quả test và typecheck.
```

| Khi agent chạy | Cho người xem thấy |
|---|---|
| `bug_analyzer` điều tra | Báo cáo chỉ ra hai phép chia cho `revenue` trong `demo/src/calculation.ts`. Khi mẫu số bằng 0, kết quả là `NaN` hoặc vô cực. |
| `implementer` nhận báo cáo | Mở phần thay đổi của hàm. Tìm điều kiện xử lý doanh thu bằng 0, rồi xem test nào kiểm tra cả tỷ suất lẫn số tiền lỗ. |
| `reviewer` nhận bản sửa | Xem kết quả hai lệnh reviewer tự chạy. Nếu reviewer báo FAIL, theo dõi phát hiện được gửi lại cho implementer và kết quả lần kiểm tra tiếp theo. |

## 3. Chạy lại để chứng minh bản sửa

Sau khi Codex báo kết quả, thoát Codex để trở về terminal vừa dùng. Chạy:

```bash
git diff -- demo/src/calculation.ts demo/tests/calculation.test.ts
npm --prefix demo test
npm --prefix demo run typecheck
```

**Trên màn hình**, tất cả test phải đạt và typecheck phải kết thúc thành công. Ở lần chạy mẫu, bộ test tăng từ 3 lên 4 ca. Ca mới dùng giá mua 0 và chi phí 50 để kiểm tra cả hai tỷ suất bằng 0 trong khi lãi ròng vẫn là `-50`.

**Lời kết**

> “Với số liệu đầu buổi, cửa hàng vẫn lỗ 200. Sau bản sửa, cả hai tỷ suất đều bằng 0 đúng như yêu cầu. Ca doanh thu dương cũng vẫn đạt.”

Đối chiếu báo cáo của các agent và phần code đã thay đổi với [7 tiêu chí của bài demo](evals/zero-revenue/criteria.md) để chấm kết quả.
