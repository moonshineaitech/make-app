'use strict';

// Exercise the real native creator and preload, using an isolated test profile.
const { app, screen } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const output = path.resolve(process.env.MAKE_APP_WINDOW_FIT_OUTPUT || path.join(__dirname, '../work/window-fit'));
for(const name of ['roaming','profile'])require('node:fs').mkdirSync(path.join(output,name),{recursive:true});
process.env.APPDOCK_DATA = path.join(output, 'profile');
delete process.env.MAKE_APP_CHECK_ROOT;
delete process.env.MAKE_APP_CHECK_TOKEN;
app.disableHardwareAcceleration();
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
let checked = false;
const timer = setTimeout(() => { console.error('Window fit verification exceeded two minutes.'); app.exit(1); }, 120000);
timer.unref();

app.on('browser-window-created', (_event, win) => {
  win.webContents.setBackgroundThrottling(false);
  win.webContents.on('did-finish-load', async () => {
    if (checked || !win.webContents.getURL().endsWith('/creator.html')) return;
    checked = true;
    const run = script => win.webContents.executeJavaScript(script);
    try {
      await fs.mkdir(output, { recursive: true });
      const initial = win.getBounds();
      const area = screen.getDisplayMatching(initial).workArea;
      assert.ok(initial.x > area.x && initial.y > area.y, 'Window must leave a desktop margin.');
      assert.ok(initial.x + initial.width < area.x + area.width && initial.y + initial.height < area.y + area.height, 'Window must fit above the taskbar/dock.');
      assert.equal(win.isMaximized(), false);
      assert.equal(win.isFullScreen(), false);
      for (let n = 0; n < 100 && !await run('!!window.makeAppCreator && !!document.getElementById("workflow-tools")'); n++) await pause(20);
      await run('document.fonts.ready');
      const themes = await run('[...document.querySelectorAll("[data-theme-choice]")].map(b=>b.dataset.themeChoice)');
      assert.equal(themes.length, 20);
      const checks = [];
      for (const theme of [...themes, 'classic']) {
        await run(`document.getElementById('appearance').click();document.querySelector(${JSON.stringify(theme === 'classic' ? '#use-classic' : '[data-theme-choice="' + theme + '"]')}).click();document.getElementById('close-themes').click();true`);
        for (const [width, height] of [[1240,900], [1000,720], [940,560], [540,440]]) {
          win.setContentSize(width, height);
          for(let n=0;n<50;n++){const size=await run('[innerWidth,innerHeight]');if(Math.abs(size[0]-width)<=1&&Math.abs(size[1]-height)<=1)break;await pause(20);}
          await run("scrollTo({top:0,behavior:'instant'});document.getAnimations().filter(a=>Number.isFinite(a.effect.getComputedTiming().endTime)).forEach(a=>a.finish());true");
          await pause(80);
          for(let n=0;n<50;n++){const settled=await run("(()=>{const photo=!!document.documentElement.dataset.photo,expected=matchMedia('(min-width:860px) and (min-height:700px)').matches&&!!window.makeAppScenes?.[document.documentElement.dataset.aero],scene=document.getElementById('creator-viewport').getBoundingClientRect(),dock=document.getElementById('workflow-tools').getBoundingClientRect();return photo===expected&&(!photo||(scene.right<=innerWidth+1&&scene.bottom<=dock.top-10));})()");if(settled)break;await pause(20);}
          const geometry = await run(`(()=>{const box=id=>{const r=document.getElementById(id).getBoundingClientRect();return{top:r.top,bottom:r.bottom,left:r.left,right:r.right,height:r.height}},dock=box('workflow-tools'),photo=!!document.documentElement.dataset.photo,caption=document.querySelector('.native-caption');return{width:innerWidth,height:innerHeight,photo,dock,scene:box('creator-viewport'),caption:getComputedStyle(caption).display!=='none',horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1};})()`);
          assert.ok(Math.abs(geometry.width-width)<=1&&Math.abs(geometry.height-height)<=1,'Native resize was not delivered: '+JSON.stringify({requested:[width,height],actual:geometry,native:win.getContentBounds()}));
          if(geometry.horizontalOverflow)console.error(JSON.stringify({theme,...geometry,elements:await run("[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return s.display!=='none'&&r.width>0&&(r.right>innerWidth+1||r.left< -1)}).slice(0,12).map(e=>({id:e.id,class:e.className,box:e.getBoundingClientRect().toJSON()}))")}));
          assert.ok(!geometry.horizontalOverflow, 'Horizontal overflow: ' + theme + ' ' + width);
          assert.ok(geometry.dock.top >= 0 && geometry.dock.bottom <= geometry.height && geometry.dock.left >= 0 && geometry.dock.right <= geometry.width, 'Bottom toolbar clipped: ' + theme + ' ' + width);
          if (geometry.photo) assert.ok(geometry.scene.bottom <= geometry.dock.top - 10, 'Artwork overlaps bottom toolbar: ' + theme);
          else assert.equal(geometry.caption, true, 'Compact native controls must remain reachable: ' + theme);
          if (geometry.height < 700) assert.equal(geometry.photo, false, 'Short windows need the readable responsive layout: '+theme+' '+JSON.stringify(geometry));
          await run("document.getElementById('make').scrollIntoView({block:'end',behavior:'instant'});scrollBy({top:parseFloat(getComputedStyle(document.body).paddingBottom)+8,behavior:'instant'});true");
          await pause(50);
          if (!geometry.photo) {
            const gap = await run("document.getElementById('workflow-tools').getBoundingClientRect().top-document.getElementById('make').getBoundingClientRect().bottom");
            if(gap<8)console.error(await run("JSON.stringify({padding:getComputedStyle(document.body).paddingBottom,reserve:document.body.style.getPropertyValue('--workflow-reserve'),scroll:scrollY,document:document.documentElement.scrollHeight,body:document.body.scrollHeight,make:document.getElementById('make').getBoundingClientRect().toJSON(),dock:document.getElementById('workflow-tools').getBoundingClientRect().toJSON()})"));
            assert.ok(gap >= 8, 'Create button hidden behind toolbar: ' + theme + ' ' + width + ' gap=' + gap);
          }
          checks.push({ theme, ...geometry });
          if (process.env.MAKE_APP_WINDOW_FIT_CAPTURE==='1' && ['midnight_tide','botanical_canopy','classic'].includes(theme) && height===560) {
            await run('scrollTo(0,0);true');
            win.webContents.invalidate();await pause(160);
            await fs.writeFile(path.join(output, theme + '-' + width + 'x' + height + '.png'), (await win.webContents.capturePage()).toPNG());
          }
        }
      }
      const result = { passed: true, initial, workArea: area, layouts: checks.length, checks,
        scope: 'Actual native creator/preload; twenty Aero designs and Classic at four window sizes. Screen/DPI variants are also covered by pure geometry tests.' };
      await fs.writeFile(path.join(output, 'verification.json'), JSON.stringify(result, null, 2));
      console.log(JSON.stringify({ passed: true, initial, workArea: area, layouts: checks.length, output }));
      clearTimeout(timer);
      app.exit(0);
    } catch (error) {
      console.error(error.stack);
      app.exit(1);
    }
  });
});

require('../src/main.cjs');
