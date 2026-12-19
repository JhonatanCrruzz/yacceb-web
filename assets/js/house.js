/* YACCEB · casa isométrica interactiva (dibujo + efectos por servicio) */
(function(){
/* ---------- isometric house ---------- */
const U = 30, C = Math.cos(Math.PI/6), S = .5;
const P = (x,y,z) => [ (x-y)*C*U, (x+y)*S*U - z*U ];
const pts = a => a.map(p => P(...p).map(n=>n.toFixed(1)).join(',')).join(' ');
function shade(hex, f){ const n=parseInt(hex.slice(1),16); let r=n>>16,g=n>>8&255,b=n&255; r=Math.round(r*f);g=Math.round(g*f);b=Math.round(b*f); return `rgb(${r},${g},${b})`; }
function box(x,y,z,w,d,h,col,opt={}){
  const top = opt.top || col, l = opt.left || shade(col,.86), r = opt.right || shade(col,.72);
  return `<polygon points="${pts([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]])}" fill="${r}"/>`+
         `<polygon points="${pts([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]])}" fill="${l}"/>`+
         `<polygon points="${pts([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]])}" fill="${top}"/>`;
}
const quadX = (x,y0,y1,z0,z1,fill) => `<polygon points="${pts([[x,y0,z0],[x,y1,z0],[x,y1,z1],[x,y0,z1]])}" fill="${fill}"/>`; // plane x=const
const quadY = (y,x0,x1,z0,z1,fill) => `<polygon points="${pts([[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]])}" fill="${fill}"/>`; // plane y=const
const quadZ = (z,x0,x1,y0,y1,fill) => `<polygon points="${pts([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]])}" fill="${fill}"/>`;
const ell = (x,y,z,rx,ry,fill) => { const [cx,cy]=P(x,y,z); return `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx*U}" ry="${ry*U}" fill="${fill}"/>`; };
const line = (a,b,stroke,w=2,extra='') => { const [x1,y1]=P(...a),[x2,y2]=P(...b); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`; };

const COL = { grass:'#5fae5c', cut:'#0a2a1e', wallIn:'#f4f1ea', wallIn2:'#e6e1d6', tileK:'#dde5e0', wood:'#c99260', tileB:'#cfe4ec', conc:'#bdb9b0', terra:'#d0643c', steel:'#c8d0d3', white:'#fbfbf8', water:'#5bb4df', lime:'#d6f36a', dark:'#23302a' };

const Z2 = 6.4; // exploded upper floor: walking surface height
function buildHouse(){
  let base = '', g = {};
  // ground plate (garden)
  base += box(-0.5,-0.5,-0.6,13.5,11.5,0.6,COL.grass,{left:'#478d47',right:'#3a7a3d'});
  base += quadZ(0.01,9.6,13,4.6,5.6,'#e9e3d4');
  for(let x=10.0;x<12.6;x+=1.1) base += quadZ(0.02,x,x+0.8,4.75,5.45,'#dcd4c1');
  // ground floor: slab + back walls (3m)
  base += box(1,1,0,8.6,6.4,0.3,COL.cut,{top:'#d9d3c6'});
  base += box(0.7,0.7,0,0.3,6.7,3.2,COL.wallIn,{right:COL.wallIn,left:'#0d3326',top:'#0d3326'});
  base += box(1,0.7,0,8.6,0.3,3.2,COL.wallIn2,{left:COL.wallIn2,right:'#0d3326',top:'#0d3326'});
  base += quadZ(0.31,1,5,1,7.4,COL.tileK) + quadZ(0.31,5,9.6,1,7.4,COL.wood);
  for(let i=1;i<7;i++) base += line([1,1+i,0.31],[5,1+i,0.31],'rgba(0,0,0,.06)',1);
  for(let i=5.6;i<9.6;i+=0.6) base += line([i,1,0.31],[i,7.4,0.31],'rgba(0,0,0,.08)',1);
  // exploded-view guides
  const guides = [[0.7,0.7],[9.6,0.7],[0.7,7.4]].map(([x,y])=>line([x,y,3.25],[x,y,Z2-0.35],'rgba(214,243,106,.45)',1.5,'stroke-dasharray="2 6"')).join('');

  // upper floor: slab + back walls
  const Zs = Z2-0.3;
  let upper = box(1,1,Zs,8.6,6.4,0.3,COL.cut,{top:'#d9d3c6'});
  upper += box(0.7,0.7,Zs,0.3,6.7,3.4,COL.wallIn,{right:COL.wallIn,left:'#0d3326',top:'#0d3326'});
  upper += box(1,0.7,Zs,8.6,0.3,3.4,COL.wallIn2,{left:COL.wallIn2,right:'#0d3326',top:'#0d3326'});
  upper += quadZ(Z2+0.01,1,5,1,7.4,COL.tileB) + quadZ(Z2+0.01,5,9.6,1,7.4,COL.conc);
  for(let i=1.5;i<5;i+=0.5) upper += line([i,1,Z2+0.01],[i,7.4,Z2+0.01],'rgba(0,0,0,.06)',1);
  for(let i=1.5;i<7.4;i+=0.5) upper += line([1,i,Z2+0.01],[5,i,Z2+0.01],'rgba(0,0,0,.06)',1);
  // window on upper x-wall
  upper += quadX(1.01,4.6,6.6,Z2+1.0,Z2+2.6,'#9fd2ea') + line([1.02,5.6,Z2+1.0],[1.02,5.6,Z2+2.6],'#f4f1ea',3);

  // ----- ground floor items -----
  g.frio = box(1.05,2.3,0.3,1.1,1.2,2.5,COL.steel) + quadX(2.16,2.35,3.45,1.55,1.6,'#9aa5a8') + line([2.16,2.55,1.9],[2.16,2.55,2.5],'#6f7a7e',2.5) + line([2.16,2.55,0.8],[2.16,2.55,1.3],'#6f7a7e',2.5);
  g.frio += box(1.05,4.0,0.3,1.0,3.0,1.2,COL.white,{top:'#3a4741'}) + box(1.05,4.6,1.5,0.15,0.7,0.6,'#9aa5a8');
  g.electricidad = quadX(1.01,4.4,5.4,1.4,2.6,'#56635c') + quadX(1.02,4.55,5.25,1.6,2.4,'#2b3531') +
     [1.8,2.05,2.25].map(z=>line([1.03,4.7,z],[1.03,5.1,z],COL.lime,2.5)).join('') +
     box(4.3,6.7,0.3,0.12,0.12,2.0,'#2b3531') + box(4.0,6.4,2.3,0.7,0.7,0.35,'#2b3531',{top:'#fff7c2'}) + ell(4.36,6.76,0.32,.7,.28,'rgba(255,240,160,.35)');
  g.climatizacion = box(6.0,1.01,2.2,2.4,0.45,0.6,COL.white) + quadY(1.47,6.15,8.25,2.25,2.33,'#9aa5a8') +
     [6.6,7.2,7.8].map(x=>line([x,1.8,2.1],[x,2.9,1.5],'#8fd3ef',2.5,'stroke-dasharray="3 5"')).join('');
  g.pintura = quadY(1.01,5.05,9.6,0.3,1.95,'#e6e1d6');
  { const n=12, w=(9.6-5.05)/n;
    for(let i=0;i<n;i++) g.pintura += quadY(1.012,5.05+i*w,5.05+(i+1)*w+0.02,0.3,1.95,'#f0b28c').replace('<polygon',`<polygon class="ps" style="--d:${(0.15+i*0.11).toFixed(2)}s"`);
    const rx = 3.9*C*U, ry = 3.9*S*U;
    g.pintura += box(8.3,2.0,0.3,0.7,0.7,0.6,'#d0643c',{top:'#f0b28c'}) +
      `<g class="roll" style="--rx:${rx.toFixed(1)}px;--ry:${ry.toFixed(1)}px">` + box(5.55,1.05,0.3,0.12,0.12,1.5,'#8a6a4a') + box(5.2,1.05,1.75,0.85,0.34,0.32,'#d0643c',{top:'#f0b28c'}) + `</g>`; }
  const sofa = box(5.6,4.9,0.3,2.8,1.3,0.6,'#e4b363') + box(5.6,6.0,0.3,2.8,0.3,1.2,'#e4b363') + box(6.1,3.0,0.3,1.6,0.9,0.4,'#7a5a3d');

  // ----- upper floor items -----
  const z = Z2;
  g.fontaneria = box(1.05,1.05,z,1.3,2.6,0.8,COL.white) + quadZ(z+0.75,1.2,2.2,1.2,3.5,COL.water) +
     box(3.0,1.05,z,0.9,0.6,0.85,COL.white) + quadY(1.01,3.0,3.9,z+1.1,z+2.1,'#bcd9e3') +
     line([3.45,1.25,z+1.35],[3.45,1.5,z+1.1],COL.water,3) + box(1.05,6.0,z,0.7,0.8,0.9,COL.white) +
     line([1.1,1.6,z+1.6],[1.8,1.6,z+1.6],'#9aa5a8',3) + line([1.8,1.6,z+1.6],[1.8,1.6,z+1.2],'#9aa5a8',3);
  let bricks = '', bi = 0;
  for(let row=0; row<5; row++){
    const off = row%2 ? 0.35 : 0, xs = [6.0];
    for(let x=6.0+off+(off?0:0.7); x<8.8-0.01; x+=0.7) xs.push(x);
    if(off) xs.splice(1,0,6.35);
    const uniq = [...new Set(xs.map(v=>+v.toFixed(2)))].sort((a,b)=>a-b);
    uniq.forEach((x0,k)=>{ const x1 = k<uniq.length-1 ? uniq[k+1] : 8.8;
      bricks += `<g class="brick" style="--d:${(bi++*0.07).toFixed(2)}s">${box(x0,4.4,z+row*0.3,x1-x0-0.04,0.35,0.27,COL.terra,{top:'#e58a63'})}</g>`; });
  }
  g.reformas = bricks + box(6.9,5.1,z,0.5,0.5,0.6,'#8d989c',{top:'#cfc8b8'}) +
     box(5.6,1.6,z,0.9,0.7,0.5,'#e8e0cd') + box(5.65,1.65,z+0.5,0.8,0.6,0.4,'#e8e0cd') +
     box(8.7,1.5,z,0.12,0.12,2.4,'#f2c14e') + box(8.7,2.4,z,0.12,0.12,2.4,'#f2c14e') +
     [0.5,1.1,1.7].map(h=>line([8.76,1.56,z+h],[8.76,2.46,z+h],'#f2c14e',3)).join('') +
     box(6.7,6.2,z,1.1,0.8,0.25,'#9aa5a8') + box(6.75,6.25,z+0.25,1.0,0.7,0.25,'#b7c0c3');
  // ----- garden -----
  g.jardineria = box(0.2,10.0,0,5.2,0.8,0.7,'#3f8f4a') +
     box(1.6,8.4,0,0.35,0.35,1.6,'#8a6340') + ell(1.78,8.58,2.4,1.2,1.05,'#4f9e52') + ell(1.5,8.4,2.85,0.85,0.75,'#67b866') +
     box(7.6,9.2,0,0.25,0.25,1.1,'#8a6340') + ell(7.73,9.33,1.6,.75,.66,'#5aa957') +
     box(4.4,8.3,0,0.5,0.5,0.35,'#d0643c') + ell(4.65,8.55,0.75,.45,.32,'#67b866');

  // ===== animated effects (visible only on the selected service) =====
  let seed = 11; const rnd = (a,b) => a + (b-a) * ((seed = seed*16807 % 2147483647) / 2147483647);
  const f1 = n => n.toFixed(1);
  const dot = (x,y,z,r,fill,cls,st) => { const [cx,cy]=P(x,y,z); return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${r}" fill="${fill}" class="${cls}" style="${st}"/>`; };
  const oval = (x,y,z,rx,ry,fill,cls='',st='') => { const [cx,cy]=P(x,y,z); return `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx*U)}" ry="${f1(ry*U)}" fill="${fill}" class="${cls}" style="${st}"/>`; };
  const poly = (cls, fill, ptsArr, st='') => `<polygon class="${cls}" fill="${fill}" style="${st}" points="${pts(ptsArr)}"/>`;

  // ELECTRICIDAD: cortocircuito en el cuadro + lámpara parpadeando
  {
    const [ax,ay] = P(1.02,5.35,2.55);
    const zig = (pp,d) => `<polyline class="fx spark" style="--d:${d}s" fill="none" stroke="#fff36b" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" points="${pp.map(([x,y])=>`${f1(ax+x)},${f1(ay+y)}`).join(' ')}"/>`;
    let s = `<circle class="fx flash" cx="${f1(ax)}" cy="${f1(ay)}" r="26" fill="rgba(255,243,107,.55)"/>` + zig([[0,0],[11,-11],[5,-16],[19,-30]],0) + zig([[3,3],[17,0],[14,8],[30,6]],.35) + zig([[-3,-4],[-9,-19],[-2,-22],[-7,-36]],.7) + zig([[0,4],[-12,10],[-8,16],[-22,22]],.2);
    for(let i=0;i<20;i++) s += `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="${f1(rnd(1.6,3))}" fill="${i%2?'#fff36b':'#ffffff'}" class="fx pt" style="--dx:${f1(rnd(-40,60))}px;--dy:${f1(rnd(-50,40))}px;--t:${f1(rnd(.45,.8))}s;--d:${f1(rnd(0,.9))}s"/>`;
    s += `<g class="fx flick">` + oval(4.36,6.76,0.32,.9,.36,'rgba(255,240,160,.5)') + oval(4.36,6.76,2.25,.32,.13,'#fff7c2') + `</g>`;
    g.electricidad += s;
  }

  // FONTANERÍA: tubería rota que suelta agua + charco
  {
    const zz = Z2 + 0.45;
    g.fontaneria += line([1.03,3.7,zz],[1.03,6.0,zz],'#8d989c',5) + box(1.03,4.65,zz-0.12,0.12,0.3,0.24,'#6f7a7e');
    g.fontaneria += oval(2.3,5.1,Z2+0.02,1.5,.6,'rgba(91,180,223,.6)','fx grow');
    const [ax,ay] = P(1.1,4.8,zz);
    for(let i=0;i<28;i++) g.fontaneria += `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="${f1(rnd(2,3.8))}" fill="${i%3?'#5bb4df':'#bfe6f7'}" class="fx arc" style="--dx:${f1(rnd(30,85))}px;--dy:${f1(rnd(26,58))}px;--t:${f1(rnd(.7,1.1))}s;--d:${f1(rnd(0,1))}s"/>`;
  }

  // CLIMATIZACIÓN: nieve saliendo del aire + suelo fresco
  {
    g.climatizacion += quadZ(0.33,5,9.6,1,7.4,'rgba(143,211,239,.28)').replace('<polygon','<polygon class="fx"');
    for(let i=0;i<30;i++){
      const [ax,ay] = P(rnd(6.1,8.3),1.5,2.15);
      g.climatizacion += `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="${f1(rnd(2,3.8))}" fill="#ffffff" class="fx pt snow" style="--dx:${f1(rnd(-6,30))}px;--dy:${f1(rnd(70,120))}px;--t:${f1(rnd(1.8,2.8))}s;--d:${f1(rnd(0,2.4))}s"/>`;
    }
  }

  // FRIGORÍFICOS: luz de avería + goteo + charco
  {
    g.frio += dot(2.17,2.55,2.3,4.5,'#ff5a3c','fx blink','');
    g.frio += oval(3.1,2.95,0.33,1.2,.46,'rgba(91,180,223,.6)','fx grow');
    for(let i=0;i<6;i++) g.frio += dot(2.18,rnd(2.5,3.4),1.5,3,'#5bb4df','fx pt drip',`--dx:${f1(rnd(4,10))}px;--dy:34px;--t:1.2s;--d:${(i*.2).toFixed(2)}s`);
  }

  // JARDINERÍA: el árbol "crecido" se poda (las ramas sobrantes desaparecen), caen hojas, tijeras
  {
    const [cx,cy] = P(1.78,8.58,2.4);
    const blobs = [[-40,-6,17],[36,-4,16],[-14,-42,17],[22,-38,15],[-34,22,13],[38,22,12],[0,-56,12]];
    g.jardineria += blobs.map(([dx,dy,r],i)=>`<circle class="over" cx="${f1(cx+dx)}" cy="${f1(cy+dy)}" r="${r}" fill="${i%2?'#3f8a45':'#58a858'}" style="--d:${(0.15+i*.12).toFixed(2)}s"/>`).join('');
    for(let i=0;i<10;i++) g.jardineria += `<ellipse cx="${f1(cx+rnd(-30,30))}" cy="${f1(cy+rnd(-30,0))}" rx="4.5" ry="2.4" fill="${i%2?'#67b866':'#3f8a45'}" class="fx pt leaf" style="--dx:${f1(rnd(-18,18))}px;--dy:${f1(rnd(55,80))}px;--t:${f1(rnd(1.4,2))}s;--d:${f1(rnd(0,1.6))}s"/>`;
    const sx = cx+44, sy = cy-28;
    g.jardineria += `<g class="fx shears">
      <line class="bl1" style="transform-origin:${f1(sx)}px ${f1(sy)}px" x1="${f1(sx)}" y1="${f1(sy)}" x2="${f1(sx-24)}" y2="${f1(sy-6)}" stroke="#e9eef0" stroke-width="3.5" stroke-linecap="round"/>
      <line class="bl2" style="transform-origin:${f1(sx)}px ${f1(sy)}px" x1="${f1(sx)}" y1="${f1(sy)}" x2="${f1(sx-24)}" y2="${f1(sy+6)}" stroke="#e9eef0" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="${f1(sx+9)}" cy="${f1(sy-6)}" r="5" fill="none" stroke="#d0643c" stroke-width="3"/>
      <circle cx="${f1(sx+9)}" cy="${f1(sy+6)}" r="5" fill="none" stroke="#d0643c" stroke-width="3"/>
      <circle cx="${f1(sx)}" cy="${f1(sy)}" r="2.2" fill="#2b3531"/></g>`;
  }

  const grp = (id, svg) => `<g class="grp" data-id="${id}">${svg}</g>`;
  const html = base + grp('electricidad', g.electricidad) + grp('pintura', g.pintura) + grp('climatizacion', g.climatizacion) +
     grp('frio', g.frio) + sofa + guides + upper + grp('fontaneria', g.fontaneria) + grp('reformas', g.reformas) + grp('jardineria', g.jardineria);
  const xs=[P(-0.5,11,0)[0], P(13,-0.5,0)[0]], ys=[P(0.7,0.7,Zs+3.4)[1], P(13,11,-0.6)[1]];
  const pad=10, vb=[xs[0]-pad, ys[0]-pad, xs[1]-xs[0]+pad*2, ys[1]-ys[0]+pad*2];
  return {html, vb};
}

// anchors for hotspots (world coords)
const ANCHOR = { fontaneria:[1.7,2.3,Z2+1.2], electricidad:[1.02,4.9,2.9], climatizacion:[7.2,1.2,3.05], reformas:[7.4,4.6,Z2+1.9], jardineria:[1.7,8.5,3.6], pintura:[6.2,1.0,1.2], frio:[1.6,2.9,3.0] };

window.YaccebHouse = { buildHouse, ANCHOR, P };
})();
