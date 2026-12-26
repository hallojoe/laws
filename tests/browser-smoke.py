from playwright.sync_api import sync_playwright
import json, os
from urllib.parse import urlparse, parse_qs
from pathlib import Path
Path("site-screenshots").mkdir(exist_ok=True)
base=os.environ.get("TEST_SITE_URL","http://127.0.0.1:8765/site-dist/")
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True,executable_path=os.environ.get("BROWSER_EXECUTABLE"),args=["--no-sandbox"])
 page=browser.new_page(viewport={"width":1440,"height":960},device_scale_factor=1)
 errors=[]
 page.on("pageerror",lambda e: errors.append(str(e)))
 page.on("response",lambda r: errors.append(f"{r.status} {r.url}") if r.status>=400 else None)
 def shot(name):
  page.screenshot(path=f"site-screenshots/{name}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),name+" overflow"
 page.goto(base,wait_until="networkidle")
 page.get_by_role("heading",name="Everything has a pattern. Find the law behind it.").wait_for()
 shot("home")
 page.locator("form[data-search-home] input").fill("Brooks law")
 page.locator("form[data-search-home] button").click()
 page.locator("#result-count").wait_for()
 assert page.get_by_role("link",name="Brooks's Law",exact=True).count()>0
 shot("library")
 page.get_by_role("link",name="Brooks's Law",exact=True).first.click()
 page.locator("#team-size").wait_for()
 assert page.locator("#channel-stat").inner_text()=="45"
 page.locator("#team-size").evaluate("(el) => { el.value = 20; el.dispatchEvent(new Event('input', { bubbles: true })); }")
 assert page.locator("#channel-stat").inner_text()=="190"
 page.locator("button[data-save]").click()
 assert page.locator("button[data-save]").get_attribute("aria-pressed")=="true"
 shot("detail")
 page.get_by_role("link",name="Explore connections",exact=True).first.click()
 page.locator(".graph-node.center").wait_for()
 assert "Brooks" in page.locator(".graph-node.center").inner_text()
 assert page.locator(".graph-node").count()>=3
 shot("graph")
 page.locator("select#graph-depth").select_option("2")
 assert "depth=2" in page.url
 page.locator(".graph-node:not(.center)").first.click()
 assert "focus=" in page.url
 page.goto(base+"saved/",wait_until="networkidle")
 assert page.get_by_role("link",name="Brooks's Law",exact=True).count()>0
 page.goto(base+"laws/amdahls-law/",wait_until="networkidle")
 page.locator("#processors").wait_for()
 assert page.locator("#speedup").inner_text()=="4.71×"
 page.locator("#parallel-percent").evaluate("(el) => { el.value = 50; el.dispatchEvent(new Event('input', { bubbles: true })); }")
 assert page.locator("#ceiling").inner_text()=="2.00×"
 page.goto(base+"collections/",wait_until="networkidle")
 assert page.locator(".collection-card").count()>=6
 page.locator(".collection-card").first.click()
 page.locator(".law-card").first.wait_for()
 shot("collection")
 page.goto(base+"discover/",wait_until="networkidle")
 before=page.locator(".discover-card.random h2").inner_text()
 page.locator("[data-next-random]").click()
 assert page.locator(".discover-card.random h2").inner_text()!=before
 page.goto(base+"library/?domain=management",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="management"
 page.locator("#type").select_option("law")
 assert "type=law" in page.url
 page.locator("[data-clear-filters]").first.click()
 expected=len(page.request.get(base+"assets/data/index.json").json()["records"])
 assert f"{expected:,} concepts" in page.locator("#result-count").inner_text()
 page.locator("[data-theme-toggle]").click()
 assert page.locator("html").get_attribute("data-theme") in ["light","dark"]
 page.goto(base+"about/",wait_until="networkidle")
 assert page.get_by_role("heading",name="Sources & attribution").count()==1
 # V1.1: validate drafts without actually submitting issues to GitHub.
 page.locator(".desktop-nav").get_by_role("link",name="Contribute",exact=True).click()
 page.locator("#contribution-form").wait_for()
 assert page.locator("#contribute-type").input_value()=="new"
 assert page.locator("#contribute-type option").count()==9
 page.locator("#contribute-name").fill("Example test concept")
 page.locator("#contribute-proposal").fill("A test draft with & and ø and <script>literal text</script>.")
 page.locator("#contribute-source").fill("Example source, 2026")
 page.get_by_role("button",name="Prepare contribution").click()
 page.locator("#contribution-preview").wait_for()
 assert page.locator("#contribution-preview pre script").count()==0
 url=urlparse(page.locator("#contribution-github").get_attribute("href"))
 assert url.netloc=="github.com" and url.path=="/hallojoe/laws/issues/new"
 fields=parse_qs(url.query)
 assert fields["title"][0]=="[Contribution: New concept] Example test concept"
 assert "<script>literal text</script>" in fields["body"][0]
 assert "Example source, 2026" in fields["body"][0]
 assert page.locator("#contribution-github").get_attribute("target")=="_blank"
 shot("contribute-preview")
 page.locator("#contribute-proposal").fill("An edited draft")
 assert page.locator("#contribution-preview").is_hidden()
 page.goto(base+"laws/brooks-law/",wait_until="networkidle")
 page.get_by_role("link",name="Suggest a relationship",exact=True).click()
 assert page.locator("#contribute-type").input_value()=="relationship"
 assert "Brooks" in page.locator("#contribute-concept").input_value()
 page.locator("#contribute-target").fill("brooks-law")
 page.locator("#contribute-proposal").fill("Illustrative proposal, not a real submission.")
 page.get_by_role("button",name="Prepare contribution").click()
 assert not page.locator("#error-target").is_hidden()
 assert page.locator("#contribution-preview").is_hidden()
 page.locator("#contribute-target").fill("ringelmann-effect")
 page.locator("#contribute-relation").select_option("analogous_to")
 page.get_by_role("button",name="Prepare contribution").click()
 body=parse_qs(urlparse(page.locator("#contribution-github").get_attribute("href")).query)["body"][0]
 assert "law-035" in body and "ringelmann-effect" in body and "analogous_to" in body
 page.goto(base+"contribute/?law=brooks-law&type=source",wait_until="networkidle")
 assert page.locator("#contribute-type").input_value()=="source"
 assert page.locator("#contribute-source").get_attribute("required") is not None
 page.locator("#contribute-concept").fill("Unknown concept")
 page.locator("#contribute-proposal").fill("Source supports this specific claim.")
 page.locator("#contribute-source").fill("Example citation")
 page.get_by_role("button",name="Prepare contribution").click()
 assert not page.locator("#error-concept").is_hidden()
 page.locator("#contribute-concept").fill("brooks-law")
 page.locator("#contribute-proposal").fill("界"*2000)
 page.locator("#contribute-source").fill("ø"*500)
 page.get_by_role("button",name="Prepare contribution").click()
 assert "too long" in page.locator("#contribution-preview .notice").inner_text()
 assert "body" not in parse_qs(urlparse(page.locator("#contribution-github").get_attribute("href")).query)
 assert page.locator("#contribution-preview pre").inner_text().count("界")==2000
 page.goto(base+"contribute/",wait_until="networkidle")
 shot("contribute")
 page.close()
 mobile=browser.new_page(viewport={"width":390,"height":844},device_scale_factor=1,is_mobile=True,has_touch=True)
 mobile.on("pageerror",lambda e: errors.append(str(e)))
 for path,name in [("","mobile-home"),("library/","mobile-library"),("laws/brooks-law/","mobile-detail"),("connections/","mobile-graph"),("contribute/","mobile-contribute")]:
  mobile.goto(base+path,wait_until="networkidle")
  mobile.locator(".desktop-nav").wait_for(state="attached")
  assert not mobile.get_by_role("heading",name="Unable to open the collection.").count()
  mobile.screenshot(path=f"site-screenshots/{name}.png")
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),name+" overflow"
 mobile.locator("#contribute-name").fill("Mobile test")
 mobile.locator("#contribute-proposal").fill("A mobile contribution draft.")
 mobile.get_by_role("button",name="Prepare contribution").click()
 assert mobile.locator("#contribution-preview").is_visible()
 assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),"mobile contribution preview overflow"
 assert not errors,errors
 print(json.dumps({"status":"passed","checks":"home search, detail, sliders, bookmarks, graph, collection, discover, filters, theme, about, contribution drafts, contextual links, long draft fallback, mobile overflow","errors":errors}))
 browser.close()
