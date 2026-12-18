#!/usr/bin/env python3
"""Refresh assets/portfolio-v2/writing.json from Shivam's public dev.to feed.

dev.to posts come first, newest first. Medium posts listed in
assets/portfolio-v2/medium.json are added after them, unless the same post is
already on dev.to (matched by title or URL slug), in which case dev.to wins.
No API key or login is needed: it reads the public articles endpoint.
"""
import json
import os
import re
import sys
import time
import urllib.request

USER = "panditshivam"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "portfolio-v2", "writing.json")
MEDIUM = os.path.join(ROOT, "assets", "portfolio-v2", "medium.json")
REPO_PREFIXES = (
    re.compile(r"^https://raw\.githubusercontent\.com/panditshivam/panditshivam\.github\.io/[^/]+/(.+)$"),
    re.compile(r"^https://panditshivam\.github\.io/(.+)$"),
)


def fetch_devto():
    items, page = [], 1
    while True:
        url = f"https://dev.to/api/articles?username={USER}&per_page=1000&page={page}"
        req = urllib.request.Request(url, headers={"User-Agent": "portfolio-writing-feed", "Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=30) as r:
            batch = json.load(r)
        if not batch:
            return items
        items.extend(batch)
        if len(batch) < 1000:
            return items
        page += 1


def norm(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


def slug_key(url):
    last = url.rstrip("/").split("/")[-1].split("?")[0]
    return norm(last)[:28]


def local_image(cover):
    """Use the repo's own copy of a cover when it exists, else the remote URL."""
    if not cover:
        return ""
    for rx in REPO_PREFIXES:
        m = rx.match(cover)
        if m and os.path.isfile(os.path.join(ROOT, m.group(1))):
            return m.group(1)
    return cover if cover.startswith("https://") else ""


IMG_MD = re.compile(r"!\[[^\]]*\]\(\s*<?(https://[^\s)>]+)")
IMG_HTML = re.compile(r"<img[^>]+src=[\"'](https://[^\"']+)")


def first_body_image(article):
    """First image inside the post body; fetches the full article when needed."""
    body = article.get("body_markdown")
    if body is None and article.get("id"):
        url = f"https://dev.to/api/articles/{article['id']}"
        req = urllib.request.Request(url, headers={"User-Agent": "portfolio-writing-feed", "Accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                body = json.load(r).get("body_markdown") or ""
        except OSError:
            body = ""
        time.sleep(0.3)  # stay polite to the public API
    hits = [m for rx in (IMG_MD, IMG_HTML) for m in rx.finditer(body or "")]
    return min(hits, key=lambda m: m.start()).group(1) if hits else ""


def card_image(article):
    """Cover image, else the social image, else the first image in the post."""
    return (local_image(article.get("cover_image")) or local_image(article.get("social_image"))
            or local_image(first_body_image(article)))


def build(articles, medium):
    twins = {}
    for m in medium:
        twins[norm(m["t"])] = m
        twins[slug_key(m["u"])] = m
    used, posts = set(), []
    for a in sorted(articles, key=lambda a: a.get("published_at") or "", reverse=True):
        tags = a.get("tag_list") or []
        if isinstance(tags, str):
            tags = [t.strip() for t in tags.split(",") if t.strip()]
        twin = twins.get(norm(a["title"])) or twins.get(slug_key(a["url"]))
        img = card_image(a)
        if twin:
            used.add(twin["u"])
            if not img and twin.get("i"):
                img = twin["i"]
        posts.append({"s": "dev", "u": a["url"], "t": a["title"], "tags": tags[:3],
                      "d": (a.get("published_at") or "")[:10], "i": img})
    for m in medium:
        if m["u"] not in used:
            posts.append({"s": "medium", "u": m["u"], "t": m["t"], "k": m["k"], "d": m.get("d", ""), "i": m.get("i", "")})
    return posts


def main():
    with open(MEDIUM) as f:
        medium = json.load(f)
    if len(sys.argv) > 1:  # local test: python3 scripts/update_writing.py articles.json
        with open(sys.argv[1]) as f:
            articles = json.load(f)
    else:
        articles = fetch_devto()
    if not articles:
        sys.exit("dev.to returned no articles; keeping the old list")
    posts = build(articles, medium)
    text = json.dumps(posts, ensure_ascii=False, indent=1) + "\n"
    old = open(OUT).read() if os.path.exists(OUT) else ""
    if text != old:
        with open(OUT, "w") as f:
            f.write(text)
    print(f"{len(posts)} posts ({sum(p['s'] == 'dev' for p in posts)} from dev.to)")


if __name__ == "__main__":
    main()
