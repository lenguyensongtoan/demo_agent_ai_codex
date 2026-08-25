# Submission Checklist

- [ ] Có context file (`CLAUDE.md`).
- [ ] Context file chứa coding rules và quality gates thật sự được workflow dùng.
- [ ] Có ít nhất một reusable prompt (`prompts/fix-bug.md`).
- [ ] Prompt có input biến `{{issue}}`, không hard-code một bug duy nhất.
- [ ] Có golden eval (`evals/zero-revenue/`).
- [ ] Có tiêu chí PASS/FAIL rõ ràng.
- [ ] Có custom skill (`.claude/skills/react-bug-investigator/SKILL.md`).
- [ ] Skill có file hỗ trợ (`checklist.md`, `examples.md`).
- [ ] Có ít nhất một subagent; bài mẫu dùng ba subagent.
- [ ] Output analyzer được truyền cho implementer.
- [ ] Reviewer độc lập với implementer.
- [ ] Reviewer chạy test + typecheck.
- [ ] Có repair loop khi reviewer FAIL.
- [ ] Demo bắt đầu từ bug thật/failing test.
- [ ] Demo kết thúc bằng passing test và eval 7/7.
- [ ] Không chỉ mở file giải thích; phải chạy workflow trực tiếp.
