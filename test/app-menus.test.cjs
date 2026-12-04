const test=require('node:test'),assert=require('node:assert/strict'),{project}=require('../src/app-menus.cjs');
function fixture(platform,settings=()=>{}){
 const calls={global:[],window:[],events:{}},Menu={buildFromTemplate:template=>({template}),setApplicationMenu:menu=>calls.global.push(menu)},win={setMenu:menu=>calls.window.push(menu),on:(event,callback)=>calls.events[event]=callback};
 const menu=project({Menu,win,name:'My app',platform,settings,reload(){},revoke(){},quit(){}});
 return{calls,menu};
}
test('Mac menus retain settings, standard text editing and window roles in the application menu',()=>{
 const {calls,menu}=fixture('darwin');assert.deepEqual(calls.global,[menu]);assert.deepEqual(calls.window,[]);assert.ok(menu.template.some(item=>item.role==='editMenu'));assert.ok(menu.template.some(item=>item.role==='windowMenu'));
 assert.equal(menu.template[0].submenu[0].accelerator,'CmdOrCtrl+,');calls.events.focus();assert.deepEqual(calls.global,[menu,menu]);
});
test('Windows and Linux attach the app menu to their own window',()=>{for(const platform of['win32','linux']){const{calls,menu}=fixture(platform);assert.deepEqual(calls.window,[menu]);assert.deepEqual(calls.global,[]);assert.equal(menu.template.length,1);}});
test('settings are omitted for apps without editable names and callbacks belong to their own app',()=>{const none=fixture('win32',null);assert.ok(!none.menu.template[0].submenu.some(item=>item.label==='App settings…'));let invoked=0;const own=fixture('win32',()=>invoked++);own.menu.template[0].submenu[0].click();assert.equal(invoked,1);});
