import asyncio
import json
import os
import subprocess
import time
import urllib.request
import base64
import websockets

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
PROFILE_DIR = r"C:\Users\Nikhil\.gemini\antigravity-ide\brain\a3ca52d3-bf2a-4f41-ab32-738d28b84898\scratch\chrome_audit_profile_9333"
SCREENSHOT_DIR = r"C:\Users\Nikhil\.gemini\antigravity-ide\brain\a3ca52d3-bf2a-4f41-ab32-738d28b84898\screenshots"
URL = "http://localhost:4173/"
PORT = 9333

# Private projects that must be strictly purged from the rendered page.
# Loaded from scripts/private_ids.json, which is gitignored because it names
# private repositories (see scripts/README.md). Each entry is
# {"id": "slug", "probe": "optional lowercase display-title substring"}; a bare
# string is accepted as shorthand for {"id": "slug"}.
PRIVATE_IDS_PATH = os.path.join("scripts", "private_ids.json")
try:
    with open(PRIVATE_IDS_PATH, "r", encoding="utf-8") as f:
        PRIVATE_PROJECTS = [
            e if isinstance(e, dict) else {"id": e}
            for e in json.load(f)
        ]
except FileNotFoundError:
    raise SystemExit(
        f"ERROR: {PRIVATE_IDS_PATH} not found.\n"
        "Create it containing a JSON array of the private projects to purge-check, e.g.\n"
        '["slug-1", {"id": "slug-2", "probe": "display title substring"}]\n'
        "See scripts/README.md for the schema."
    )

