# Checklist trình diễn Codex

- [ ] Mở Codex ở thư mục gốc có `AGENTS.md` và ba vai trò trong `.codex/agents/`.
- [ ] Từ `demo/`, chạy được `npm ci`, typecheck đạt và Vitest tái hiện lỗi doanh thu bằng 0.
- [ ] Giao issue qua `prompts/fix-bug.md` với đầu vào từ `evals/zero-revenue/input.md`.
- [ ] Analyzer dùng `.agents/skills/react-bug-investigator/SKILL.md` và trả báo cáo có bằng chứng.
- [ ] Implementer nhận báo cáo, sửa logic trong `demo/` và bổ sung hoặc cập nhật regression test.
- [ ] Reviewer độc lập nhận issue, báo cáo và diff, rồi chạy `npm test` và `npm run typecheck` từ `demo/`.
- [ ] Nếu reviewer trả FAIL, ghi nhận phát hiện, bản sửa tiếp theo và kết quả review lại.
- [ ] Báo cáo cuối có kết quả hai lệnh kiểm tra và đủ bằng chứng để chấm 7/7 theo `evals/zero-revenue/criteria.md`.
