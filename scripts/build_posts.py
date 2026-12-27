#!/usr/bin/env python3
"""Journal·Resources·Study map 페이지 만들기 (배포 때 자동 실행).

{journal,resources}/posts/YYYY-MM-DD-slug.md 파일들을 읽어
  <코너>/index.html          글 목록
  <코너>/<slug>/index.html   글 하나
를 만든다. Study map은 Resources 목록 맨 위에 들어가고, 옛 주소 /study-map/은 /resources/로 넘긴다.

글 파일 형식:
---
title: 제목
date: 2026-12-14
summary: 목록에 보일 한 줄 (없어도 됨)
map: loss, linreg   Study map에 링크를 걸 개념 또는 분야 id (없어도 됨, id는 study-map/map.json, sound.json, mixing.json)
---
영어 번역본: 같은 이름에 .en.md를 붙인 파일(title + 본문). 있으면 EN 화면에서 번역본과 '자동 번역' 표기가 나온다.
본문 (마크다운: # 소제목, **굵게**, *기울임*, [링크](주소), ![사진](주소), > 인용, - 목록, ---, | 표 | (칸 안 줄바꿈은 <br>, ○ △ ✕만 있는 칸은 색이 붙음))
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


# 표 안의 채점 표시: ○ 초록, △ 노랑, ✕ 빨강
MARKS = {"○": "mk-o", "△": "mk-t", "✕": "mk-x"}


def cell(c):
    if c in MARKS:
        return f'<td class="mk {MARKS[c]}">{c}</td>'
    return "<td>" + "<br>".join(inline(x) for x in c.split("<br>")) + "</td>"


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
            tb = "".join("<tr>" + "".join(cell(c) for c in r) + "</tr>" for r in rows[1:])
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
            "map": [x.strip() for x in meta.get("map", "").split(",") if x.strip()],
            "draft": meta.get("draft", "").lower() in ("true", "yes", "1"), "body": body}


def page(head, title, desc, main, sec="journal"):
    h = re.sub(r"<title>.*?</title>", f"<title>{html.escape(title)}</title>", head, count=1)
    if desc:
        h += f'\n<meta name="description" content="{html.escape(desc)}">'
    return (h + f'\n</head>\n<body class="page-{sec}">\n<script src="/assets/data.js"></script>\n'
            '<script src="/assets/site.js"></script>\n' + main + "\n<script>LETO.footer()</script>\n</body>\n</html>\n")


def dot(d):
    return d.replace("-", ".")


def data_en(p, k):
    v = (p.get("en") or {}).get(k)
    return f' data-en="{html.escape(v)}"' if v else ""


def post_list(sec, posts):
    if not posts:
        return ""
    items = "\n".join(
        f'<li><a href="/{sec}/{p["slug"]}/"><time class="wd" datetime="{p["date"]}">{dot(p["date"])}</time>'
        f'<span class="wt"{data_en(p, "title")}>{html.escape(p["title"])}</span>'
        + (f'<span class="ws"{data_en(p, "summary")}>{html.escape(p["summary"])}</span>' if p["summary"] else "")
        + "</a></li>" for p in posts)
    return f'<ul class="wl">\n{items}\n</ul>'


def build(head, sec, name):
    posts_dir = os.path.join(ROOT, sec, "posts")
    posts = []
    if os.path.isdir(posts_dir):
        for f in sorted(os.listdir(posts_dir)):
            if f.endswith(".md") and not f.endswith(".en.md"):
                p = read_post(os.path.join(posts_dir, f))
                en = os.path.join(posts_dir, f[:-3] + ".en.md")
                p["en"] = read_post(en) if os.path.exists(en) else None
                if not p["en"] and not p["draft"]:
                    print(f"{sec}: 영어 번역본 없음 ({f})")
                if not p["draft"]:
                    posts.append(p)
    posts.sort(key=lambda p: p["date"], reverse=True)

    for p in posts:
        main_html = (f'<article class="post"><div class="in"><a class="bk" href="/{sec}/">← {name}</a>\n'
                     f'<h1{data_en(p, "title")}>{html.escape(p["title"])}</h1>\n'
                     f'<p class="pd"><time datetime="{p["date"]}">{dot(p["date"])}</time></p>\n'
                     + (f'<p class="tn l-en" lang="en">Automatically translated from Korean</p>\n'
                        f'<div class="bd l-en" lang="en">\n{md(p["en"]["body"])}\n</div>\n' if p["en"] else "")
                     + f'<div class="bd{" l-ko" if p["en"] else ""}" lang="ko">\n{md(p["body"])}\n</div></div></article>')
        out = os.path.join(ROOT, sec, p["slug"], "index.html")
        os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, "w", encoding="utf-8").write(page(head, f'{p["title"]} — LETO {name}', p["summary"], main_html, sec))

    lst = post_list(sec, posts) or '<p class="wl-empty" data-en="First post coming soon.">첫 글을 준비하고 있어요.</p>'
    idx = f'<h1 class="vh">{name} — LETO</h1>\n<section class="pg"><h2>{name}</h2>\n{lst}\n</section>'
    os.makedirs(os.path.join(ROOT, sec), exist_ok=True)
    open(os.path.join(ROOT, sec, "index.html"), "w", encoding="utf-8").write(
        page(head, f"{name} — LETO", "", idx, sec))
    # 홈 미리 보기용: 최근 글 5개 (제목·날짜·주소)
    feed = [{"title": p["title"], "en": (p["en"] or {}).get("title", ""), "date": p["date"], "url": f"/{sec}/{p['slug']}/"} for p in posts[:5]]
    open(os.path.join(ROOT, sec, "feed.json"), "w", encoding="utf-8").write(json.dumps(feed, ensure_ascii=False))
    print(f"{sec}: {len(posts)} post(s)")
    return posts


STUDY_MAPS = [("ai", "AI", "map.json"), ("sound", "Sound", "sound.json"), ("mixing", "Mixing", "mixing.json")]


def study_map(head, posts):
    """study-map/의 지도 파일들 + 글의 map: 항목 → Resources 맨 위에 넣기"""
    maps, spots = [], {}
    for mid, _, f in STUDY_MAPS:
        m = json.load(open(os.path.join(ROOT, "study-map", f), encoding="utf-8"))
        own = {x["id"]: x for x in m["cats"] + m["nodes"]}
        if dup := own.keys() & spots.keys():
            sys.exit(f"study-map: 다른 지도와 id 중복 {dup} ({f})")
        spots.update(own)
        maps.append({"id": mid, **m})
    for p in sorted(posts, key=lambda p: p["date"], reverse=True):
        for i in p["map"]:
            if i in spots:
                spots[i].setdefault("links", []).append({"title": p["title"], "date": p["date"], "url": p["url"]})
            else:
                print(f"study-map: '{i}' 없음 ({p['slug']})")
    for m in maps:
        m["nodes"] = [{k: v for k, v in n.items() if k != "date"} for n in m["nodes"]]
        m["edges"] = [e[:2] for e in m["edges"]]
    tabs = "".join(f'<button type="button" data-m="{i}" aria-pressed="false">{n}</button>' for i, n, _ in STUDY_MAPS)
    blob = json.dumps(maps, ensure_ascii=False).replace("<", "\\u003c")
    main_html = f"""<section class="sm" id="sm-top">
