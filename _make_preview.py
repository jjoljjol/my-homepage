import json

mock = [
    {
        "number": 3,
        "created_at": "2026-12-07T02:20:00Z",
        "comments": 2,
        "title": "Why I narrow the candidate space before touching a pipette",
        "html_url": "https://github.com/jjoljjol/my-homepage/issues/3",
        "body": """Screening a library of **2,000 peptides** at the bench is a year of work. Asking the model first is a week of work, and it throws away 1,900 of them for reasons nobody could read from a gel.

## The rule I work by

In silico first, in vitro second — but only when the model can be wrong in a way I can detect.

- Score binding, solubility and expression separately
- Keep a **wild-type control** in every batch
- Treat a single model as a hypothesis, never as a result

```python
candidates = rank(library)          # 2,000 -> 40
shortlist = candidates[:40]         # what the lab actually sees
```

Anything the model cannot justify gets dropped before it costs a week. The rest is the lab's problem.
""",
    },
    {
        "number": 2,
        "created_at": "2025-12-05T10:00:00Z",
        "comments": 0,
        "title": "Two short videos a morning: how the AIorSI routine holds up",
        "html_url": "https://github.com/jjoljjol/my-homepage/issues/2",
        "body": """The channel publishes two shorts most mornings now: one on AI itself, and one on AI meeting biology.

> A short video is not a small lecture. It is one claim, one example, and a reason to keep watching past the first fifteen seconds.

Writing starts the evening before, recording at dawn, upload before coffee. Two videos is roughly the limit before quality drops — I have the mistakes to prove it.

More on the channel: [AIorSI on YouTube](https://www.youtube.com/@AIorSI).
""",
    },
    {
        "number": 1,
        "created_at": "2025-12-01T23:40:00Z",
        "comments": 1,
        "title": "Pre-release notes and an injection test",
        "html_url": "https://github.com/jjoljjol/my-homepage/issues/1",
        "body": """A post with hostile input so the renderer can be checked.

<script>window.__xss_script = 1;</script>
<img src="x" onerror="window.__xss_img = 1">

A [link that should not work](javascript:window.__xss_link=1) and an `inline code <b>sample</b>`.

![a photo that should stay a link](https://example.com/photo.jpg)

1. First ordered item
2. Second ordered item

---

~~struck through~~ and _italic_ text.
""",
    },
]

html = open("index.html", encoding="utf-8").read()
data = json.dumps(mock, ensure_ascii=False).replace("</", "<\\/")
inject = (
    "<script>window.BOARD_MOCK = " + data + ";</script>\n"
    '    <script src="script.js"></script>'
)
assert '<script src="script.js"></script>' in html
html = html.replace('<script src="script.js"></script>', inject)
html = html.replace("<title>AIorSI", "<title>[preview] AIorSI", 1)
open("preview-board.html", "w", encoding="utf-8").write(html)
print("preview written", len(html))
