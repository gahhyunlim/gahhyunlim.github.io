#!/usr/bin/env python3
"""Journal·Resources 페이지 만들기 (배포 때 자동 실행).

{journal,resources}/posts/YYYY-MM-DD-slug.md 파일들을 읽어
  <코너>/index.html          글 목록
  <코너>/<slug>/index.html   글 하나
를 만든다.

글 파일 형식:
---
title: 제목
date: 2026-12-14
summary: 목록에 보일 한 줄 (없어도 됨)
---
본문 (마크다운: # 소제목, **굵게**, *기울임*, [링크](주소), ![사진](주소), > 인용, - 목록, ---, | 표 |)
"""
import html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SECTIONS = [("journal", "Journal"), ("resources", "Resources")]


def head_from_index():
    src = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    i = src.index('<link rel="stylesheet" href="/assets/site.css">')
    return src[:i] + '<link rel="stylesheet" href="/assets/site.css">'


def inline(s):
    s = html.escape(s, quote=True)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"!\[([^\]]*)\]\(([^)\s]+)\)", r'<img src="\2" alt="\1" loading="lazy">', s)
    s = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: f'<a href="{m.group(2)}"'
               + (' target="_blank" rel="noopener"' if m.group(2).startswith("http") else "")
               + f">{m.group(1)}</a>", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", s)
    return s


def md(text):
    out = []
    for block in re.split(r"\n\s*\n", text.strip()):
        lines = block.split("\n")
        first = lines[0]
        if re.fullmatch(r"\s*(-{3,}|\*{3,})\s*", block):
            out.append("<hr>")
        elif m := re.match(r"(#{1,3})\s+(.*)", first):
            lv = 2 if len(m.group(1)) <= 2 else 3
            out.append(f"<h{lv}>{inline(m.group(2))}</h{lv}>")
            if len(lines) > 1:
                out.append(md("\n".join(lines[1:])))
        elif len(lines) >= 2 and all(l.strip().startswith("|") for l in lines):
            rows = [[c.strip() for c in l.strip().strip("|").split("|")] for l in lines]
            rows = [r for r in rows if not all(re.fullmatch(r":?-{3,}:?", c) for c in r)]
            th = "".join(f"<th>{inline(c)}</th>" for c in rows[0])
            tb = "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows[1:])
            out.append(f'<div class="tw"><table><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>')
        elif all(l.startswith(">") for l in lines):
            out.append("<blockquote><p>" + "<br>".join(inline(l[1:].strip()) for l in lines) + "</p></blockquote>")
        elif all(re.match(r"\s*[-*]\s+", l) for l in lines):
            out.append("<ul>" + "".join(f"<li>{inline(re.sub(r'^\s*[-*]\s+', '', l))}</li>" for l in lines) + "</ul>")
        elif all(re.match(r"\s*\d+[.)]\s+", l) for l in lines):
            out.append("<ol>" + "".join(f"<li>{inline(re.sub(r'^\s*\d+[.)]\s+', '', l))}</li>" for l in lines) + "</ol>")
        elif len(lines) == 1 and re.fullmatch(r"!\[[^\]]*\]\([^)\s]+\)", first.strip()):
            out.append(inline(first.strip()))
        else:
            out.append("<p>" + "<br>".join(inline(l) for l in lines) + "</p>")
    return "\n".join(out)


def read_post(path):
    raw = open(path, encoding="utf-8").read().replace("\r\n", "\n")
    meta, body = {}, raw
    m = re.match(r"---\n(.*?)\n---\n?(.*)", raw, re.S)
    if m:
        for l in m.group(1).split("\n"):
            if ":" in l:
                k, v = l.split(":", 1)
                meta[k.strip().lower()] = v.strip().strip('"')
        body = m.group(2)
    name = os.path.splitext(os.path.basename(path))[0]
    fm = re.match(r"(\d{4}-\d{2}-\d{2})-(.+)", name)
    date = meta.get("date") or (fm.group(1) if fm else "")
    slug = meta.get("slug") or (fm.group(2) if fm else name)
    title = meta.get("title") or slug
    return {"title": title, "date": date, "slug": slug, "summary": meta.get("summary", ""),
            "draft": meta.get("draft", "").lower() in ("true", "yes", "1"), "body": body}


def page(head, title, desc, main, sec="journal"):
    h = re.sub(r"<title>.*?</title>", f"<title>{html.escape(title)}</title>", head, count=1)
    if desc:
        h += f'\n<meta name="description" content="{html.escape(desc)}">'
    return (h + f'\n</head>\n<body class="page-{sec}">\n<script src="/assets/data.js"></script>\n'
            '<script src="/assets/site.js"></script>\n' + main + "\n<script>LETO.footer()</script>\n</body>\n</html>\n")


def dot(d):
    return d.replace("-", ".")


def build(head, sec, name):
    posts_dir = os.path.join(ROOT, sec, "posts")
    posts = []
    if os.path.isdir(posts_dir):
        for f in sorted(os.listdir(posts_dir)):
            if f.endswith(".md"):
                p = read_post(os.path.join(posts_dir, f))
                if not p["draft"]:
                    posts.append(p)
    posts.sort(key=lambda p: p["date"], reverse=True)

    for p in posts:
        main_html = (f'<article class="post"><div class="in"><a class="bk" href="/{sec}/">← {name}</a>\n'
                     f'<h1>{html.escape(p["title"])}</h1>\n'
                     f'<p class="pd"><time datetime="{p["date"]}">{dot(p["date"])}</time></p>\n'
                     f'<div class="bd">\n{md(p["body"])}\n</div></div></article>')
        out = os.path.join(ROOT, sec, p["slug"], "index.html")
        os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, "w", encoding="utf-8").write(page(head, f'{p["title"]} — LETO {name}', p["summary"], main_html, sec))

    if posts:
        items = "\n".join(
            f'<li><a href="/{sec}/{p["slug"]}/"><time class="wd" datetime="{p["date"]}">{dot(p["date"])}</time>'
            f'<span class="wt">{html.escape(p["title"])}</span>'
            + (f'<span class="ws">{html.escape(p["summary"])}</span>' if p["summary"] else "")
            + "</a></li>" for p in posts)
        lst = f'<ul class="wl">\n{items}\n</ul>'
    else:
        lst = '<p class="wl-empty" data-en="First post coming soon.">첫 글을 준비하고 있어요.</p>'
    idx = f'<h1 class="vh">{name} — LETO</h1>\n<section class="pg"><h2>{name}</h2>\n{lst}\n</section>'
    os.makedirs(os.path.join(ROOT, sec), exist_ok=True)
    open(os.path.join(ROOT, sec, "index.html"), "w", encoding="utf-8").write(
        page(head, f"{name} — LETO", "", idx, sec))
    # 홈 미리 보기용: 최근 글 5개 (제목·날짜·주소)
    feed = [{"title": p["title"], "date": p["date"], "url": f"/{sec}/{p['slug']}/"} for p in posts[:5]]
    open(os.path.join(ROOT, sec, "feed.json"), "w", encoding="utf-8").write(json.dumps(feed, ensure_ascii=False))
    print(f"{sec}: {len(posts)} post(s)")


def main():
    head = head_from_index()
    for sec, name in SECTIONS:
        build(head, sec, name)


if __name__ == "__main__":
    main()
