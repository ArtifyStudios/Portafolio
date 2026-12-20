// Página Vexel Engine · Artify Studios
document.addEventListener('DOMContentLoaded', function () {
    // ---- Aviso de lanzamiento: bloquea la página; solo se puede volver al inicio
    var gate = document.getElementById('vx-gate');
    if (gate) {
        document.body.classList.add('vx-locked');
        ['nav.navbar', 'main.vx-page', 'footer'].forEach(function (sel) {
            var el = document.querySelector(sel);
            if (el) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); }
        });
        var home = document.getElementById('vx-gate-home');
        if (home) { home.focus(); }
        // Esc, clic fuera y atrás no lo cierran; el foco siempre vuelve al botón
        gate.addEventListener('keydown', function (e) {
            if (e.key === 'Tab' || e.key === 'Escape') { e.preventDefault(); if (home) { home.focus(); } }
        });
        gate.addEventListener('contextmenu', function (e) { e.preventDefault(); });

        // Cuenta regresiva hasta el 22 de septiembre de 2027, 00:00 (hora de Colombia)
        var target = new Date('2027-09-22T00:00:00-05:00').getTime();
        var cd = document.getElementById('vx-c-d'), ch = document.getElementById('vx-c-h'),
            cm = document.getElementById('vx-c-m'), cs = document.getElementById('vx-c-s');
        function pad(n, l) { n = String(n); while (n.length < l) { n = '0' + n; } return n; }
        function tick() {
            var left = Math.max(0, target - Date.now());
            var sec = Math.floor(left / 1000);
            if (cd) { cd.textContent = pad(Math.floor(sec / 86400), 3); }
            if (ch) { ch.textContent = pad(Math.floor(sec % 86400 / 3600), 2); }
            if (cm) { cm.textContent = pad(Math.floor(sec % 3600 / 60), 2); }
            if (cs) { cs.textContent = pad(sec % 60, 2); }
            if (left === 0) { clearInterval(timer); }
        }
        var timer = setInterval(tick, 1000);
        tick();
    }

    // ---- Barra: se estrecha al hacer scroll (igual que en el resto del sitio)
    var navbar = document.querySelector('.navbar');
    function updateNavbar() {
        if (navbar) { navbar.classList.toggle('is-scrolled', window.scrollY > 50); }
    }
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    // ---- Menús desplegables del header (flecha en móvil, Esc y clic fuera)
    var subs = document.querySelectorAll('.nav-modern .has-sub');
    function closeAll(except) {
        subs.forEach(function (li) {
            if (li === except) { return; }
            li.classList.remove('is-open');
            var b = li.querySelector('.sub-toggle');
            if (b) { b.setAttribute('aria-expanded', 'false'); }
        });
    }
    subs.forEach(function (li) {
        var btn = li.querySelector('.sub-toggle');
        if (!btn) { return; }
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            var open = !li.classList.contains('is-open');
            closeAll(li);
            li.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    });
    document.addEventListener('click', function (e) {
        if (!e.target.closest || !e.target.closest('.has-sub')) { closeAll(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); } });

    // ---- Visor: objeto 3D renderizado en vivo con WebGL
    var frame = document.querySelector('.vx-frame');
    var canvas = document.getElementById('vx-canvas');
    if (!frame || !canvas) { return; }

    var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    var FRAG = [
        'precision highp float;',
        'uniform vec2 uRes;uniform float uT;uniform vec2 uM;',
        'mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}',
        'float map(vec3 p){',
        '  float t=uT*.35;',
        '  float d=length(p)-1.0;',
        '  d+=.10*sin(2.4*p.x+t*1.1)*sin(2.2*p.y-t*.9)*sin(2.6*p.z+t*.7);',
        '  d+=.03*sin(5.0*p.y+3.0*p.x+t*1.4);',
        '  return d*.8;',
        '}',
        'vec3 nrm(vec3 p){vec2 e=vec2(.0015,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}',
        'vec3 pal(float x){',
        '  x=fract(x)*5.;float f=smoothstep(0.,1.,fract(x));int i=int(floor(x));',
        '  vec3 a=vec3(1.,.44,.51),b=vec3(1.,.60,.36);',
        '  if(i==1){a=vec3(1.,.60,.36);b=vec3(.83,.42,1.);}',
        '  else if(i==2){a=vec3(.83,.42,1.);b=vec3(.36,.55,1.);}',
        '  else if(i==3){a=vec3(.36,.55,1.);b=vec3(.25,.84,.78);}',
        '  else if(i==4){a=vec3(.25,.84,.78);b=vec3(1.,.44,.51);}',
        '  return mix(a,b,f);',
        '}',
        'vec3 env(vec3 r){',
        '  vec3 c=vec3(.01,.01,.02);',
        '  c+=vec3(.9,.92,1.)*smoothstep(.7,.98,r.y)*.7;',
        '  c+=vec3(.9,.95,1.)*pow(max(dot(r,normalize(vec3(-.8,.35,.5))),0.),30.)*1.6;',
        '  c+=pal(.62+uT*.03)*pow(max(dot(r,normalize(vec3(.9,-.1,.4))),0.),8.)*1.1;',
        '  c+=pal(.05+uT*.03)*pow(max(dot(r,normalize(vec3(-.2,-.9,.3))),0.),6.)*.8;',
        '  return c;',
        '}',
        'void main(){',
        '  vec2 uv=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);',
        '  vec3 ro=vec3(0.,0.,5.8);vec3 rd=normalize(vec3(uv,-2.0));',
        '  ro.xz*=rot(uM.x*.6);rd.xz*=rot(uM.x*.6);ro.yz*=rot(uM.y*.35);rd.yz*=rot(uM.y*.35);',
        '  float t=0.;bool hit=false;',
        '  for(int i=0;i<72;i++){float d=map(ro+rd*t);if(d<.0015){hit=true;break;}t+=d;if(t>14.)break;}',
        '  vec3 bg=vec3(.012,.012,.022)+pal(uT*.02+uv.x*.3)*exp(-dot(uv,uv)*4.)*.06;',
        '  vec3 outc=bg;',
        '  if(hit){',
        '    vec3 p=ro+rd*t;vec3 n=nrm(p);vec3 v=-rd;',
        '    float ndv=max(dot(n,v),0.);float fr=pow(1.-ndv,2.5);',
        '    vec3 irid=pal(ndv*.9+n.y*.3+n.x*.2+uT*.04);',
        '    vec3 r=reflect(rd,n);',
        '    vec3 L=normalize(vec3(-.5,.7,.6));',
        '    float diff=max(dot(n,L),0.);',
        '    vec3 col=irid*(.03+.22*diff);',
        '    col+=env(r)*(.22+1.1*fr)*mix(vec3(1.),irid,.6);',
        '    col+=irid*fr*1.5;',
        '    col+=vec3(1.)*pow(max(dot(r,L),0.),90.)*1.4;',
        '    col*=1.35;col=col/(1.+col*.7);',
        '    outc=pow(col,vec3(.4545));',
        '    outc=mix(vec3(dot(outc,vec3(.333))),outc,1.7);',
        '  }',
        '  outc*=1.-.35*smoothstep(.45,1.2,length(uv));',
        '  gl_FragColor=vec4(outc,1.);',
        '}'
    ].join('\n');

    var gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    function fail() { frame.classList.add('no-gl'); }
    if (!gl) { fail(); return; }

    function shader(type, src) {
        var s = gl.createShader(type);
        gl.shaderSource(s, src); gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var vs = shader(gl.VERTEX_SHADER, VERT), fs = shader(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) { fail(); return; }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { fail(); return; }
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uRes = gl.getUniformLocation(prog, 'uRes'), uT = gl.getUniformLocation(prog, 'uT'), uM = gl.getUniformLocation(prog, 'uM');

    var quality = Math.min(window.devicePixelRatio || 1, 1.5);
    function resize() {
        var w = Math.max(1, Math.round(frame.clientWidth * quality));
        var h = Math.max(1, Math.round(frame.clientHeight * quality));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        gl.viewport(0, 0, w, h);
    }
    if (window.ResizeObserver) { new ResizeObserver(resize).observe(frame); }
    window.addEventListener('resize', resize);
    resize();

    var mx = 0, my = 0, tx = 0, ty = 0;
    frame.addEventListener('pointermove', function (e) {
        var r = frame.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - .5) * 2;
        ty = ((e.clientY - r.top) / r.height - .5) * 2;
    });
    frame.addEventListener('pointerleave', function () { tx = 0; ty = 0; });

    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var visible = true, raf = 0, start = performance.now(), last = start, slow = 0;
    function draw(now) {
        raf = 0;
        mx += (tx - mx) * .06; my += (ty - my) * .06;
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uT, still ? 2.5 : (now - start) / 1000);
        gl.uniform2f(uM, mx, -my);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        // si el equipo va justo, baja la resolución
        var dt = now - last; last = now;
        slow = dt > 34 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 45 && quality > .75) { quality -= .25; slow = 0; resize(); }
        if (!still && visible && !document.hidden) { raf = requestAnimationFrame(draw); }
    }
    function run() { if (!raf) { raf = requestAnimationFrame(draw); } }
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) { last = performance.now(); run(); } }, { threshold: 0 }).observe(frame);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { last = performance.now(); run(); } });
    run();
});
