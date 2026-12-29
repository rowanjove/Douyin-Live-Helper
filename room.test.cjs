const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync('dist/Douyin-Live-Helper.user.js', 'utf8');
function run(pathname, frame=false, code=source) {
    const location = {origin:'https://live.douyin.com', pathname};
    const window = new EventTarget();
    window.top = frame ? {} : window;
    window.self = window;
    window.history = {pushState(p){ location.pathname=p; }, replaceState(p){ location.pathname=p; }};
    const visits=[];
    function start(_,matches,id) {
        const visit = {matches,id,closed:false};
        visits.push(visit);
        return () => {visit.closed=true;};
    }
    vm.runInNewContext(code.split('})(function startAssistant')[0]+'})(start);', {window,location,start});
    return {window,location,visits};
}
test('only numeric rooms, never inside frames or nested paths',()=>{
    for (const p of ['/','/foo','/1/a','//1','/1%2F']) assert.equal(run(p).visits.length,0);
    assert.equal(run('/123',true).visits.length,0);
    assert.equal(run('/0123/').visits[0].id,'0123');
});
test('each SPA visit has a distinct lifetime',()=>{
    const {window,location,visits}=run('/');
    window.history.pushState('/123');
    window.history.replaceState('/123/');
    assert.equal(visits.length,1);
    assert(visits[0].matches());
    window.history.pushState('/456');
    assert(visits[0].closed);
    assert(!visits[0].matches());
    location.pathname='/123';
    window.dispatchEvent(new Event('popstate'));
    assert(visits[1].closed);
    assert(!visits[0].matches());
    assert(visits[2].matches());
    window.history.replaceState('/browse');
    assert(visits[2].closed);
    window.dispatchEvent(new Event('pagehide'));
    window.history.pushState('/888');
    assert.equal(visits.length,3);
});
test('fixed-room builds preserve routing and template is inert',()=>{
    const t=fs.readFileSync('直播间小助手.template.user.js','utf8');
    assert.equal(run('/111', false, t).visits.length,0);
    const {window,visits}=run('/111',false,t.replaceAll('{{LIVE_ROOM_ID}}','222'));
    assert.equal(visits.length,0);
    window.history.pushState('/222');
    assert.equal(visits[0].id,'222');
});