<div class="hd"><h3>Study map</h3><div class="tabs" id="sm-tabs" role="group" aria-label="Study map">{tabs}</div></div>
<div class="cats" id="sm-cats"></div>
<div class="box" id="sm-box"><div class="stage"><canvas id="sm-cv" tabindex="0" role="img" aria-label="Study map 3D"></canvas>
<div class="nt" id="sm-nt" aria-live="polite" hidden></div>
<div class="zm shp" id="sm-shp" role="group" aria-label="모양"><button type="button" data-s="globe" aria-pressed="true" data-en="Globe">지구본</button><button type="button" data-s="net" aria-pressed="false" data-en="Network">네트워크</button></div>
<div class="zm"><button type="button" id="sm-out" aria-label="축소">−</button><button type="button" id="sm-in" aria-label="확대">+</button><button type="button" id="sm-reset" data-en="Reset">처음으로</button><button type="button" id="sm-full"></button></div></div></div>
<div class="all" id="sm-all"></div>
</section>
<script type="application/json" id="sm-data">{blob}</script>"""
    # 자료 글이 생기면 지도 아래에 목록으로 붙음
    items = post_list("resources", [p for p in posts if p["url"].startswith("/resources/")])
    main_html = ("<h1 class=\"vh\">Resources — LETO</h1>\n<section class=\"pg pgt\"><h2>Resources</h2></section>\n" + main_html
                 + (f"\n<section class=\"pg\">{items}</section>" if items else ""))
    h = page(head + '\n<link rel="stylesheet" href="/assets/study-map.css">', "Resources — LETO",
             "AI와 음향, 믹싱을 공부하며 배운 개념과 그 연결을 3차원으로 돌려보는 지도", main_html, "resources")
    # 안내 문구의 번역이 끝난 뒤에 그려야 해서 footer() 다음에 불러옴
    h = h.replace("<script>LETO.footer()</script>", '<script>LETO.footer()</script>\n<script src="/assets/study-map.js"></script>')
    open(os.path.join(ROOT, "resources", "index.html"), "w", encoding="utf-8").write(h)
    open(os.path.join(ROOT, "study-map", "index.html"), "w", encoding="utf-8").write(
        '<!DOCTYPE html>\n<html lang="ko"><head><meta charset="utf-8"><title>Study map — LETO</title>\n'
        '<link rel="canonical" href="https://letomakesmusic.com/resources/">\n'
        '<script>location.replace("/resources/"+location.hash)</script>\n'
        '<meta http-equiv="refresh" content="0;url=/resources/"></head>\n'
        '<body><a href="/resources/">Resources</a></body></html>\n')
    print("study-map: " + ", ".join(f"{m['id']} {len(m['nodes'])}" for m in maps))


def main():
    head = head_from_index()
    posts = []
    for sec, name in SECTIONS:
        posts += [dict(p, url=f"/{sec}/{p['slug']}/") for p in build(head, sec, name)]
    study_map(head, posts)


if __name__ == "__main__":
    main()
