#!/usr/bin/env python3
"""Download partner calendars (iCal feeds) and save them as data/partner-events.json.

Runs on a schedule in GitHub Actions (.github/workflows/calendars.yml), so the
website always shows the partners' latest events. Standard library only.

Usage:  python3 scripts/fetch_calendars.py            (downloads the feeds)
        python3 scripts/fetch_calendars.py file.ics    (reads a local file, for testing)
"""
import html, json, re, sys, urllib.error, urllib.parse, urllib.request
from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo

# type "ical": a standard calendar feed.  type "tec": a WordPress site using The Events Calendar
# (its public REST API returns every upcoming event, not just the first ten).
FEEDS = [
    {"source": "wfs", "name": "Workforce Solutions", "type": "ical", "url": "https://www.wfsolutions.org/ical",
     "calendar": "https://www.wfsolutions.org/my-wfs/calendar-of-events.html"},
    {"source": "explore", "name": "Explore McAllen", "type": "tec", "url": "https://www.exploremcallen.com",
     "calendar": "https://www.exploremcallen.com/events-calendar/"},
    {"source": "experience", "name": "Experience McAllen", "type": "tec", "url": "https://experiencemcallen.com",
     "calendar": "https://experiencemcallen.com/events/"},
    {"source": "mcchamber", "name": "McAllen Chamber of Commerce", "type": "tec", "url": "https://mcallenchamber.com",
     "fallback_ical": "https://mcallenchamber.com/?post_type=tribe_events&ical=1&eventDisplay=list",
     "calendar": "https://mcallenchamber.com/news-events/calendar/"},
    # Hey Wago could not be checked from outside GitHub; "auto" tries the usual WordPress calendar feeds
    # and is skipped quietly if none of them answer.
    {"source": "heywago", "name": "Hey Wago", "type": "auto", "url": "https://heywago.com",
     "calendar": "https://heywago.com/"},
]
OUT = "data/partner-events.json"
TZ = ZoneInfo("America/Chicago")
PAST_DAYS, FUTURE_DAYS = 31, 400


def unfold(text):
    return re.sub(r"\r?\n[ \t]", "", text).replace("\r\n", "\n")


def unescape(v):
    return (v.replace("\\n", "\n").replace("\\N", "\n").replace("\\,", ",")
             .replace("\\;", ";").replace("\\\\", "\\")).strip()


def parse_dt(value, params):
    """Return (datetime-or-date, all_day)."""
    v = value.strip()
    if params.get("VALUE") == "DATE" or re.fullmatch(r"\d{8}", v):
        return date(int(v[:4]), int(v[4:6]), int(v[6:8])), True
    m = re.fullmatch(r"(\d{8})T(\d{6})(Z?)", v)
    if not m:
        raise ValueError(v)
    d, t, z = m.groups()
    dt = datetime(int(d[:4]), int(d[4:6]), int(d[6:8]), int(t[:2]), int(t[2:4]), int(t[4:6]))
    if z:
        dt = dt.replace(tzinfo=timezone.utc)
    else:
        try:
            dt = dt.replace(tzinfo=ZoneInfo(params["TZID"])) if "TZID" in params else dt.replace(tzinfo=TZ)
        except Exception:
            dt = dt.replace(tzinfo=TZ)
    return dt.astimezone(TZ), False


def parse_events(text):
    events, cur = [], None
    for line in unfold(text).split("\n"):
        if line == "BEGIN:VEVENT":
            cur = {}
        elif line == "END:VEVENT":
            if cur is not None:
                events.append(cur)
            cur = None
        elif cur is not None and ":" in line:
            head, value = line.split(":", 1)
            name, *ps = head.split(";")
            params = dict(p.split("=", 1) for p in ps if "=" in p)
            cur.setdefault(name.upper(), []).append((value, params))
    return events


DAYS = {"MO": 0, "TU": 1, "WE": 2, "TH": 3, "FR": 4, "SA": 5, "SU": 6}


def occurrences(start, rule, limit_end):
    """Expand simple DAILY / WEEKLY / MONTHLY rules."""
    r = dict(p.split("=", 1) for p in rule.split(";") if "=" in p)
    freq, step = r.get("FREQ"), int(r.get("INTERVAL", "1"))
    count = int(r["COUNT"]) if "COUNT" in r else None
    until = None
    if "UNTIL" in r:
        u, _ = parse_dt(r["UNTIL"], {})
        until = u if isinstance(u, date) and not isinstance(u, datetime) else u
    out, n, i = [], 0, 0
    byday = [DAYS[d[-2:]] for d in r.get("BYDAY", "").split(",") if d[-2:] in DAYS]
    while i < 1000:
        if freq == "DAILY":
            cands = [start + timedelta(days=i * step)]
        elif freq == "WEEKLY":
            base = start + timedelta(weeks=i * step)
            if byday:
                monday = base - timedelta(days=base.weekday())
                cands = sorted(monday + timedelta(days=d) for d in byday)
                cands = [c for c in cands if c >= start]
            else:
                cands = [base]
        elif freq == "MONTHLY":
            y, m = divmod(start.month - 1 + i * step, 12)
            try:
                cands = [start.replace(year=start.year + y, month=m + 1)]
            except ValueError:
                cands = []
        else:
            return [start]
        for c in cands:
            cd = c.date() if isinstance(c, datetime) else c
            ud = until.date() if isinstance(until, datetime) else until
            if (count is not None and n >= count) or (ud and cd > ud):
                return out
            if cd > limit_end:
                return out
            out.append(c); n += 1
        i += 1
    return out


