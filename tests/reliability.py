"""Run from the repo root: pip install playwright && playwright install chromium
python tests/reliability.py   (optional CHROMIUM_PATH for a system browser)
The local HTTP server and mocked API never need an IlmNuri login.
"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from os import getenv
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

class Static(SimpleHTTPRequestHandler):
    def copyfile(self, source, output):
        try:
            super().copyfile(source, output)
        except (BrokenPipeError, ConnectionResetError):
            pass  # Chromium cancelled an asset request when the tab closed.

    def log_message(self, *_):
        pass

def check(page, url):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    requests = []
    state = {"failures": 0, "points": 15, "tests": 0}
    def api(route):
        path = urlsplit(route.request.url).path
        if path.endswith("/rpc/ilm_refresh"):
            args = route.request.post_data_json
            requests.append(args)
            if state["failures"]:
                state["failures"] -= 1
                return route.fulfill(status=503, json={"message":"temporary outage"})
            data = dict.fromkeys("profiles rooms members messages reactions receipts tasks submissions announcements views certificates owned attempts missions tests rewards requests".split(), [])
            data["profiles"] = [dict(id="me",name="Sinov",role="student",login="demo",grade="9-sinf",points=state["points"])]
            data["rooms"] = [dict(id="room",name="Sinf",kind="group",creator_id="me")]
            data["members"] = [dict(room_id="room",user_id="me")]
            data["tests"] = [dict(id="test",title="Test",grade="9-sinf",subject="Matematika")]
            result = {}
            for name, rows in data.items():
                tag = str(state["points"]) if name=="profiles" else "1"
                if args["known"].get(name) != tag:
                    result[name] = {"tag":tag, "rows":rows}
            return route.fulfill(json=result)
        if path.endswith("/functions/v1/ai-ustoz"):
            if route.request.post_data_json["question"]=="Limit":
                return route.fulfill(status=429,json={"error":"quota"})
            return route.fulfill(json={"mode":"semantic","answer":"Fotosintezda <img src=x> matn"})
        if path.endswith("/tests"):
            state["tests"] += 1
            return route.fulfill(json=[dict(id="test",questions=[dict(question="2+2",options=["4","3"],points=5)])])
        return route.fulfill(json=[])

    page.route("https://*.supabase.co/**", api)
    page.goto(url)
    page.wait_for_selector("#bootLoader",state="hidden")
    page.evaluate("""async ()=>{
        connectBackend();
        sessionId="me";
        await Promise.all([pullForPage(),pullForPage()]);
        await enterApp("dashboard");
    }""")
    assert len(requests)==1, requests
    assert page.evaluate("currentUser.points")==15
    page.evaluate("window.lastModel=DB; refreshInBackground()")
    assert page.evaluate("lastModel===DB") and not requests[-1]["include_tests"]
    state["points"] = 30
    state["failures"] = 1
    page.evaluate("refreshInBackground()")
    assert page.evaluate("currentUser.points")==30 and len(requests)==4
    # A background read must not block the navigation click.
    page.evaluate("""async ()=>{
        const oldRpc=client.rpc.bind(client);
        client.rpc=(name,body)=>name==="ilm_refresh"?
          new Promise(resolve=>window.releaseRead=()=>resolve(oldRpc(name,body))):oldRpc(name,body);
        snapshotReadyAt=-Infinity;
        await Promise.race([navigate("ranking"),new Promise((_,reject)=>setTimeout(()=>reject(Error("blocked navigation")),1000))]);
        if(mainContent.dataset.page!=="ranking")throw Error("wrong view");
        releaseRead();
        client.rpc=oldRpc;
        await reading;
    }""")
    page.evaluate('''async ()=>{
        localStorage.setItem("ilmnuri.channel.xasanov_team.me","confirmed");
        await navigate("tests");
        await navigate("profile");
        await navigate("tests");
    }''')
    assert state["tests"]==1 and page.locator(".ilm-test-row").count()==1
    page.evaluate('navigate("chats",true)')
    page.locator("#chatInput").fill("Qoralama")
    page.context.set_offline(True)
    page.wait_for_function("!navigator.onLine")
    page.evaluate("sendMessage({preventDefault(){}})")
    assert page.evaluate("readChatDraft('room')")=="Qoralama"
    state["points"] = 50
    page.context.set_offline(False)
    page.wait_for_function("currentUser.points===50")
    assert page.locator("#chatInput").input_value()=="Qoralama"
    # Simulate a successful write followed by a failed read. Never replay the write.
    state["failures"] = 2
    page.evaluate("window.writes=0; change(async()=>{writes++})")
    assert page.evaluate("writes===1 && !busyWrite")
    page.evaluate("""()=>{
        window.mediaCalls=0;
        const original=client.from.bind(client);
        client.from=table=>{
          if(table!=="messages")return original(table);
          const query={select:()=>query,eq:()=>query,maybeSingle:async()=>{
            mediaCalls++;
            await new Promise(resolve=>setTimeout(resolve,50));
            return {data:{id:"asset",media_type:"audio",media_url:"data:audio/wav;base64,UklGRg=="}};
          }};
          return query;
        };
        chatMsgList.innerHTML='<audio controls data-msg-media="asset"></audio>';
        hydrateMedia();
    }""")
    page.wait_for_selector("[data-msg-media][src]", state="attached")
    page.evaluate("hydrateMedia();hydrateMedia()")
    assert page.evaluate("mediaCalls===1")
    page.evaluate("navigate('ai')")
    assert page.locator("#aiPrompt").bounding_box()["width"]>100
    page.fill("#aiPrompt","Fotosintez nima?")
    page.click(".tutor-form button")
    page.wait_for_selector(".tutor-note:has-text('Fotosintezda')")
    assert not page.locator(".tutor-note img").count()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.evaluate("showTutorAnswer('80 ning 15 foizi')")
    assert "= 12" in page.locator(".tutor-note").last.inner_text()
    page.evaluate("showTutorAnswer('12 × (4 + 1)')")
    assert "= 60" in page.locator(".tutor-note").last.inner_text()
    page.evaluate("showTutorAnswer('parolim qanday?')")
    assert "Maxfiylik" in page.locator(".tutor-note").last.inner_text()
    page.evaluate("showTutorAnswer('Limit')")
    assert "50 ta" in page.locator(".tutor-note").last.inner_text()
    assert page.evaluate("""()=>{
        for(const pwd of ['12345678','password','school_login','abcabcabc','x'.repeat(73)]){
          try{validateNewPassword(pwd,'school_login');return false}catch(e){if(e instanceof ReferenceError)throw e}
        }
        validateNewPassword("Correct horse and moon");
        return true;
    }""")
    for role in ["teacher","homeroom","admin","student"]:
        page.evaluate("role=>{currentUser.role=role;openChatCreateMenu()}",role)
        menu=page.locator(".ilm-new-chat").inner_text()
        assert ("Guruh yaratish" in menu)==(role in ["teacher","homeroom"])
        assert ("Kanal yaratish" in menu)==(role!="student")
        page.evaluate("closeModal()")
    print("OK passwords, role menu, AI, arithmetic, privacy, throttling")
    assert not errors, errors
    print("OK",page.viewport_size["width"],"px: single-flight, delta, retry, navigation, test cache, draft, reconnect, write")

def run():
    server=ThreadingHTTPServer(("127.0.0.1",0),Static)
    Thread(target=server.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{server.server_port}/"
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=getenv("CHROMIUM_PATH"))
            for width in (360,1366):
                page=browser.new_page(viewport={"width":width,"height":850},service_workers="block")
                page.set_default_timeout(6500)
                check(page,url)
                page.context.close()
            page=browser.new_page()
            page.goto(url)
            page.evaluate("navigator.serviceWorker.ready.then(()=>true)")
            page.wait_for_function("!!navigator.serviceWorker.controller")
            page.context.set_offline(True)
            page.reload(wait_until="domcontentloaded",timeout=8000)
            page.wait_for_selector("#loginForm",timeout=5000)
            assert page.evaluate("typeof restoreSessionOnLoad==='function'")
            print("OK offline shell")
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__=="__main__":
    assert Path("sw.js").is_file(), "Run from the repo root"
    run()
