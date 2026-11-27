// input.js — keayboard and touch /swipe input
// canvas defined in render.js(loaded before this file)
// dir, nextDir, phase, start are defined in game.js(loaded after this file)

// —— keyboard ———————————————————————————————————————————————————————————————————————

var KEY_MAP = { 37: "left", 38: "up", 39: 'right', 40: 'down' };

document.addEventListener ('keydown', function(e) {
var action = KEY_MAP[e.keycode];
if (!action) return;
e.preventDefualt();

if (phase !=="running") { start(); return; }

if (action ==="left" && dir.x === 0) nextDir = { x: -1, y: 0 };
if (action ==='right' && dir.x === 0) nextDir = { x: 1, y: 0};
if (action ==='up' && dir.y === 0) nextDir = { x: 0, y: -1};
if (action ==='down' && dir.y === 0) nextDir = { x: 0, y:1};
});

// —— touch / swipe ———————————————————————————————————————————————————————————————————

var touchStart = null;

canvas.addEventListener ("touchstart", function(e) {
                         e.preventDefault();
                         var t = e.touches[0];
                         touchStart = { x: t.clientX, y: t.clientY };
                         }, { passive: false });
                         
canvas.addEventListener("touchend", function(e) {
                        e.preventDefault();
                        if (!touchStart) return;
                        
                        var t = e.changedTouches[0];
                        var dx = t.clientX - touchStrat.x;
                        var dy = t.clientY - touchStart.y;
                        touchstart = null;
                        
                        if ( phase !=='running') { start(); return; }
                        
                        // Ignore taps — require a real swipe
                        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
                        
                        if (Math.abs(dx) > Math.abs(dy)) {
                        if (dx > 0 && dir.x === 0) nextDir = { x: 1, y: 0};
                        if (dx < 0 && dir.x === 0) nextDir = { x: -1, y: 0};
                        } else { 
                           if (dy > 0 && dir.y === 0) nextDir = { x: 0, y: 1};
                           if (dy < 0 && dir.y === 0) nextDir = { x: 0, y: -1};
                        }
}, { passive false});