def to_json_events(raw, feed):
    today = datetime.now(TZ).date()
    lo, hi = today - timedelta(days=PAST_DAYS), today + timedelta(days=FUTURE_DAYS)
    out = []
    for ev in raw:
        if "DTSTART" not in ev:
            continue
        get = lambda k: unescape(ev[k][0][0]) if k in ev else ""
        if get("STATUS").upper() == "CANCELLED":
            continue
        start, all_day = parse_dt(*ev["DTSTART"][0])
        end = parse_dt(*ev["DTEND"][0])[0] if "DTEND" in ev else None
        dur = (end - start) if end else None
        exdates = set()
        for v, p in ev.get("EXDATE", []):
            for part in v.split(","):
                try:
                    x, _ = parse_dt(part, p)
                    exdates.add(x.date() if isinstance(x, datetime) else x)
                except ValueError:
                    pass
        starts = occurrences(start, ev["RRULE"][0][0], hi) if "RRULE" in ev else [start]
        for s in starts:
            sd = s.date() if isinstance(s, datetime) else s
            if sd in exdates or not (lo <= sd <= hi):
                continue
            e = s + dur if dur else None
            url = get("URL")
            out.append({
                "title": get("SUMMARY") or "(Untitled event)",
                "start": s.isoformat(),
                "end": e.isoformat() if e else "",
                "allDay": all_day,
                "location": get("LOCATION"),
                "url": url if url.startswith("http") else feed["calendar"],
                "source": feed["source"],
            })
    return out


import http.cookiejar
_opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))


def http_get(url):
    """GET with cookies, following any redirect (some sites answer 307 first)."""
    for _ in range(6):
        req = urllib.request.Request(url, headers={
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36 HCFLC-calendar",
            "Accept": "application/json, text/calendar, text/html;q=0.8, */*;q=0.5"})
        try:
            return _opener.open(req, timeout=60).read().decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            loc = e.headers.get("Location")
            if e.code in (301, 302, 303, 307, 308) and loc:
                url = urllib.parse.urljoin(url, loc.replace("webcal://", "https://"))
                continue
            raise
    raise RuntimeError("too many redirects")


def fetch_tec(feed):
    """Read every upcoming event from The Events Calendar REST API, page by page."""
    today = datetime.now(TZ).date()
    out, page = [], 1
    while page <= 20:
        q = urllib.parse.urlencode({"per_page": 50, "page": page, "start_date": today.isoformat(),
                                    "end_date": (today + timedelta(days=FUTURE_DAYS)).isoformat()})
        data = json.loads(http_get(f"{feed['url'].rstrip('/')}/wp-json/tribe/events/v1/events?{q}"))
        for ev in data.get("events", []):
            tz = ZoneInfo(ev.get("timezone") or "America/Chicago") if ev.get("timezone", "").count("/") else TZ
            all_day = bool(ev.get("all_day"))
            s = datetime.strptime(ev["start_date"], "%Y-%m-%d %H:%M:%S").replace(tzinfo=tz).astimezone(TZ)
            e = datetime.strptime(ev["end_date"], "%Y-%m-%d %H:%M:%S").replace(tzinfo=tz).astimezone(TZ) if ev.get("end_date") else None
            venue = ev.get("venue") or {}
            where = ", ".join(x for x in [venue.get("venue", ""), venue.get("city", "")] if x) if isinstance(venue, dict) else ""
            out.append({
                "title": html.unescape(re.sub(r"<[^>]+>", "", ev.get("title", ""))).strip() or "(Untitled event)",
                "start": s.date().isoformat() if all_day else s.isoformat(),
                "end": "" if all_day or not e else e.isoformat(),
                "allDay": all_day,
                "location": html.unescape(where),
                "url": ev.get("url") or feed["calendar"],
                "source": feed["source"],
            })
        if page >= int(data.get("total_pages") or 1):
            break
        page += 1
    return out


def main():
    events, status = [], []
    for feed in FEEDS:
        try:
            if len(sys.argv) > 1:
                if feed["type"] != "ical":
                    continue
                got = to_json_events(parse_events(open(sys.argv[1], encoding="utf-8", errors="replace").read()), feed)
            elif feed["type"] == "tec":
                try:
                    got = fetch_tec(feed)
                except Exception as e:
                    if not feed.get("fallback_ical"):
                        raise
                    print(f".. {feed['name']}: REST failed ({e}); using iCal feed", file=sys.stderr)
                    got = to_json_events(parse_events(http_get(feed["fallback_ical"])), feed)
            elif feed["type"] == "auto":
                got = None
                try:
                    got = fetch_tec(feed)
                except Exception:
                    for path in ("/events/?ical=1", "/?post_type=tribe_events&ical=1&eventDisplay=list", "/?ical=1"):
                        try:
                            text = http_get(feed["url"].rstrip("/") + path)
                            if "BEGIN:VCALENDAR" in text:
                                got = to_json_events(parse_events(text), feed)
                                break
                        except Exception:
                            pass
                if got is None:
                    raise RuntimeError("no calendar feed found")
            else:
                got = to_json_events(parse_events(http_get(feed["url"])), feed)
            events += got
            status.append({"source": feed["source"], "name": feed["name"], "ok": True, "count": len(got)})
        except Exception as e:  # keep the previous file if a feed fails
            print(f"!! {feed['name']}: {e}", file=sys.stderr)
            try:
                old = json.load(open(OUT))
                events += [x for x in old.get("events", []) if x.get("source") == feed["source"]]
            except Exception:
                pass
            status.append({"source": feed["source"], "name": feed["name"], "ok": False})
    events.sort(key=lambda x: x["start"])
    data = {"updated": datetime.now(TZ).isoformat(timespec="minutes"), "feeds": status, "events": events}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    print(f"saved {len(events)} events to {OUT}")


if __name__ == "__main__":
    main()
