import asyncio, re, json
from playwright.async_api import async_playwright
OUT='/home/claude/abdessonfootball-reels/render/public/app'
TABS=['Timeline','Registrations','Pitch map','Stats & xG','Pass map','Tactics board','Match demo','Insights','Coach tips','Clips','Live','Players']
async def main():
    meta={}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for lay in ['neon','night','standard','broadcast']:
            pg = await b.new_page(viewport={'width':430,'height':932}, device_scale_factor=2.5, is_mobile=True, has_touch=True)
            await pg.goto('http://localhost:8765/football/match-tag/app.html'); await pg.wait_for_timeout(2500)
            await pg.select_option('select >> nth=0', lay); await pg.wait_for_timeout(800)
            await pg.screenshot(path=f'{OUT}/tall_{lay}_top.jpg', quality=85, clip={'x':0,'y':0,'width':430,'height':2200}, full_page=True)
            for t in TABS:
                try:
                    el = pg.get_by_role('button', name=re.compile('^'+re.escape(t))).first
                    await el.scroll_into_view_if_needed(); await el.click(timeout=3000); await pg.wait_for_timeout(1200)
                    y = await pg.evaluate("(el)=>el.getBoundingClientRect().top+window.scrollY", await el.element_handle())
                    slug=t.lower().replace(' & ','_').replace(' ','_')
                    await pg.screenshot(path=f'{OUT}/tall_{lay}_{slug}.jpg', quality=85, clip={'x':0,'y':max(0,y-20),'width':430,'height':1800}, full_page=True)
                except Exception as e: print('fail',lay,t,str(e)[:80])
            await pg.close()
        await b.close()
asyncio.run(main())