async def run_cdp():
    os.makedirs(PROFILE_DIR, exist_ok=True)
    os.makedirs(SCREENSHOT_DIR, exist_ok=True)

    cmd = [
        CHROME_PATH,
        "--headless=new",
        f"--remote-debugging-port={PORT}",
        f"--user-data-dir={PROFILE_DIR}",
        "--window-size=1920,1080",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-background-networking",
        "--disable-extensions",
        "--disable-gpu",
        "--hide-scrollbars",
        "about:blank"
    ]
    
    print(f"Launching Chrome headless on port {PORT}...")
    proc = subprocess.Popen(cmd)
    
    ws_url = None
    for _ in range(40):
        try:
            with urllib.request.urlopen(f"http://localhost:{PORT}/json") as resp:
                data = json.loads(resp.read().decode())
                pages = [d for d in data if d.get("type") == "page"]
                if pages:
                    ws_url = pages[0].get("webSocketDebuggerUrl")
                    if ws_url:
                        break
        except Exception:
            time.sleep(0.3)
            
    if not ws_url:
        proc.kill()
        raise RuntimeError("Failed to connect to Chrome debug port on port " + str(PORT))
        
    print(f"Connected to Chrome Page WebSocket: {ws_url}")
    
    msg_id = 0
    console_errors = []
    
    async with websockets.connect(ws_url, max_size=50*1024*1024) as ws:
        async def send_cmd(method, params=None):
            nonlocal msg_id
            msg_id += 1
            cur_id = msg_id
            payload = {"id": cur_id, "method": method, "params": params or {}}
            await ws.send(json.dumps(payload))
            while True:
                resp = json.loads(await ws.recv())
                if resp.get("method") == "Console.messageAdded":
                    msg = resp.get("params", {}).get("message", {})
                    if msg.get("level") == "error":
                        console_errors.append(msg.get("text"))
                elif resp.get("method") == "Runtime.exceptionThrown":
                    details = resp.get("params", {}).get("exceptionDetails", {})
                    console_errors.append(details.get("text", "") + " " + str(details.get("exception", {})))
                elif resp.get("id") == cur_id:
                    return resp.get("result", {})

        # Enable domains
        await send_cmd("Page.enable")
        await send_cmd("Runtime.enable")
        await send_cmd("Console.enable")
        await send_cmd("Emulation.setDeviceMetricsOverride", {
            "width": 1920,
            "height": 1080,
            "deviceScaleFactor": 1,
            "mobile": False
        })
        
        print(f"Navigating to {URL}...")
        await send_cmd("Page.navigate", {"url": URL})
        
        # Wait for splash screen to complete and header to mount
        print("Waiting for splash screen to complete and main content to mount...")
        mounted = False
        for i in range(40):
            res = await send_cmd("Runtime.evaluate", {
                "expression": "Boolean(document.querySelector('header'))",
                "returnByValue": True
            })
            if res.get("result", {}).get("value") is True:
                print(f"Main app mounted successfully after {i * 0.5:.1f}s!")
                mounted = True
                break
            await asyncio.sleep(0.5)
            
        if not mounted:
            raise RuntimeError("Timed out waiting for main app to mount!")
        
        await asyncio.sleep(1.5)

        async def evaluate(expr):
            res = await send_cmd("Runtime.evaluate", {
                "expression": expr,
                "returnByValue": True,
                "awaitPromise": True
            })
            if "exceptionDetails" in res:
                raise RuntimeError(f"JS Error evaluating: {expr}\n{res['exceptionDetails']}")
            return res.get("result", {}).get("value")

        print("\n--- RUNNING AUDIT CHECKS ---")
        results = {}

        # 1. Check Header / Navbar
        header_text = await evaluate("document.querySelector('header').innerText")
        results["navbar_no_extracurriculars_in_topbar"] = "Extracurriculars" not in header_text
        results["navbar_no_experience_in_topbar"] = "Experience" not in header_text
        results["navbar_clean_actions"] = "CLI" in header_text and "Blog" in header_text and "Resume" in header_text

        # 2. Check Experience Section: IIT Guwahati
        exp_text = await evaluate("document.querySelector('#experience') ? document.querySelector('#experience').innerText : ''")
        results["exp_has_iitg"] = "IIT Guwahati" in exp_text
        results["exp_has_role"] = "SUMMER ML RESEARCH INTERN" in exp_text.upper()
        results["exp_has_highlights"] = "federated-learning" in exp_text and "120 diagnostics" in exp_text

        # 3. Check Projects Section: Comprehensive 32-Project PUBLIC Roster
        projects_text = await evaluate("document.querySelector('#projects') ? document.querySelector('#projects').innerText : ''")
        results["projects_count_header"] = "32 Production & Open-Source Projects" in projects_text or "32" in projects_text
        results["projects_no_cs50ai"] = "cs50ai" not in projects_text.lower() and "harvard cs50 ai" not in projects_text.lower()
        
        # Verify Key PUBLIC Projects exist
        results["projects_has_cairn"] = "cairn" in projects_text.lower()
        results["projects_has_aether"] = "aether" in projects_text.lower()
        results["projects_has_parmar"] = "parmar" in projects_text.lower()
        results["projects_has_zervechurn"] = "zervechurn" in projects_text.lower()
        results["projects_has_mythforge"] = "mythforge" in projects_text.lower()
        results["projects_has_winsweep"] = "winsweep" in projects_text.lower()
        results["projects_has_sbi"] = "sbi-punarmilan" in projects_text.lower() or "punarmilan" in projects_text.lower()
        results["projects_has_amnesiac"] = "amnesiac" in projects_text.lower()
        results["projects_has_mediguard"] = "mediguard" in projects_text.lower()
        results["projects_has_freelancemcp"] = "freelancemcp" in projects_text.lower()
        results["projects_has_nodpi"] = "nodpi" in projects_text.lower()
        results["projects_has_smartsearch"] = "smartsearch" in projects_text.lower()

        # Verify PRIVATE Projects are STRICTLY PURGED. The list comes from
        # scripts/private_ids.json; "probe" is an optional lowercase display-title
        # substring that must also be absent (used when the rendered title does
        # not contain the slug itself).
        for priv in PRIVATE_PROJECTS:
            purged = priv["id"] not in projects_text.lower()
            probe = priv.get("probe")
            if probe:
                purged = purged and probe not in projects_text.lower()
            results[f"private_purged_{priv['id']}"] = purged

        # Check DOM Card Count & Visibility (Computed Style Opacity)
        card_visibility = await evaluate("""
            (() => {
                const cards = Array.from(document.querySelectorAll('#projects .group'));
                const opacities = cards.map(c => window.getComputedStyle(c).opacity);
                const allVisible = opacities.every(op => parseFloat(op) > 0.8);
                return { count: cards.length, allVisible };
            })();
        """)
        results["rendered_card_count"] = card_visibility["count"]
        results["cards_immediately_visible"] = card_visibility["allVisible"]

        print(f"Projects Count Header (32): {results['projects_count_header']}")
        print(f"Rendered Cards in DOM: {results['rendered_card_count']} | All Visible: {results['cards_immediately_visible']}")
        print(f"Key Public Found: Cairn={results['projects_has_cairn']}, Aether={results['projects_has_aether']}, Parmar={results['projects_has_parmar']}, MythForge={results['projects_has_mythforge']}, WinSweep={results['projects_has_winsweep']}, SahiPay={results['projects_has_mediguard']}")
        print("Private Repos Strictly Purged: " + ", ".join(
            f"{p['id']}={results['private_purged_' + p['id']]}" for p in PRIVATE_PROJECTS
        ))

        # 4. Check Console Errors
        results["console_error_count"] = len(console_errors)
        results["console_errors"] = console_errors
        print(f"Console Errors: {len(console_errors)}")

        # CAPTURE TARGETED SCREENSHOTS
        print("\n--- CAPTURING SECTION SCREENSHOTS ---")
        screenshots_to_take = [
            ("01_navbar_clean_header.png", "header"),
            ("02_hero_section.png", "#home"),
            ("03_experience_iitg_section.png", "#experience"),
            ("04_extracurriculars_section.png", "#extracurriculars"),
            ("05_projects_section.png", "#projects"),
            ("06_skills_section.png", "#skills"),
            ("07_certifications_section.png", "#certifications"),
            ("08_achievements_section.png", "#achievements"),
            ("09_blog_section.png", "#blog"),
            ("10_footer_section.png", "footer"),
        ]

        for filename, selector in screenshots_to_take:
            await evaluate(f"""
                (() => {{
                    const target = document.querySelector('{selector}');
                    if (target) {{
                        target.scrollIntoView({{ behavior: 'instant', block: 'start' }});
                    }}
                }})();
            """)
            await asyncio.sleep(0.6)
            shot = await send_cmd("Page.captureScreenshot", {"format": "png"})
            filepath = os.path.join(SCREENSHOT_DIR, filename)
            with open(filepath, "wb") as f:
                f.write(base64.b64decode(shot["data"]))
            print(f"Captured: {filename}")

        # Also capture Flagship Only filter view
        await evaluate("""
            (() => {
                const buttons = Array.from(document.querySelectorAll('button'));
                const flagshipBtn = buttons.find(b => b.innerText.includes('Flagship Only'));
                if (flagshipBtn) flagshipBtn.click();
            })();
        """)
        await asyncio.sleep(0.6)
        shot_flagship = await send_cmd("Page.captureScreenshot", {"format": "png"})
        with open(os.path.join(SCREENSHOT_DIR, "05b_projects_flagship_filter.png"), "wb") as f:
            f.write(base64.b64decode(shot_flagship["data"]))
        print("Captured: 05b_projects_flagship_filter.png")

        # Save results
        results_path = os.path.join(SCREENSHOT_DIR, "audit_results.json")
        with open(results_path, "w", encoding="utf-8") as f:
            json.dump(results, f, indent=2)
        print("Saved updated audit_results.json")

    proc.terminate()
    try:
        proc.wait(timeout=3)
    except Exception:
        proc.kill()
    print("CDP Verification Complete!")

if __name__ == "__main__":
    asyncio.run(run_cdp())
