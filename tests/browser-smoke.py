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
 # Distinguish current evidence from inherited classification and editorial review.
 page.goto(base+"library/?domain=linguistics&evidence=status:established",wait_until="networkidle")
 assert page.locator("#evidence").input_value()=="status:established"
 page.locator(".law-card").first.wait_for()
 assert all(x=="Evidence: Established" for x in page.locator(".law-card .evidence-status").all_inner_texts())
 assert all(x.startswith("Editorial: ") for x in page.locator(".law-card .editorial-status").all_inner_texts())
 page.goto(base+"laws/grimms-law/",wait_until="networkidle")
 summary=page.locator(".detail-header .chip-row").inner_text()
 assert "Evidence: Established" in summary and "Editorial:" in summary
 assert "Imported: Empirical" not in summary
 assert "Imported classification: Empirical" in page.locator(".meta-list").inner_text()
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
 # The first-pass visual regression suites retain their original scope while
 # new concepts may be added without rewriting their exact historical counts.
 original=json.loads(Path("imports/law-tome-original.json").read_text())
 seed=json.loads(Path("imports/editorial-seed.json").read_text())
 baseline_ids={"law-"+l["no"] for l in original["laws"]}|{"law-ext-"+l["slug"] for l in seed["additions"]}
 all_records=page.request.get(base+"assets/data/index.json").json()["records"]
 baseline_records=[r for r in all_records if r["id"] in baseline_ids]
 # Technology collection: every visual renders, and interactive controls update their outputs.
 technology=[r for r in baseline_records if "technology" in r["domains"] and r.get("visualizationId")]
 assert len(technology)>=24
 page.goto(base+"library/?domain=technology",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="technology"
 page.locator("#result-count").wait_for()
 Path("site-screenshots/technology").mkdir(exist_ok=True)
 for record in technology:
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  assert page.get_by_role("heading",name="What it means",exact=True).count()==1
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
   # Restore the default for the screenshot.
   first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   canvas=panel.locator(".tech-chart canvas")
   if canvas.is_visible():
    page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
    assert canvas.get_attribute("aria-label"),slug+" missing visual description"
   else:
    assert panel.locator(".tech-bar").count()>=1,slug+" missing bars"
  else:
   assert panel.locator(".tech-diagram-card").count()>=2
  panel.screenshot(path=f"site-screenshots/technology/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Software collection: every expanded entry and teaching model renders.
 assert page.evaluate("getComputedStyle(document.documentElement).fontSize")=="16px"
 software=[r for r in baseline_records if "software" in r["domains"]]
 assert len(software)==73
 Path("site-screenshots/software").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=software",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="software"
 page.screenshot(path="site-screenshots/software/library.png")
 for record in software:
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1
   else:
    assert panel.locator(".tech-diagram-card").count()==3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"brooks-law","amdahls-law","acid","conways-law","fitts-law","the-cap-theorem","the-euclidean-algorithm","the-universal-scalability-law","the-ski-rental-problem","the-flp-impossibility","technical-debt","the-traveling-salesman-problem"}:
   panel.screenshot(path=f"site-screenshots/software/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Management collection: check every newly expanded entry and its model.
 management=[r for r in baseline_records if "management" in r["domains"]]
 assert len(management)==41
 Path("site-screenshots/management").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=management",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="management"
 page.screenshot(path="site-screenshots/management/library.png")
 for record in management:
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1
   else:
    assert panel.locator(".tech-diagram-card").count()==3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"abilene-paradox","goodharts-law","campbells-law","carlsons-law","parkinsons-law","senge-law-3-short-term-improvement","senge-law-6-speed-and-delay","the-peter-principle","the-bullwhip-effect","the-experience-curve","theory-of-constraints"}:
   panel.screenshot(path=f"site-screenshots/management/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Engineering: the existing six entries were checked in Software/Management;
 # verify the Engineering filter and the new network supplement separately.
 engineering=[r for r in baseline_records if "engineering" in r["domains"]]
 assert len(engineering)==7
 Path("site-screenshots/engineering").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=engineering",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="engineering"
 page.screenshot(path="site-screenshots/engineering/library.png")
 page.goto(base+"laws/braess-paradox/",wait_until="networkidle")
 for heading in ["What it means","Examples","Limitations"]:
  assert page.get_by_role("heading",name=heading,exact=True).count()==1
 panel=page.locator('[data-technology-visual="engineering-braess-paradox"]')
 panel.wait_for()
 assert panel.locator("[data-network-canvas]").count()==2
 assert panel.locator("[data-network-cost=before]").inner_text()=="65 min / traveler"
 assert panel.locator("[data-network-cost=after]").inner_text()=="80 min / traveler"
 assert "4,000/h" in panel.locator("[data-network-routes=after]").inner_text()
 for key in ["before","after"]:
  canvas=panel.locator(f"[data-network-canvas={key}]")
  assert "vehicles per hour" in canvas.get_attribute("aria-label")
  assert canvas.evaluate("""c=>{const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;return a.some((v,i)=>i%4===3&&v>0)}""")
 assert panel.locator(".tech-chart canvas").get_attribute("aria-label")
 panel.locator("[data-tech-control=demand]").evaluate("(el) => { el.value = 2000; el.dispatchEvent(new Event('input',{bubbles:true})); }")
 assert panel.locator("[data-network-cost=before]").inner_text()=="55 min / traveler"
 assert panel.locator("[data-network-cost=after]").inner_text()=="40 min / traveler"
 panel.locator("[data-tech-control=demand]").evaluate("(el) => { el.value = 4000; el.dispatchEvent(new Event('input',{bubbles:true})); }")
 panel.locator("[data-tech-control=shortcut]").evaluate("(el) => { el.value = 45; el.dispatchEvent(new Event('input',{bubbles:true})); }")
 assert panel.locator("[data-network-cost=after]").inner_text()=="65 min / traveler"
 panel.locator("[data-tech-control=shortcut]").evaluate("(el) => { el.value = 0; el.dispatchEvent(new Event('input',{bubbles:true})); }")
 assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),"Braess desktop overflow"
 panel.screenshot(path="site-screenshots/engineering/braess-paradox.png")
 page.locator("[data-theme-toggle]").click()
 panel.screenshot(path="site-screenshots/engineering/braess-alternate-theme.png")
 # Planning collection: nine overlaps were tested above; check the 19 new entries.
 planning=[r for r in baseline_records if "planning" in r["domains"]]
 assert len(planning)==28
 Path("site-screenshots/planning").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=planning",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="planning"
 page.screenshot(path="site-screenshots/planning/library.png")
 for record in planning:
  if not record.get("visualizationId","").startswith("planning-"): continue
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1
   else:
    assert panel.locator(".tech-diagram-card").count()>=3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"cheops-law","littles-law","murphys-law","the-ooda-loop","the-security-dilemma","the-game-of-chicken","the-democratic-peace-theory"}:
   panel.screenshot(path=f"site-screenshots/planning/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Statistics collection: check all 49 new entries.
 statistics=[r for r in baseline_records if "statistics" in r["domains"]]
 assert len(statistics)==49
 Path("site-screenshots/statistics").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=statistics",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="statistics"
 page.screenshot(path="site-screenshots/statistics/library.png")
 for record in statistics:
  if not record.get("visualizationId","").startswith("statistics-"): continue
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1
   else:
    assert panel.locator(".tech-diagram-card").count()>=3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"anscombes-quartet","bayes-theorem","central-limit-theorem","simpsons-paradox","the-bertrand-paradox","the-birthday-problem","the-bonferroni-correction","the-poisson-distribution","the-weibull-distribution","twymans-law"}:
   panel.screenshot(path=f"site-screenshots/statistics/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Economics collection: check the 110 new entries; six overlaps were checked earlier.
 economics=[r for r in baseline_records if "economics" in r["domains"]]
 assert len(economics)==116
 Path("site-screenshots/economics").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=economics",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="economics"
 page.screenshot(path="site-screenshots/economics/library.png")
 page.goto(base+"library/?domain=economics&evidence=status:mixed",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="economics"
 assert page.locator("#evidence").input_value()=="status:mixed"
 assert all(x=="Evidence: Mixed" for x in page.locator(".law-card .evidence-status").all_inner_texts())
 for slug in ["the-capital-asset-pricing-model","the-gini-coefficient","hutbers-law"]:
  record=next(r for r in economics if r["slug"]==slug)
  page.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  page.locator(".evidence-note").wait_for()
  assert page.locator(".evidence-note").inner_text()==record["evidence"]["notes"]
  assert ("Evidence: "+record["evidence"]["status"].capitalize()) in page.locator(".detail-header .chip-row").inner_text()
  assert "Editorial:" in page.locator(".detail-header .chip-row").inner_text()
  assert "Imported classification:" in page.locator(".meta-list").inner_text()
  assert page.locator(".source-list li").first.locator(".chip-row").inner_text().lower().find("draft")>=0 or "reviewed" in page.locator(".source-list li").first.locator(".chip-row").inner_text().lower() or "verified" in page.locator(".source-list li").first.locator(".chip-row").inner_text().lower()
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" evidence note overflow"
 for record in economics:
  if not record.get("visualizationId","").startswith("economics-"): continue
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1
   else:
    assert panel.locator(".tech-diagram-card").count()>=3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"comparative-advantage","baumols-cost-disease","condorcets-jury-theorem","the-gini-coefficient","the-herfindahl-hirschman-index","the-laffer-curve","the-nash-equilibrium","the-solow-swan-model","the-phillips-curve","the-taylor-rule","the-winners-curse","the-impossible-trinity","wrights-law"}:
   panel.screenshot(path=f"site-screenshots/economics/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Psychology collection: check the 144 new entries; seven overlaps were checked earlier.
 psychology=[r for r in baseline_records if "psychology" in r["domains"]]
 assert len(psychology)==151
 Path("site-screenshots/psychology").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=psychology",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="psychology"
 page.screenshot(path="site-screenshots/psychology/library.png")
 page.goto(base+"library/?domain=psychology&evidence=status:disputed",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="psychology"
 assert page.locator("#evidence").input_value()=="status:disputed"
 assert page.locator(".law-card .evidence-status").count()>0
 assert all(x=="Evidence: Disputed" for x in page.locator(".law-card .evidence-status").all_inner_texts())
 for slug in ["the-stanford-prison-experiment","the-picture-superiority-effect","the-semmelweis-reflex"]:
  record=next(r for r in psychology if r["slug"]==slug)
  page.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  page.locator(".evidence-note").wait_for()
  assert page.locator(".evidence-note").inner_text()==record["evidence"]["notes"]
  assert ("Evidence: "+record["evidence"]["status"].capitalize()) in page.locator(".detail-header .chip-row").inner_text()
  assert "Editorial:" in page.locator(".detail-header .chip-row").inner_text()
  assert "Imported classification:" in page.locator(".meta-list").inner_text()
  assert any(x in page.locator(".source-list li").first.locator(".chip-row").inner_text().lower() for x in ("draft","reviewed","verified"))
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" evidence note overflow"
 for record in psychology:
  if not record.get("visualizationId","").startswith("psychology-"): continue
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if not canvas.is_visible(): canvas=panel.locator("[data-psych-canvas]")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1
   else:
    assert panel.locator(".tech-diagram-card").count()>=3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"the-mueller-lyer-illusion","the-ponzo-illusion","the-kanizsa-triangle","the-cafe-wall-illusion","simultaneous-contrast","change-blindness","the-stroop-effect","the-base-rate-fallacy","weber-fechner-law","the-spacing-effect","the-missing-fundamental","dunning-kruger-effect","the-stanford-prison-experiment"}:
   panel.screenshot(path=f"site-screenshots/psychology/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Sociology collection: check the 33 new entries; seventeen overlaps were checked earlier.
 sociology=[r for r in baseline_records if "sociology" in r["domains"]]
 assert len(sociology)==50
 Path("site-screenshots/sociology").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=sociology",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="sociology"
 page.screenshot(path="site-screenshots/sociology/library.png")
 for record in sociology:
  if not record.get("visualizationId","").startswith("sociology-"): continue
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if not canvas.is_visible(): canvas=panel.locator("[data-soc-canvas]")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1
   else:
    assert panel.locator(".tech-diagram-card").count()>=3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"arrows-impossibility-theorem","the-condorcet-paradox","the-friendship-paradox","the-small-world-phenomenon","the-strength-of-weak-ties","the-demographic-transition","the-prevention-paradox","the-inverse-care-law","the-broken-windows-theory","matthew-effect"}:
   panel.screenshot(path=f"site-screenshots/sociology/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Philosophy collection: check the 150 new entries; two overlaps were checked earlier.
 philosophy=[r for r in baseline_records if "philosophy" in r["domains"]]
 assert len(philosophy)==152
 Path("site-screenshots/philosophy").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=philosophy",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="philosophy"
 page.screenshot(path="site-screenshots/philosophy/library.png")
 for record in philosophy:
  if not record.get("visualizationId","").startswith("philosophy-"): continue
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    cards=panel.locator("[data-phil-cards]")
    previous_cards=cards.inner_text() if cards.count() else None
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    if previous_cards is not None:
     assert cards.inner_text()!=previous_cards,slug+" argument cards did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if not canvas.is_visible(): canvas=panel.locator("[data-phil-canvas]")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1 or panel.locator("[data-phil-cards] .tech-diagram-card").count()==3
   else:
    assert panel.locator(".tech-diagram-card").count()>=3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"the-ship-of-theseus","zenos-paradoxes","possible-worlds","the-gettier-problem","the-sleeping-beauty-problem","the-raven-paradox","newcombs-paradox","the-repugnant-conclusion","the-difference-principle","the-allegory-of-the-cave","emergence","the-grue-paradox","the-teletransportation-paradox","the-brain-in-a-vat"}:
   panel.screenshot(path=f"site-screenshots/philosophy/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Logic collection: check all 41 newly enriched entries.
 logic=[r for r in baseline_records if "logic" in r["domains"]]
 assert len(logic)==41
 Path("site-screenshots/logic").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=logic",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="logic"
 page.screenshot(path="site-screenshots/logic/library.png")
 for record in logic:
  if not record.get("visualizationId","").startswith("logic-"): continue
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    cards=panel.locator("[data-logic-cards]")
    previous_cards=cards.inner_text() if cards.count() else None
    table=panel.locator("[data-logic-table]")
    previous_row=table.locator("tr[aria-current=true]").inner_text() if table.count() else None
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    if previous_cards is not None:
     assert cards.inner_text()!=previous_cards,slug+" argument cards did not update"
    if previous_row is not None:
     assert table.locator("tr[aria-current=true]").inner_text()!=previous_row,slug+" selected truth-table row did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1 or panel.locator("[data-logic-cards] .tech-diagram-card").count()==3 or panel.locator("[data-logic-table] tbody tr").count()>=2
   else:
    assert panel.locator(".tech-diagram-card").count()>=3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"godels-incompleteness-theorems","russells-paradox","the-liar-paradox","the-law-of-noncontradiction","the-principle-of-explosion","the-fallacy-fallacy","sagan-standard","the-sorites-paradox","the-nirvana-fallacy","the-toulmin-model","the-unexpected-hanging-paradox","the-straw-man","post-hoc-ergo-propter-hoc","occams-razor"}:
   panel.screenshot(path=f"site-screenshots/logic/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Mathematics collection: check the 51 new entries; two overlaps were checked earlier.
 mathematics=[r for r in baseline_records if "mathematics" in r["domains"]]
 assert len(mathematics)==53
 Path("site-screenshots/mathematics").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=mathematics",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="mathematics"
 page.screenshot(path="site-screenshots/mathematics/library.png")
 for record in mathematics:
  if not (record.get("visualizationId") or "").startswith("mathematics-"): continue
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  if record.get("visualizationId"):
   panel=page.locator("[data-technology-visual]")
   panel.wait_for()
   assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
   controls=panel.locator("[data-tech-control]")
   if controls.count():
    assert panel.locator(".tech-metric").count()>=1
    before=panel.locator(".tech-metrics").inner_text()
    cards=panel.locator("[data-math-cards]")
    previous_cards=cards.inner_text() if cards.count() else None
    first=controls.first
    first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
    if previous_cards is not None:
     assert cards.inner_text()!=previous_cards,slug+" argument cards did not update"
    first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
    canvas=panel.locator(".tech-chart canvas")
    if not canvas.is_visible(): canvas=panel.locator("[data-math-canvas]")
    if canvas.is_visible():
     page.wait_for_function("""() => { const c=document.querySelector('[data-technology-visual] canvas'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
     assert canvas.get_attribute("aria-label")
    else:
     assert panel.locator(".tech-bar").count()>=1 or panel.locator("[data-math-cards] .tech-diagram-card").count()==3
   else:
    assert panel.locator(".tech-diagram-card").count()>=3
  else:
   panel=page.locator(".experiment")
   panel.wait_for()
  if slug in {"cantors-diagonal-argument","eulers-identity","ramseys-theorem","taylors-theorem","the-coastline-paradox","the-four-color-theorem","the-fundamental-theorem-of-algebra","the-birch-and-swinnerton-dyer-conjecture","the-fundamental-theorem-of-calculus","the-hairy-ball-theorem","the-inclusion-exclusion-principle","the-jordan-curve-theorem","the-millennium-prize-problems","the-navier-stokes-existence-and-smoothness","the-potato-paradox","the-pythagorean-theorem","the-riemann-hypothesis","zorns-lemma"}:
   panel.screenshot(path=f"site-screenshots/mathematics/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Physics: verify complete scope, every panel, control updates, and rendered chart accessibility.
 physics=[r for r in baseline_records if "physics" in r["domains"]]
 assert len(physics)==129
 Path("site-screenshots/physics").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=physics",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="physics"
 page.screenshot(path="site-screenshots/physics/library.png")
 for record in physics:
  slug=record["slug"]
  assert (record.get("visualizationId") or "").startswith("physics-"),slug
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
   first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   canvas=panel.locator(".tech-chart canvas")
   if not canvas.is_visible(): canvas=panel.locator("[data-physics-canvas]")
   if canvas.is_visible():
    page.wait_for_function("""() => { const c=Array.from(document.querySelectorAll('[data-technology-visual] canvas')).find(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
    assert canvas.get_attribute("aria-label"),slug+" missing accessible canvas description"
   else:
    assert panel.locator(".tech-bar").count()>=1,slug+" no chart, diagram, or bar visual"
  else:
   assert panel.locator(".tech-diagram-card").count()==3
  if slug in {"additive-color","archimedes-principle","beats","bells-theorem","brewsters-angle","capillary-action","cherenkov-radiation","heisenbergs-uncertainty-principle","huygens-principle","lenzs-law","metamerism","noethers-theorem","plancks-law","self-organized-criticality","snells-law","the-butterfly-effect","the-casimir-effect","the-double-slit-experiment","the-equivalence-principle","the-hagen-poiseuille-equation","the-law-of-reflection","the-pauli-exclusion-principle","the-stern-gerlach-experiment","the-twin-paradox","mpemba-effect","the-unruh-effect"}:
   panel.screenshot(path=f"site-screenshots/physics/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 chemistry=[r for r in baseline_records if "chemistry" in r["domains"]]
 assert len(chemistry)==55
 Path("site-screenshots/chemistry").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=chemistry",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="chemistry"
 page.screenshot(path="site-screenshots/chemistry/library.png")
 for record in chemistry:
  slug=record["slug"]
  assert (record.get("visualizationId") or "").startswith("chemistry-"),slug
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
   first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   canvas=panel.locator(".tech-chart canvas")
   if not canvas.is_visible(): canvas=panel.locator("[data-chemistry-canvas]")
   if canvas.is_visible():
    page.wait_for_function("""() => { const c=Array.from(document.querySelectorAll('[data-technology-visual] canvas')).find(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
    assert canvas.get_attribute("aria-label"),slug+" missing accessible canvas description"
   else:
    assert panel.locator(".tech-bar").count()>=1,slug+" no chart, diagram, or bar visual"
  else:
   assert panel.locator(".tech-diagram-card").count()==3
  if slug in {"avogadros-law","boyles-law","bredts-rule","curing","hesss-law","hunds-rule","huckels-rule","marcus-theory","mendeleev-periodic-table","raoults-law","the-aufbau-principle","the-jahn-teller-effect","the-langmuir-adsorption-isotherm","vsepr-theory"}:
   panel.screenshot(path=f"site-screenshots/chemistry/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 biology=[r for r in baseline_records if "biology" in r["domains"]]
 assert len(biology)==79
 Path("site-screenshots/biology").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=biology",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="biology"
 page.screenshot(path="site-screenshots/biology/library.png")
 for record in biology:
  slug=record["slug"]
  assert (record.get("visualizationId") or "").startswith("biology-"),slug
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
   first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   canvas=panel.locator(".tech-chart canvas")
   if not canvas.is_visible(): canvas=panel.locator("[data-biology-canvas]")
   if canvas.is_visible():
    page.wait_for_function("""() => { const c=Array.from(document.querySelectorAll('[data-technology-visual] canvas')).find(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
    assert canvas.get_attribute("aria-label"),slug+" missing accessible canvas description"
   else:
    assert panel.locator(".tech-bar").count()>=1,slug+" no chart, diagram, or bar visual"
  else:
   assert panel.locator(".tech-diagram-card").count()==3
  if slug in {"allens-rule","batesian-mimicry","chargaffs-rules","fishers-fundamental-theorem","genetic-drift","hardy-weinberg-principle","island-biogeography","lotka-volterra-equations","mendelian-inheritance","michaelis-menten-kinetics","the-adjacent-possible","the-biogenetic-law","the-hill-equation","the-meselson-stahl-experiment","the-price-equation","the-species-area-relationship"}:
   panel.screenshot(path=f"site-screenshots/biology/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 medicine=[r for r in baseline_records if "medicine" in r["domains"]]
 assert len(medicine)==29
 Path("site-screenshots/medicine").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=medicine",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="medicine"
 page.screenshot(path="site-screenshots/medicine/library.png")
 for record in medicine:
  slug=record["slug"]
  assert (record.get("visualizationId") or "").startswith("medicine-"),slug
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
   first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   canvas=panel.locator(".tech-chart canvas")
   if not canvas.is_visible(): canvas=panel.locator("[data-medicine-canvas]")
   if canvas.is_visible():
    page.wait_for_function("""() => { const c=Array.from(document.querySelectorAll('[data-technology-visual] canvas')).find(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
    assert canvas.get_attribute("aria-label"),slug+" missing accessible canvas description"
   else:
    assert panel.locator(".tech-bar").count()>=1,slug+" no chart, diagram, or bar visual"
  else:
   assert panel.locator(".tech-diagram-card").count()==3
  if slug in {"color-blindness","courvoisiers-law","farrs-law","herd-immunity","knudsons-two-hit-hypothesis","starlings-principle","the-bohr-effect","the-bradford-hill-criteria","the-french-paradox","the-hodgkin-huxley-model","the-monro-kellie-doctrine","the-oxygen-hemoglobin-dissociation-curve","the-sodium-potassium-pump","wallaces-rule-of-nines","the-therapeutic-index"}:
   panel.screenshot(path=f"site-screenshots/medicine/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 earth_science=[r for r in baseline_records if "earth-science" in r["domains"]]
 assert len(earth_science)==24
 Path("site-screenshots/earth-science").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=earth-science",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="earth-science"
 page.screenshot(path="site-screenshots/earth-science/library.png")
 for record in earth_science:
  slug=record["slug"]
  assert (record.get("visualizationId") or "").startswith("earth-science-"),slug
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
   first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   canvas=panel.locator(".tech-chart canvas")
   if not canvas.is_visible(): canvas=panel.locator("[data-earth-science-canvas]")
   if canvas.is_visible():
    page.wait_for_function("""() => { const c=Array.from(document.querySelectorAll('[data-technology-visual] canvas')).find(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
    assert canvas.get_attribute("aria-label"),slug+" missing accessible canvas description"
   else:
    assert panel.locator(".tech-bar").count()>=1,slug+" no chart, diagram, or bar visual"
  else:
   assert panel.locator(".tech-diagram-card").count()==3
  if slug in {"bowens-reaction-series","isostasy","omoris-law","plate-tectonics","stenos-laws","the-el-nino-southern-oscillation","the-gaia-hypothesis","the-hadley-cell","the-keeling-curve","the-koppen-climate-classification","the-mohorovicic-discontinuity","the-wadati-benioff-zone","walthers-law"}:
   panel.screenshot(path=f"site-screenshots/earth-science/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 astronomy=[r for r in baseline_records if "astronomy" in r["domains"]]
 assert len(astronomy)==36
 Path("site-screenshots/astronomy").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=astronomy",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="astronomy"
 page.screenshot(path="site-screenshots/astronomy/library.png")
 for record in astronomy:
  slug=record["slug"]
  assert (record.get("visualizationId") or "").startswith("astronomy-"),slug
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
   first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   canvas=panel.locator(".tech-chart canvas")
   if not canvas.is_visible(): canvas=panel.locator("[data-astronomy-canvas]")
   if canvas.is_visible():
    page.wait_for_function("""() => { const c=Array.from(document.querySelectorAll('[data-technology-visual] canvas')).find(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
    assert canvas.get_attribute("aria-label"),slug+" missing accessible canvas description"
   else:
    assert panel.locator(".tech-bar").count()>=1,slug+" no chart, diagram, or bar visual"
  else:
   assert panel.locator(".tech-diagram-card").count()==3
  if slug in {"drake-equation","eratosthenes-measurement-of-the-earth","fermi-paradox","gravity-assist","hubbles-law","keplers-laws-of-planetary-motion","lagrange-points","orbital-resonance","the-chandrasekhar-limit","the-faint-young-sun-paradox","the-great-filter","the-hohmann-transfer-orbit","the-jeans-instability","the-roche-lobe","titius-bode-law"}:
   panel.screenshot(path=f"site-screenshots/astronomy/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 media=[r for r in baseline_records if "media" in r["domains"]]
 assert len(media)==49
 Path("site-screenshots/media").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=media",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="media"
 page.screenshot(path="site-screenshots/media/library.png")
 for record in media:
  slug=record["slug"]
  if slug in {"danths-law","knolls-law-of-media-accuracy"}: continue
  assert (record.get("visualizationId") or "").startswith("media-"),slug
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
   first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   canvas=panel.locator(".tech-chart canvas")
   if not canvas.is_visible(): canvas=panel.locator("[data-media-canvas]")
   if canvas.is_visible():
    page.wait_for_function("""() => { const c=Array.from(document.querySelectorAll('[data-technology-visual] canvas')).find(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
    assert canvas.get_attribute("aria-label"),slug+" missing accessible canvas description"
   else:
    assert panel.locator(".tech-bar").count()>=1,slug+" no chart, diagram, or bar visual"
  else:
   assert panel.locator(".tech-diagram-card").count()==3
  if slug in {"agenda-setting-theory","brandolinis-law","brevity-law","consonance-and-dissonance","diffusion-of-innovations","equal-temperament","godwins-law","just-intonation","the-circle-of-fifths","the-filter-bubble","the-knowledge-gap-hypothesis","the-rule-of-thirds","the-sonority-hierarchy","the-spiral-of-silence","the-werther-effect"}:
   panel.screenshot(path=f"site-screenshots/media/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 law=[r for r in baseline_records if "law" in r["domains"]]
 assert len(law)==11
 Path("site-screenshots/law").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=law",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="law"
 page.screenshot(path="site-screenshots/law/library.png")
 for record in law:
  slug=record["slug"]
  assert (record.get("visualizationId") or "").startswith("law-"),slug
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  assert "legal authority" in page.locator("body").inner_text().lower().replace("-"," "),slug
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
   first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   canvas=panel.locator(".tech-chart canvas")
   if not canvas.is_visible(): canvas=panel.locator("[data-law-canvas]")
   if canvas.is_visible():
    page.wait_for_function("""() => { const c=Array.from(document.querySelectorAll('[data-technology-visual] canvas')).find(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
    assert canvas.get_attribute("aria-label"),slug+" missing accessible canvas description"
   else:
    assert panel.locator(".tech-bar").count()>=1,slug+" no chart, diagram, or bar visual"
  else:
   assert panel.locator(".tech-diagram-card").count()==3
  panel.screenshot(path=f"site-screenshots/law/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 linguistics=[r for r in baseline_records if "linguistics" in r["domains"]]
 assert len(linguistics)==6
 Path("site-screenshots/linguistics").mkdir(exist_ok=True)
 page.goto(base+"library/?domain=linguistics",wait_until="networkidle")
 assert page.locator("#domain").input_value()=="linguistics"
 page.screenshot(path="site-screenshots/linguistics/library.png")
 for record in linguistics:
  slug=record["slug"]
  assert (record.get("visualizationId") or "").startswith("linguistics-"),slug
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"]
  controls=panel.locator("[data-tech-control]")
  assert controls.count()==1,slug
  canvas=panel.locator("[data-linguistics-canvas]")
  canvas.wait_for()
  before=panel.locator(".tech-metrics").inner_text()
  old_alt=canvas.get_attribute("aria-label")
  assert old_alt,slug+" missing accessible canvas description"
  controls.first.evaluate("(el) => { el.value = el.max; el.dispatchEvent(new Event('input',{bubbles:true})); }")
  assert panel.locator(".tech-metrics").inner_text()!=before,slug+" metric did not update"
  assert canvas.get_attribute("aria-label")!=old_alt,slug+" accessible description did not update"
  page.wait_for_function("""() => { const c=document.querySelector('[data-linguistics-canvas]'); if(!c||!c.width||!c.height)return false; const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data; for(let i=3;i<a.length;i+=4)if(a[i])return true; return false; }""")
  controls.first.evaluate("(el) => { el.value = el.defaultValue; el.dispatchEvent(new Event('input',{bubbles:true})); }")
  panel.screenshot(path=f"site-screenshots/linguistics/{slug}.png")
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 # Later contributions: generic desktop visual and content coverage.
 for record in [r for r in all_records if r["id"] not in baseline_ids]:
  slug=record["slug"]
  page.goto(base+"laws/"+slug+"/",wait_until="domcontentloaded")
  page.get_by_role("heading",name="What it means",exact=True).wait_for()
  assert page.get_by_role("heading",name="Examples",exact=True).count()==1
  assert page.get_by_role("heading",name="Limitations",exact=True).count()==1
  panel=page.locator("[data-technology-visual]")
  panel.wait_for()
  assert panel.get_attribute("data-technology-visual")==record["visualizationId"],slug
  controls=panel.locator("[data-tech-control]")
  if controls.count():
   assert panel.locator(".tech-metric").count()>=1,slug
   before=panel.locator(".tech-metrics").inner_text()
   first=controls.first
   first.evaluate("(el) => { el.value = Number(el.value) === Number(el.min) ? el.max : el.min; el.dispatchEvent(new Event('input',{bubbles:true})); }")
   assert panel.locator(".tech-metrics").inner_text()!=before,slug
  else:
   assert panel.locator(".tech-diagram-card").count()>=2,slug
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" desktop overflow"
 page.set_viewport_size({"width":1000,"height":800})
 assert page.evaluate("getComputedStyle(document.documentElement).fontSize")=="15.5px"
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
 for slug in ["betzs-law","kranzbergs-first-law","dennard-scaling","the-nyquist-shannon-sampling-theorem","the-shannon-hartley-theorem"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  visual=mobile.locator("[data-technology-visual]")
  visual.wait_for()
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  visual.screenshot(path=f"site-screenshots/technology/mobile-{slug}.png")
 for slug in ["fitts-law","the-cap-theorem","the-universal-scalability-law","the-euclidean-algorithm","technical-debt"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  panel.screenshot(path=f"site-screenshots/software/mobile-{slug}.png")
 for slug in ["abilene-paradox","goodharts-law","senge-law-3-short-term-improvement","the-bullwhip-effect","the-experience-curve","theory-of-constraints"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  panel.screenshot(path=f"site-screenshots/management/mobile-{slug}.png")
 mobile.goto(base+"laws/braess-paradox/",wait_until="networkidle")
 panel=mobile.locator('[data-technology-visual="engineering-braess-paradox"]')
 panel.wait_for()
 figures=panel.locator(".tech-networks figure")
 assert figures.count()==2
 box1,box2=figures.nth(0).bounding_box(),figures.nth(1).bounding_box()
 assert box2["y"]>=box1["y"]+box1["height"]-1,"Braess diagrams must stack on mobile"
 assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
 assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),"Braess mobile overflow"
 panel.screenshot(path="site-screenshots/engineering/mobile-braess-paradox.png")
 for slug in ["littles-law","the-ooda-loop","the-game-of-chicken","the-democratic-peace-theory"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  panel.screenshot(path=f"site-screenshots/planning/mobile-{slug}.png")
 for slug in ["anscombes-quartet","bayes-theorem","central-limit-theorem","simpsons-paradox","the-bertrand-paradox","the-poisson-distribution","the-weibull-distribution","twymans-law"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  panel.screenshot(path=f"site-screenshots/statistics/mobile-{slug}.png")
 for slug in ["comparative-advantage","condorcets-jury-theorem","the-gini-coefficient","the-herfindahl-hirschman-index","the-laffer-curve","the-nash-equilibrium","the-solow-swan-model","the-impossible-trinity","wrights-law"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  panel.screenshot(path=f"site-screenshots/economics/mobile-{slug}.png")
 for slug in ["the-mueller-lyer-illusion","the-cafe-wall-illusion","the-kanizsa-triangle","change-blindness","the-stroop-effect","the-base-rate-fallacy","the-spacing-effect","the-missing-fundamental","the-stanford-prison-experiment"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-psych-canvas]")
  if canvas.count():
   assert canvas.is_visible() and canvas.get_attribute("aria-label")
   assert canvas.bounding_box()["width"] <= 390
  panel.screenshot(path=f"site-screenshots/psychology/mobile-{slug}.png")
 for slug in ["the-friendship-paradox","the-small-world-phenomenon","the-strength-of-weak-ties","arrows-impossibility-theorem","the-condorcet-paradox","the-demographic-transition","the-broken-windows-theory"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-soc-canvas]")
  if canvas.count():
   assert canvas.is_visible() and canvas.get_attribute("aria-label")
   assert canvas.bounding_box()["width"] <= 390
  panel.screenshot(path=f"site-screenshots/sociology/mobile-{slug}.png")
 for slug in ["the-ship-of-theseus","the-allegory-of-the-cave","the-grue-paradox","zenos-paradoxes","possible-worlds","the-gettier-problem","the-sleeping-beauty-problem","the-utility-monster","the-difference-principle"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-phil-canvas]")
  if canvas.count():
   assert canvas.is_visible() and canvas.get_attribute("aria-label")
   assert canvas.bounding_box()["width"] <= 390
  panel.screenshot(path=f"site-screenshots/philosophy/mobile-{slug}.png")
 for slug in ["russells-paradox","the-principle-of-explosion","the-liar-paradox","the-fallacy-fallacy","the-sorites-paradox","sagan-standard","godels-incompleteness-theorems","the-toulmin-model","the-straw-man","the-unexpected-hanging-paradox"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  table=panel.locator("[data-logic-table] table")
  if table.count():
   assert table.is_visible() and table.locator("caption").inner_text()
   assert table.bounding_box()["width"] <= 390
   assert table.locator("tr[aria-current=true]").count()==1
  canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390
  panel.screenshot(path=f"site-screenshots/logic/mobile-{slug}.png")
 for slug in ["cantors-diagonal-argument","eulers-identity","ramseys-theorem","the-birch-and-swinnerton-dyer-conjecture","the-coastline-paradox","the-pythagorean-theorem","the-jordan-curve-theorem","the-fundamental-theorem-of-calculus","the-prime-number-theorem","the-riemann-hypothesis","the-millennium-prize-problems","zorns-lemma"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-math-canvas]")
  if not canvas.is_visible(): canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390
  panel.screenshot(path=f"site-screenshots/mathematics/mobile-{slug}.png")
 for slug in ["additive-color","beats","bells-theorem","brewsters-angle","huygens-principle","metamerism","plancks-law","self-organized-criticality","snells-law","the-double-slit-experiment","the-equivalence-principle","the-hagen-poiseuille-equation","the-law-of-reflection","the-pauli-exclusion-principle","the-stern-gerlach-experiment","the-twin-paradox","mpemba-effect"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-physics-canvas]")
  if not canvas.is_visible(): canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390,slug+" mobile canvas"
  panel.screenshot(path=f"site-screenshots/physics/mobile-{slug}.png")
 for slug in ["boyles-law","bredts-rule","curing","hunds-rule","huckels-rule","marcus-theory","mendeleev-periodic-table","raoults-law","the-aufbau-principle","the-jahn-teller-effect","vsepr-theory"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-chemistry-canvas]")
  if not canvas.is_visible(): canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390,slug+" mobile canvas"
  panel.screenshot(path=f"site-screenshots/chemistry/mobile-{slug}.png")
 for slug in ["chargaffs-rules","genetic-drift","hardy-weinberg-principle","island-biogeography","lotka-volterra-equations","mendelian-inheritance","the-adjacent-possible","the-biogenetic-law","the-hill-equation","the-meselson-stahl-experiment","the-price-equation","the-species-area-relationship"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-biology-canvas]")
  if not canvas.is_visible(): canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390,slug+" mobile canvas"
  panel.screenshot(path=f"site-screenshots/biology/mobile-{slug}.png")
 for slug in ["color-blindness","courvoisiers-law","knudsons-two-hit-hypothesis","starlings-principle","the-bohr-effect","the-hodgkin-huxley-model","the-monro-kellie-doctrine","the-sodium-potassium-pump","wallaces-rule-of-nines","the-therapeutic-index"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-medicine-canvas]")
  if not canvas.is_visible(): canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390,slug+" mobile canvas"
  panel.screenshot(path=f"site-screenshots/medicine/mobile-{slug}.png")
 for slug in ["bowens-reaction-series","isostasy","plate-tectonics","stenos-laws","the-el-nino-southern-oscillation","the-hadley-cell","the-keeling-curve","the-koppen-climate-classification","the-mohorovicic-discontinuity","the-wadati-benioff-zone","walthers-law"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-earth-science-canvas]")
  if not canvas.is_visible(): canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390,slug+" mobile canvas"
  panel.screenshot(path=f"site-screenshots/earth-science/mobile-{slug}.png")
 for slug in ["drake-equation","eratosthenes-measurement-of-the-earth","gravity-assist","keplers-laws-of-planetary-motion","lagrange-points","orbital-resonance","the-goldilocks-zone","the-hohmann-transfer-orbit","the-rare-earth-hypothesis","the-roche-lobe","tidal-locking","titius-bode-law"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-astronomy-canvas]")
  if not canvas.is_visible(): canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390,slug+" mobile canvas"
  panel.screenshot(path=f"site-screenshots/astronomy/mobile-{slug}.png")
 for slug in ["agenda-setting-theory","brandolinis-law","consonance-and-dissonance","diffusion-of-innovations","equal-temperament","just-intonation","the-circle-of-fifths","the-rule-of-thirds","the-sonority-hierarchy","the-spiral-of-silence","the-werther-effect","wackernagels-law"]:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-media-canvas]")
  if not canvas.is_visible(): canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390,slug+" mobile canvas"
  panel.screenshot(path=f"site-screenshots/media/mobile-{slug}.png")
 for slug in ['double-jeopardy', 'habeas-corpus', 'mens-rea', 'proximate-cause', 'res-ipsa-loquitur', 'stare-decisis', 'the-eggshell-skull-rule', 'the-exclusionary-rule', 'the-fruit-of-the-poisonous-tree', 'the-presumption-of-innocence', 'the-reasonable-person-standard']:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-law-canvas]")
  if not canvas.is_visible(): canvas=panel.locator(".tech-chart canvas")
  if canvas.is_visible():
   assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390,slug+" mobile canvas"
  panel.screenshot(path=f"site-screenshots/law/mobile-{slug}.png")
 for slug in ['bartholomaes-law', 'dahls-law', 'grassmanns-law', 'grimms-law', 'sieverss-law', 'verners-law']:
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  panel=mobile.locator("[data-technology-visual]")
  panel.wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
  canvas=panel.locator("[data-linguistics-canvas]")
  canvas.wait_for()
  assert canvas.get_attribute("aria-label") and canvas.bounding_box()["width"]<=390,slug+" mobile canvas"
  panel.screenshot(path=f"site-screenshots/linguistics/mobile-{slug}.png")
 for record in [r for r in all_records if r["id"] not in baseline_ids]:
  slug=record["slug"]
  mobile.goto(base+"laws/"+slug+"/",wait_until="networkidle")
  mobile.locator("[data-technology-visual]").wait_for()
  assert mobile.evaluate("getComputedStyle(document.documentElement).fontSize")=="15px"
  assert mobile.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),slug+" mobile overflow"
 assert not errors,errors
 print(json.dumps({"status":"passed","checks":"home search, detail, sliders, bookmarks, graph, collection, discover, filters, theme, about, contribution drafts, contextual links, long draft fallback, 24 technology, 73 software, 41 management, seven engineering, 28 planning, 49 statistics, 116 economics, 151 psychology, 50 sociology, 152 philosophy, 41 logic, 53 mathematics, 129 physics, 55 chemistry, 79 biology, 29 medicine, 24 earth science, 36 astronomy, 47 new media, 11 law, and 6 linguistics visualizations, responsive typography, mobile overflow","errors":errors}))
 browser.close()
