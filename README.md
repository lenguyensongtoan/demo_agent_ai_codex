# Agentic Bug Fix Workflow (Codex)

> Bài mẫu hoàn chỉnh cho yêu cầu xây dựng **agentic workflow** cho một tác vụ software-engineering thực tế, có đủ 4 pillars: Context, Reusable Prompt + Eval, Custom Skill, Subagents.

## 1. Use case

**Automated Bug Fix Pipeline**

Bug dùng để demo:

> Khi `revenue = 0`, `profitMargin` và `profitMarginAfter` có thể trở thành `NaN`/`Infinity` và bị hiển thị trên UI.

Workflow phải tự:

1. Đọc context/rules của repository.
2. Phân tích bug và tìm root cause.
3. Sửa code với thay đổi tối thiểu.
4. Thêm/cập nhật test.
5. Review diff và chạy validation.
6. Chỉ kết thúc khi các gate đều PASS.

---

## 2. Mapping 4 pillars

| Pillar | File/Folder | Vai trò |
|---|---|---|
| Context file | `AGENTS.md` | Context + coding rules + quality gates for Codex |
| Reusable prompt | `prompts/fix-bug.md` | Prompt dùng lại cho mọi bug |
| Eval / golden case | `evals/zero-revenue/` | Kiểm tra chất lượng prompt/workflow |
| Custom skill | `.agents/skills/react-bug-investigator/` | Năng lực điều tra bug React/TypeScript |
| Subagents | `.codex/agents/` | Analyzer → Implementer → Reviewer |

---

## 3. Workflow

```mermaid
flowchart TD
    U[User issue] --> O[Main Codex agent]
    O --> C[Read AGENTS.md]
    C --> A[bug_analyzer subagent]
    A --> S[react-bug-investigator skill]
    S --> R1[Analysis report]
    R1 --> I[implementer subagent]
    I --> D[Code diff + tests]
    D --> R[reviewer subagent]
    R --> G{Quality gates pass?}
    G -- No --> I
    G -- Yes --> F[Final report]
```

Điểm quan trọng: output của agent trước phải trở thành input của agent sau. Đây là pipeline, không phải ba prompt rời rạc.

---

## 4. Cấu trúc repository

```text
agentic-bug-fix-workflow/
├── AGENTS.md
├── README.md
├── prompts/
│   └── fix-bug.md
├── .codex/agents/
│   ├── bug-analyzer.toml
│   ├── implementer.toml
│   └── reviewer.toml
├── .agents/skills/
│   └── react-bug-investigator/
│       └── SKILL.md
├── evals/
│   └── zero-revenue/
│       ├── input.md
│       ├── expected.md
│       └── criteria.md
├── demo/
│   ├── package.json
│   ├── tsconfig.json
│   ├── src/calculation.ts
│   └── tests/calculation.test.ts
├── reference-solution/
│   ├── src/calculation.ts
│   └── tests/calculation.test.ts
├── demo-script.md
└── submission-checklist.md
```

---

## 5. Demo bằng Codex

### Chuẩn bị

```bash
cd agentic-bug-fix-workflow/demo
npm install
npm test
```

Test `revenue = 0` ban đầu sẽ fail. Đây là trạng thái cố ý để demo agent sửa bug.

Sau đó mở Codex tại root project:

```bash
cd ..
codex
```

Dùng nội dung trong `prompts/fix-bug.md`, truyền issue:

```text
When revenue is zero, profitMargin and profitMarginAfter must never return NaN or Infinity.
Fix the bug using the repository agentic workflow.
```

### Kết quả mong đợi

```text
User issue
  ↓
bug_analyzer
  ↓
Root cause: division by zero
  ↓
implementer
  ↓
Guard zero denominator + tests
  ↓
reviewer
  ↓
Tests / typecheck PASS
  ↓
Final report
```

---

## 6. Golden case

Golden case nằm trong `evals/zero-revenue/`.

Một run được xem là PASS khi:

- Analyzer xác định đúng root cause là chia cho 0.
- Fix không trả `NaN` hoặc `Infinity` khi revenue bằng 0.
- Trường hợp revenue > 0 vẫn giữ nguyên công thức.
- Có test regression cho revenue = 0.
- Không thay đổi code không liên quan.
- Test và typecheck pass.

---

## 7. Vì sao đây là agentic workflow?

Không phải:

```text
Prompt → AI → Code
```

Mà là:

```text
Context
   ↓
Orchestrator
   ↓
Analyzer + Skill
   ↓
Structured analysis
   ↓
Implementer
   ↓
Code + Tests
   ↓
Reviewer
   ↓
Quality Gates
   ↓
Final Result
```

Workflow có:

- **context-aware behavior**;
- **reusable instructions**;
- **specialized capability**;
- **delegation**;
- **multi-step handoff**;
- **objective evaluation**;
- **review loop** khi output chưa đạt.

Đó là phần cần nhấn mạnh khi thuyết trình.
