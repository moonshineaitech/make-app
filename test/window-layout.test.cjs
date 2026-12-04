const test=require('node:test'),assert=require('node:assert/strict');
const {initialBounds}=require('../src/window-layout.cjs');

test('initial windows leave room inside taskbar and dock work areas',()=>{
 for(const area of [
  {x:0,y:0,width:1920,height:1032},
  {x:0,y:0,width:1366,height:728},
  {x:48,y:0,width:1872,height:1080},
  {x:-1440,y:25,width:1440,height:835},
  {x:2560,y:-1080,width:1280,height:960},
  {x:0,y:0,width:640,height:360}
 ])for(const preferred of [{},{width:1100,height:790},{width:650,height:540}]){
  const b=initialBounds(area,preferred);
  assert.ok(b.x>area.x&&b.y>area.y);
  assert.ok(b.x+b.width<area.x+area.width&&b.y+b.height<area.y+area.height);
  assert.ok(b.width<=area.width*.88&&b.height<=area.height*.86);
  assert.ok(b.minWidth<=b.width&&b.minHeight<=b.height);
 }
});

test('large displays get a comfortable centered window without magnifying it',()=>{
 assert.deepEqual(initialBounds({x:100,y:50,width:3840,height:2112}),
  {width:1240,height:900,x:1400,y:656,minWidth:440,minHeight:400});
});
