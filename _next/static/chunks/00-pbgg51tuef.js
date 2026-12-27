(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,8393,e=>{"use strict";var t=e.i(43476),a=e.i(71645);let r={idle:"",copied:"Copied",failed:"Copying is unavailable here. You can select the text above."};e.s(["default",0,function({text:e}){let[o,i]=(0,a.useState)("idle"),n=(0,a.useRef)(null);async function s(){n.current&&clearTimeout(n.current);try{await navigator.clipboard.writeText(e),i("copied")}catch{i("failed")}n.current=setTimeout(()=>i("idle"),4e3)}return(0,a.useEffect)(()=>()=>{n.current&&clearTimeout(n.current)},[]),(0,t.jsxs)("details",{className:"citation",children:[(0,t.jsx)("summary",{children:"BibTeX"}),(0,t.jsx)("pre",{tabIndex:0,"aria-label":"BibTeX citation",children:(0,t.jsx)("code",{children:e})}),(0,t.jsx)("button",{type:"button",onClick:s,children:"Copy BibTeX"}),(0,t.jsx)("span",{role:"status",children:r[o]})]})}])},83289,e=>{"use strict";var t=e.i(71645),a=e.i(46142);let r={publications:"research","topic-learning":"research","topic-robotics":"safe-manipulation","topic-signals":"projects","topic-software":"projects","project-paper":"online-learning","project-robotics":"safe-manipulation","project-pynol":"pynol","project-cs289":"earnings-calls","project-not-my-fault":"not-my-fault"},o={};o.vert=`#version 300 es
in vec2 a; out vec2 uv;
void main(){ uv = a*.5+.5; gl_Position = vec4(a,0.,1.); }`;let i=`#version 300 es
precision highp float; precision highp sampler2D;
in vec2 uv; out vec4 o;
const float ASPECT = 1.2*1672./941./1.4;
`;o.splat=i+`
uniform sampler2D src; uniform vec2 from, to; uniform vec4 amount; uniform float radius;
void main(){
  vec2 k = vec2(ASPECT,1.), p = uv*k, a = from*k, d = to*k-a;
  float t = clamp(dot(p-a,d)/max(dot(d,d),1e-8),0.,1.);
  vec2 q = p-a-d*t;
  o = texture(src,uv) + amount*exp(-dot(q,q)/(radius*radius));
}`,o.advect=i+`
uniform sampler2D vel, src; uniform float dt, fade;
void main(){
  vec2 p = uv - dt*texture(vel,uv).xy/vec2(ASPECT,1.);
  o = min(vec4(900.),max(vec4(-900.),texture(src,p)*fade)); // in this order a broken value ends here
}`,o.curl=i+`
uniform sampler2D vel; uniform vec2 px; uniform float dt;
float c(vec2 p){ return texture(vel,p+vec2(px.x,0.)).y-texture(vel,p-vec2(px.x,0.)).y
                      -texture(vel,p+vec2(0.,px.y)).x+texture(vel,p-vec2(0.,px.y)).x; }
void main(){
  float m = c(uv);
  vec2 g = vec2(abs(c(uv+vec2(0.,px.y)))-abs(c(uv-vec2(0.,px.y))),
                abs(c(uv-vec2(px.x,0.)))-abs(c(uv+vec2(px.x,0.))));
  g /= length(g)+1e-4;
  o = vec4(texture(vel,uv).xy + g*m*9.*dt, 0., 1.);
}`,o.divergence=i+`
uniform sampler2D vel; uniform vec2 px;
void main(){ o = vec4(.5*(texture(vel,uv+vec2(px.x,0.)).x-texture(vel,uv-vec2(px.x,0.)).x
                        +texture(vel,uv+vec2(0.,px.y)).y-texture(vel,uv-vec2(0.,px.y)).y),0.,0.,1.); }`,o.pressure=i+`
uniform sampler2D prs, div; uniform vec2 px;
void main(){ o = vec4((texture(prs,uv+vec2(px.x,0.)).x+texture(prs,uv-vec2(px.x,0.)).x
                     +texture(prs,uv+vec2(0.,px.y)).x+texture(prs,uv-vec2(0.,px.y)).x
                     -texture(div,uv).x)*.25,0.,0.,1.); }`,o.project=i+`
uniform sampler2D vel, prs; uniform vec2 px;
void main(){ vec2 g = .5*vec2(texture(prs,uv+vec2(px.x,0.)).x-texture(prs,uv-vec2(px.x,0.)).x,
                              texture(prs,uv+vec2(0.,px.y)).x-texture(prs,uv-vec2(0.,px.y)).x);
  o = vec4(texture(vel,uv).xy-g,0.,1.); }`,o.wake=i+`
uniform sampler2D src, dye; uniform vec2 head, waveAt; uniform float dt, floorLevel, wave, power;
uniform vec4 homes[4]; // the islands: middle, how awake each stays
void main(){
  vec2 k = vec2(ASPECT,1.);
  float a = texture(src,uv).x;
  float rest = floorLevel;
  for(int i=0;i<4;i++) rest = max(rest,homes[i].z*(1.-smoothstep(.95,1.55,length((uv-homes[i].xy)*vec2(1.2,1.4)/vec2(.17,.24)))));
  a = rest + (a-rest)*exp(-dt*(a<rest ? 1.2 : .25));
  vec2 off = (uv-head)*k/.17; float near = power*exp(-dot(off,off));
  float trail = min(1., textureLod(dye,uv,2.).x*1.1);
  float ring = wave>0. ? 1.15*smoothstep(0.,.12,wave-length((uv-waveAt)*k)) * step(wave,.79) : 0.;
  a = mix(a, max(a,max(max(near*1.15,trail),ring)), 1.-exp(-dt*9.));
  o = vec4(min(4.,max(0.,a)),0.,0.,1.);
}`,o.sparks=i+`
uniform sampler2D src, vel, dye; uniform vec2 head; uniform float dt, time, power;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
void main(){
  vec4 s = texture(src,uv);
  s.z -= dt*(.12+.3*s.w);
  if(s.z<=0.){
    float r1=h(uv+fract(time)), r2=h(uv*1.7+fract(time*1.3)), r3=h(uv*2.3+fract(time*.7));
    s.w = r3; s.z = .35+.65*r1;
    if(r2<.5*power) s.xy = head+vec2(cos(r1*6.283)/ASPECT,sin(r1*6.283))*.016*r3;
    else s.xy = vec2(r1, .2+.78*h(uv*3.1+fract(time*.9)));
  }
  vec2 drift = vec2(sin(s.y*31.+time*.7+s.w*6.),cos(s.x*27.+time*.5+s.w*9.)-.7)*.005;
  s.xy += dt*(texture(vel,s.xy).xy*.8+drift)/vec2(ASPECT,1.);
  o = s;
}`,o.pointVert=`#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D src, awake; uniform vec2 centre, view; uniform float size, time;
out float glow;
void main(){
  ivec2 n = textureSize(src,0);
  vec4 s = texelFetch(src, ivec2(gl_VertexID%n.x, gl_VertexID/n.x), 0);
  vec2 q = (s.xy*vec2(1.2,1.4)-vec2(.1,.35)-centre)/view;
  gl_Position = vec4(q.x*2.,-q.y*2.,0.,1.);
  gl_PointSize = size*(1.6+3.4*s.w*s.w);
  float t = smoothstep(0.,.25,s.z)*smoothstep(1.,.7,s.z);
  glow = t*(.55+.45*sin(time*(1.5+3.*s.w)+s.w*40.))*smoothstep(.1,.9,texture(awake,s.xy).x)*(.25+.75*s.w);
}`,o.pointFrag=`#version 300 es
precision highp float; in float glow; out vec4 o;
void main(){ float d = length(gl_PointCoord-.5)*2.; float g = exp(-d*d*5.)*step(d,1.);
  o = vec4(vec3(1.,.78,.42)*g*glow*1.1,0.); }`,o.lanternVert=`#version 300 es
precision highp float;
in vec4 a; in vec2 b; uniform vec2 centre, view; uniform float size; out float glow, seed, bright;
void main(){
  vec2 q = (a.xy-centre)/view;
  gl_Position = vec4(q.x*2.,-q.y*2.,0.,1.); gl_PointSize = size*a.z; glow = a.w; bright = b.x; seed = b.y;
}`,o.lanternFrag=`#version 300 es
precision highp float; in float glow, seed, bright; uniform float time; out vec4 o;
void main(){
  vec2 p = (gl_PointCoord-.5)*vec2(4.4,4.4); // the body spans about -1..1
  float tilt = .10*sin(time*.9+seed*20.); p = mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*p;
  float halfW = mix(.72,.46,smoothstep(-.7,1.,p.y))*sqrt(clamp((p.y+1.05)*2.6,0.,1.));
  float body = smoothstep(.06,-.04,abs(p.x)-halfW)*smoothstep(1.02,.94,p.y);
  float flame = exp(-dot((p-vec2(0.,.62))*vec2(1.3,1.),(p-vec2(0.,.62))*vec2(1.3,1.))*1.5);
  float ribs = 1.-.16*smoothstep(.86,1.,abs(sin(p.x/max(halfW,.1)*4.7)));
  vec3 c = mix(vec3(.62,.20,.07),vec3(1.7,1.05,.45),flame)*ribs*(.9+.1*sin(time*8.+seed*50.));
  float halo = exp(-dot(p,p)*.9)*.20*smoothstep(2.2,1.2,length(p));
  o = vec4((c*body+vec3(1.,.55,.22)*halo*bright)*bright*glow, body*glow);
}`;let n=`#version 300 es
precision highp float; precision highp sampler2D;
in vec2 uv;
const float ASPECT = 1672./941.;
uniform sampler2D back, front, maps, dye, awake, noise, cloudy;
uniform vec2 centre, view, tilt, head, texel; uniform float time, power, aurora, veil;
uniform vec4 isles; // how awake: observatory, signal, workshop, greenhouse
uniform vec4 focus; // the chosen place: xy, strength, size
uniform vec4 marks[4]; // the named stars: xy, brightness
uniform vec4 rings[4]; // light rings: xy, radius, strength
const vec2 K = vec2(ASPECT,1.);
vec2 S(vec2 p){ return (p+vec2(.1,.35))/vec2(1.2,1.4); }
float lum(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
float sq(float x){ return x*x; } // pow() of a negative number breaks on some graphics cards
float N(vec2 p){ return texture(noise,p).x; }
float fbm(vec2 p){ return texture(cloudy,p).x; }
float awakeAt(vec2 p, float l){ return textureLod(awake,S(p),l).x; }
float dyeAt(vec2 p, float l){ return textureLod(dye,S(p),l).x; }
// The picture stops at its edges; past them it folds back, hidden by mist.
vec2 fold(vec2 p){ return vec2(abs(p.x)>1.?2.-p.x:abs(p.x), clamp(p.y,.003,.997)); }
vec2 ripple(vec2 pb, float depth){
  vec2 rp = vec2(pb.x*ASPECT,pb.y)*vec2(2.6,17.)/(.35+depth);
  return vec2(textureLod(noise,rp*.18+vec2(time*.006,time*.011),0.).x,textureLod(noise,rp*.31-vec2(time*.008,-time*.013),0.).x)-.5;
}
float openSea(vec2 pb, vec3 b){ return smoothstep(.175,.2,pb.y)*smoothstep(.02,.16,b.b-b.r)*smoothstep(.34,.16,lum(b)); }
`;o.cloudy=`#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D noise;
float N(vec2 p){ return textureLod(noise,p,0.).x; }
void main(){ o = vec4(N(uv)*.55+N(uv*2.+.37)*.28+N(uv*4.+.71)*.17,0.,0.,1.); }`,o.soft=n+`
layout(location=0) out vec4 light; // rgb light behind the mist, a how awake the place is
layout(location=1) out vec4 air;   // mist behind, mist in front, its shading, warm glow
// Curtains of light: a wavering lower hem, long rays above it.
vec3 curtains(vec2 p){
  vec3 sum = vec3(0.);
  for(int i=0;i<3;i++){
    float f = float(i), x = p.x*ASPECT;
    float hem = .075-f*.075 + .11*(N(vec2(x*.10+f*.31+time*.0035,.2+f*.27))-.5)*2. + .018*sin(x*7.+time*.35+f*2.);
    float up = hem-p.y; // height above the hem
    float fold1 = N(vec2(x*.42+up*.10+f*.5-time*.008,.5+f*.2)), rays = N(vec2(x*2.6+fold1*.5+time*.014,.1+f*.3));
    float body = smoothstep(-.045,.035,up)*exp(-max(up,0.)*(7.5-f))*(.25+1.5*smoothstep(.35,.75,fold1))*(.45+1.1*rays*rays);
    vec3 tint = mix(vec3(.10,.95,.58),vec3(.42,.24,.95),smoothstep(.02,.26,up));
    tint = mix(tint,vec3(.95,.28,.62),smoothstep(.2,.42,up)*.6);
    sum += tint*body*(1.-f*.22);
  }
  return sum;
}
void main(){
  vec2 p = centre+(vec2(uv.x,1.-uv.y)-.5)*view, pb = p+tilt*.35;
  float depth = clamp((pb.y-.17)/.83,0.,1.), above = smoothstep(.05,-.04,pb.y);
  vec3 b0 = texture(back,fold(pb)).rgb;
  float open = openSea(pb,b0), skyMask = smoothstep(.165,.06,pb.y)*mix(smoothstep(.3,.16,lum(b0)),1.,above);
  vec2 r = ripple(pb,depth);
  float r3 = N(vec2(pb.x*ASPECT,pb.y)*vec2(2.34,18.7)/(.35+depth)+vec2(-time*.02,time*.03))-.5;
  float glint = smoothstep(.0,.22,r.x+r.y+.05);
  float glow = 1.-exp(-dyeAt(p,5.)*.6-dyeAt(p,3.)*.25);
  vec3 c = vec3(0.);

  // Aurora in the sky, or its reflection in the sea
  float flip = step(.176,pb.y);
  if(pb.y<.176 || open>.003){
    vec2 pa = mix(pb,vec2(pb.x+(r.x+r.y)*.05,.176-(pb.y-.176)*.75+(r.y+r3)*.11),flip);
    vec3 au = curtains(pa)*aurora;
    c += mix(au*(.25+.75*skyMask)*.95, au*open*(.22+.75*glint)*exp(-depth), flip);
  }
  // Light on the water: what hangs above it, smeared downwards and broken by ripples
  if(open>.003){
    float mir = 0.;
    for(int i=0;i<6;i++){
      float f = float(i)/5.;
      vec2 q = pb-vec2((r.x+r.y+r3*.5)*.05*(.4+f),.035+f*.17);
      mir += (textureLod(maps,q,3.5).r*smoothstep(.05,.2,awakeAt(q,1.))*1.1+min(1.5,dyeAt(q,3.))*.7)*(1.-f*.75);
    }
    c += open*vec3(1.,.60,.27)*mir*.19*(.25+1.6*glint);
    float moon = exp(-sq((pb.x-.895+(r.x+r.y)*.05)/.022))*smoothstep(.18,.3,pb.y)*smoothstep(.62,.25,pb.y);
    c += open*moon*glint*vec3(.34,.36,.46);
  }
  // Observatory: a beam from the open dome
  if(isles.x>.01){
    vec2 a = vec2(.262,.105)*K, dir = normalize(vec2(.20+.10*sin(time*.13),-1.)), v = p*K-a;
    float along = dot(v,dir), across = dot(v,vec2(-dir.y,dir.x)), w = .012+along*.085;
    float dust = .55+.9*N(vec2(across*1.7+time*.01,along*.8-time*.03));
    c += vec3(.62,.80,1.)*smoothstep(0.,.03,along)*exp(-across*across/(w*w))*exp(-along*2.3)*dust*isles.x*.62;
  }
  // Signal station: rings leaving the dish
  if(isles.y>.01){
    vec2 v = (p-vec2(.746,.112))*K; float d = length(v), an = dot(v/max(d,1e-4),normalize(vec2(.75,-.66)));
    float w = fract(d*7.5-time*.42), ring = exp(-sq((w-.5)*9.));
    c += vec3(.35,.85,1.)*ring*smoothstep(.45,.95,an)*exp(-d*3.4)*smoothstep(.015,.05,d)*isles.y*.62;
  }
  light = vec4(max(vec3(0.),c),awakeAt(pb,2.));

  // Mist behind the islands
  vec2 fp = p*K;
  float w = fbm(fp*.28+vec2(time*.0045,time*.001)), w2 = fbm(fp*.5+w*.35-vec2(time*.007,0.));
  float side = smoothstep(.02,-.08,p.x)+smoothstep(.98,1.08,p.x);
  float mist = max(smoothstep(.47,.78,w2)*smoothstep(.12,.55,p.y)*.62, side*smoothstep(.1,.3,p.y)*(.35+.5*w));
  // Mist in front, thicker low down; the opening flight comes down through it
  vec2 np = (p-tilt*1.5)*K;
  float v = fbm(np*.36+vec2(-time*.008,time*.002)+3.7); vec2 at = np*.62+v*.4+vec2(time*.009,0.);
  float v2 = fbm(at), puff = fbm(at+vec2(.03,.075)); // the same mist a step towards the moon
  float near = smoothstep(.46,.82,v2)*(smoothstep(.55,1.02,p.y)*.85+.10*smoothstep(-.05,.2,p.y));
  near = max(near,smoothstep(1.15-veil*1.35,1.5-veil*1.35,v2+.35));
  air = vec4(mist,clamp(near,0.,1.),(1.+clamp((v2-puff)*1.3,-.3,.45))*(.72+.55*v2),glow);
}`,o.scene=n+`
uniform sampler2D softLight, softAir; out vec4 o;
float hash(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
vec3 stars(vec2 p, float cells, float rare){
  vec2 g = p*K*cells, id = floor(g); float h = hash(id);
  vec2 off = vec2(hash(id+3.1),hash(id+7.7))*.7+.15;
  float r = length(fract(g)-off), tw = .6+.4*sin(time*(.8+3.*hash(id+1.))+h*90.);
  float big = smoothstep(rare,1.,h);
  return step(rare,h)*(exp(-r*r*(420.-250.*big))*(.5+2.2*big)+exp(-r*r*40.)*big*.10)*tw*mix(vec3(.65,.78,1.),vec3(1.,.86,.68),hash(id+5.));
}
float seg(vec2 p, vec2 a, vec2 b, float grow){ vec2 d=b-a; float t=clamp(dot(p-a,d)/dot(d,d),0.,grow); return length(p-a-d*t); }
vec3 haze(float glow, float y, vec3 sky){
  vec3 night = mix(vec3(.12,.16,.33),vec3(.31,.24,.39),smoothstep(.45,1.,y));
  return night + vec3(1.,.62,.30)*glow*.95 + sky*.16;
}
void main(){
  vec2 p = centre+(vec2(uv.x,1.-uv.y)-.5)*view;
  vec2 pb = p+tilt*.35, pf = p-tilt+vec2(0.,sin(time*.55)*.0022);
  vec4 light = texture(softLight,uv), air = texture(softAir,uv);
  float glow = air.w; vec3 skyglow = aurora*vec3(.12,.62,.50), c = vec3(0.);

  float inside = step(0.,pf.x)*step(pf.x,1.)*step(0.,pf.y)*step(pf.y,1.);
  float away = focus.z*smoothstep(1.,1.4,length((pf-focus.xy-vec2(0.,.055)*focus.w)/(vec2(.20,.195)*focus.w)));
  vec4 f = texture(front,pf,-.7+away*2.6)*vec4(1.,1.,1.,inside), m = texture(maps,pf)*inside;
  // The water map is coarse; the detailed picture says where each strand runs.
  float strand = clamp((f.b-f.r-.16)/.30,0.,1.)*clamp((f.g-.30)/.40,0.,1.);
  m.g = mix(m.g,smoothstep(.02,.3,m.g)*strand,f.a);
  float pulse = 0.;
  if(m.g>.004){
    float fineness = max(0.,log2(1792.*texel.x));
    float s1 = textureLod(noise,vec2(m.b*3.4-time*.17,pf.x*3.1+pf.y*2.3),fineness).x, s2 = textureLod(noise,vec2(m.b*8.-time*.36,.4+pf.x*7.),fineness).x;
    pulse = smoothstep(.42,.8,s1*.6+s2*.55)*(1.+isles.y*.9);
  }

  if(f.a<.996){
    // Sky and sea
    float depth = clamp((pb.y-.17)/.83,0.,1.), above = smoothstep(.05,-.04,pb.y);
    float sharp = log2(float(textureSize(back,0).x)*texel.x)-.7;
    vec2 q0 = fold(pb);
    vec3 b0 = textureLod(back,q0,sharp).rgb; c = b0;
    if(pb.y>.175){
      vec2 r = ripple(pb,depth);
      c = textureLod(back,fold(pb+openSea(pb,b0)*vec2(r.x+r.y,(r.x-r.y)*.4)*.006*(.3+depth)),sharp).rgb;
    }
    if(above>0.){
      vec3 high = mix(vec3(.055,.085,.20),vec3(.018,.030,.095),smoothstep(0.,-.32,pb.y));
      c = mix(c,mix(textureLod(back,vec2(q0.x,.01),6.).rgb,high,smoothstep(.03,-.12,pb.y)),above);
    }
    c *= mix(mix(vec3(.62,.72,.92),vec3(1.12,1.05,1.05),smoothstep(.1,1.,light.a)),vec3(1.),above);
    c += c*vec3(1.6,1.,.55)*glow*1.5+light.rgb;
    if(pb.y<.165){
      // Stars, with a faint river of them across the open sky
      float skyMask = smoothstep(.165,.06,pb.y)*mix(smoothstep(.3,.16,lum(b0)),1.,above);
      float d0 = (pb.y+.20)-(pb.x-.35)*.34;
      float milky = exp(-d0*d0*70.)*smoothstep(.25,.75,textureLod(cloudy,pb*K*.55+.2,0.).x);
      c += skyMask*(stars(pb,46.,.90)+stars(pb+.37,95.,.90-.22*milky)*.65+vec3(.13,.15,.27)*milky*.75);
      // The observatory's constellation, drawn star by star
      if(isles.x>.01 && pb.x<.34 && pb.y<0.){
        vec2 k = pb*K; float grow = isles.x*8.5, line = 0., dots = 0.;
        vec2 st[8]; st[0]=vec2(.06,-.10); st[1]=vec2(.13,-.165); st[2]=vec2(.205,-.125); st[3]=vec2(.265,-.20);
        st[4]=vec2(.245,-.055); st[5]=vec2(.165,-.035); st[6]=vec2(.205,-.125); st[7]=vec2(.308,-.150);
        for(int i=0;i<7;i++){
          vec2 A = st[i]*K, B = st[i+1]*K; if(i==6) A = st[3]*K;
          float g = clamp(grow-float(i),0.,1.);
          if(g>0.){ float dl = seg(k,A,B,g); line = max(line,exp(-dl*dl*900000.*.55)); }
          float ds = length(k-st[i]*K); dots += g*(exp(-ds*ds*60000.)*1.6+exp(-ds*ds*3500.)*.20);
        }
        float de = length(k-st[7]*K); dots += clamp(grow-7.,0.,1.)*(exp(-de*de*60000.)*1.6+exp(-de*de*3500.)*.20);
        c += (vec3(.55,.75,1.)*line*.42+vec3(.85,.93,1.)*dots)*smoothstep(0.,.25,isles.x);
      }
      for(int i=0;i<4;i++) if(marks[i].z>.01){
        vec2 d = (pb-marks[i].xy)*K; float r = dot(d,d), tw = .85+.15*sin(time*1.7);
        vec2 arm = exp(-abs(d)*46.)*exp(-d.yx*d.yx*260000.);
        c += vec3(.80,.90,1.)*(exp(-r*26000.)*2.6+(arm.x+arm.y)*.9*tw+exp(-r*900.)*.22)*marks[i].z;
      }
    }
    c = mix(c,haze(glow,p.y,skyglow),air.x);
    c *= 1.-.30*focus.z*smoothstep(.12,.32,p.y); // the sea steps back too
  }

  if(f.a>.004){
    float a = awakeAt(pf,0.), sharp = log2(float(textureSize(front,0).x)*texel.x)+away*2.6;
    float grain = textureLod(cloudy,pf*K*1.5,max(0.,log2(2730.*texel.x))).x, edge = (grain-.28)*1.15;
    float lit = smoothstep(edge,edge+.32,a), rim = lit*(1.-lit)*4.*smoothstep(.3,.75,a);
    float l = lum(f.rgb);
    vec3 asleep = mix(vec3(l),f.rgb,.38)*vec3(.24,.33,.55);
    vec3 up = f.rgb*mix(vec3(.80,.86,1.),vec3(1.14,1.06,.98),smoothstep(.35,1.,a));
    vec3 isl = mix(asleep,up,lit)+f.rgb*vec3(1.,.66,.32)*rim*.55;
    // Sky light on upward edges
    vec2 e = max(texel*1.2,vec2(.7/1672.,.7/941.)), slope = vec2(0.);
    slope.y = lum(textureLod(front,pf+vec2(0.,e.y),sharp).rgb)-lum(textureLod(front,pf-vec2(0.,e.y),sharp).rgb);
    float crest = clamp(f.a-textureLod(front,pf-vec2(0.,.0035),sharp).a,0.,1.)+clamp(slope.y*1.5,0.,.5);
    isl += crest*(vec3(.10,.15,.28)+skyglow*1.1)*(.35+l);
    // The moving light, shading the relief of the drawing
    vec2 toL = (head-pf)*K; float d = length(toL);
    if(d<.6){
      slope.x = lum(textureLod(front,pf+vec2(e.x,0.),sharp).rgb)-lum(textureLod(front,pf-vec2(e.x,0.),sharp).rgb);
      float diff = clamp(.62-dot(slope,toL/(d+.02))*2.6,0.,1.8);
      isl += (f.rgb*.9+.03)*vec3(1.,.72,.42)*power*diff*(.62*exp(-d*d/.012)+.26*exp(-d*d/.07))*(1.25-l*.8);
    }
    isl += f.rgb*vec3(1.,.70,.38)*glow*.9;
    // Lanterns
    float flick = .86+.14*sin(time*6.+floor(pf.x*22.)*2.4)*sin(time*3.7+floor(pf.y*16.)*4.1);
    isl += vec3(1.,.55,.2)*m.r*(.10+.20*lit)*(1.15-l)*smoothstep(.05,.16,a)*flick;
    // Greenhouse: leaves everywhere answer in waves of cold light
    if(isles.w>.01){
      float r = length((pf-vec2(.785,.63))*K);
      float leaf = smoothstep(-.02,.10,f.g-f.r)*smoothstep(.07,.32,f.g)*(1.-m.g);
      float plant = max(leaf,smoothstep(.03,.12,f.g-f.b)*smoothstep(.02,-.10,f.r-f.g-.07)*exp(-r*r*60.));
      float reach = smoothstep(isles.w*1.5,isles.w*1.5-.35,r), beat = .5+.5*sin(r*16.-time*1.7+grain*5.); beat *= beat*beat;
      isl += vec3(.08,.95,.70)*plant*(.25+l*1.7)*reach*(.22+1.25*beat)*exp(-r*1.5)*isles.w*1.25;
    }
    // Flowing water
    isl += m.g*vec3(.30,.72,1.)*(.08+.85*pulse)*(.45+.6*lit);
    isl = mix(isl,mix(vec3(lum(isl)),isl,.5)*vec3(.24,.34,.58)+vec3(.020,.050,.135),away); // distance turns it blue
    c = mix(c,isl,f.a);
  }
  c += (1.-f.a)*m.g*vec3(.30,.72,1.)*pulse*.5*(1.-away*.7);

  // Rings of light from the landing and from clicks
  for(int i=0;i<4;i++) if(rings[i].w>.003){
    float r = length((p-rings[i].xy)*K)-rings[i].z;
    float band = exp(-r*r*2600.)+.45*exp(-r*r*160.)*step(r,0.);
    c += (vec3(1.,.72,.40)*(.10+c*1.5))*band*rings[i].w;
  }

  c = mix(c,haze(glow*1.15,p.y,skyglow)*air.z,air.y);

  // The light itself: silk trail and core
  float body = dyeAt(p,0.), fine = max(0.,body-dyeAt(p,2.));
  c += vec3(1.,.63,.26)*(1.-exp(-body*1.5))*.62 + vec3(1.,.86,.60)*(min(1.6,body*body*.45)+min(1.,fine*2.6));
  float hd = length((p-head)*K);
  c += power*(vec3(1.,.90,.70)*exp(-hd*hd/.00005)*2.2+vec3(1.,.62,.28)*(.0010/(hd*hd+.0022))*.45);
  o = vec4(min(vec3(900.),max(vec3(0.),c)),1.);
}`;let s=`#version 300 es
precision highp float; precision highp sampler2D;
in vec2 uv; out vec4 o; uniform sampler2D src; uniform vec2 px;
`;o.bright=s+`void main(){
  vec3 c = vec3(0.);
  for(int y=0;y<2;y++) for(int x=0;x<2;x++){ vec3 t = texture(src,uv+(vec2(x,y)-.5)*px*2.).rgb; c += t/(1.+max(t.r,max(t.g,t.b))); }
  c *= .25; c /= max(1.-max(c.r,max(c.g,c.b)),.12);
  float l = max(c.r,max(c.g,c.b)); o = vec4(c*smoothstep(.95,2.2,l),1.); }`,o.down=s+`void main(){
  o = vec4((texture(src,uv).rgb*4.+texture(src,uv-px).rgb+texture(src,uv+px).rgb
    +texture(src,uv+vec2(px.x,-px.y)).rgb+texture(src,uv+vec2(-px.x,px.y)).rgb)/8.,1.); }`,o.up=s+`void main(){
  o = vec4((texture(src,uv+vec2(-px.x*2.,0.)).rgb+texture(src,uv+vec2(px.x*2.,0.)).rgb+texture(src,uv+vec2(0.,px.y*2.)).rgb+texture(src,uv-vec2(0.,px.y*2.)).rgb
    +2.*(texture(src,uv+px).rgb+texture(src,uv-px).rgb+texture(src,uv+vec2(px.x,-px.y)).rgb+texture(src,uv+vec2(-px.x,px.y)).rgb))/12.,1.); }`,o.grade=s+`uniform sampler2D bloom; uniform float time, open; // open: how clear the window is
uniform vec4 card; uniform vec2 size; // the card's left, top, right and bottom, and the window's size
float hash(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float edge(vec2 p){ // distance to the card, whose corners are round
  vec2 d = abs(p-(card.xy+card.zw)*.5)-(card.zw-card.xy)*.5+10.;
  return length(max(d,0.))+min(max(d.x,d.y),0.)-10.;
}
void main(){
  float left = 1., shade = 0.;
  if(open>0.){
    vec2 at = vec2(uv.x,1.-uv.y)*size; float d = edge(at);
    left = 1.-open*clamp(.5-d/fwidth(at.x),0.,1.);
    if(left<=0.){ o = vec4(0.); return; }
    shade = open*(.42*exp(-max(edge(at-vec2(0.,12.)),0.)/34.)+.25*exp(-max(d,0.)/7.));
  }
  vec3 c = texture(src,uv).rgb;
  vec3 near = (texture(src,uv+vec2(px.x,0.)).rgb+texture(src,uv-vec2(px.x,0.)).rgb+texture(src,uv+vec2(0.,px.y)).rgb+texture(src,uv-vec2(0.,px.y)).rgb)*.25;
  c = max(c+clamp(c-near,-.10,.10)*.8,0.);
  c += texture(bloom,uv).rgb*.18;
  vec3 raw = c; float top = max(c.r,max(c.g,c.b)); // roll highlights off by brightness, so lamps keep their colour
  c *= mix(1.32,(1.-exp(-top*1.32))/max(top,1e-4),smoothstep(0.,.55,top));
  c = mix(c,1.-exp(-raw*1.32),.72);
  c = mix(c,c*c*(3.-2.*c),.34);
  c = mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.06);
  float v = length((uv-.5)*vec2(1.,.92)); c *= 1.-.36*smoothstep(.38,.8,v);
  c = c*(1.-shade)+(hash(gl_FragCoord.xy+fract(time))-.5)*.012;
  o = vec4(max(c,0.)*left,left);
}`;let l=!1;e.s(["default",0,function(){return(0,t.useEffect)(()=>{l||(l=!0,function(e){let t=function(){let e=[{id:"research",label:[.215,.345],heart:[.265,.2],look:[.255,.07],plate:[.235,.125],reach:[.17,.2]},{id:"contact",label:[.715,.36],heart:[.73,.21],look:[.755,.19],plate:[.755,.16],reach:[.17,.2]},{id:"projects",label:[.235,.765],heart:[.25,.61],look:[.25,.615],plate:[.25,.59],reach:[.17,.2]},{id:"experience",label:[.755,.785],heart:[.785,.62],look:[.79,.63],plate:[.785,.6],reach:[.17,.2]},{id:"about",label:[.522,.535],heart:[.522,.455],look:[.522,.45],plate:[.3,.41],reach:[.075,.075]}],t=document.documentElement,{body:a}=document,o=(e,t=document)=>[...t.querySelectorAll(e)],i=matchMedia("(max-width: 900px), (max-aspect-ratio: 1/1)"),n=matchMedia("(prefers-reduced-motion: reduce)"),s=document.querySelector("main"),l=document.querySelector(".reading"),c=document.getElementById("world"),p=document.querySelector(".view"),f=document.querySelector(".card"),d={places:e,chosen:-1,beckon:-1,aside:!1,narrow:()=>i.matches,size:[innerWidth||1440,innerHeight||900],card:null,free:{x0:0,x1:1,y0:0,y1:1},shown:1,stars:[],lanterns:[],lit:{},pointed:null,changed(){},signal(){},arrived(){},toWorld:null},m=document.getElementById("labels"),h=(e,t,a)=>{let r=document.createElement(e);return r.textContent=t,r.className=a,m.append(r),r};for(let[t,a]of e.entries()){a.part=document.getElementById(a.id),a.text=a.part.querySelector(".text"),a.link=document.querySelector(`nav a[href="#${a.id}"]`),a.el=h("a",a.link.textContent,"place"),a.el.href=`#${a.id}`,a.el.tabIndex=-1;let e=()=>{d.beckon=t,u(t)},r=()=>{d.beckon===t&&(d.beckon=-1),u(-1)};a.link.addEventListener("pointerenter",e),a.link.addEventListener("focus",e),a.link.addEventListener("pointerleave",r),a.link.addEventListener("blur",r)}let v=o(".part").map(t=>e.findIndex(e=>e.part===t));function u(t){e.forEach((e,a)=>e.el.classList.toggle("hot",t===a))}function x(e,t,a){let r=o(`[data-${t}]`);d[e]=r.map((e,o)=>{let i={at:a(o,r.length),el:h("span",e.dataset[t],"mark"),item:e,glow:0};return e.addEventListener("pointerenter",()=>{d.pointed=i}),e.addEventListener("pointerleave",()=>{d.pointed===i&&(d.pointed=null)}),i}),d.lit[e]=d[e][0]}function g(){if(!c.clientWidth||!c.clientHeight)return;let[t,a]=d.size=[c.clientWidth,c.clientHeight],r=e[d.chosen];d.card=i.matches?null:f.getBoundingClientRect(),r?i.matches?d.free={x0:0,x1:1,y0:0,y1:r.text.offsetTop/a}:d.free={x0:0,x1:d.card.left/t,y0:50/a,y1:1}:d.free={x0:0,x1:1,y0:0,y1:1}}function b(t){return t!==d.chosen&&(e[d.chosen]?.link.removeAttribute("aria-current"),e[t]?.link.setAttribute("aria-current","true"),d.chosen=t,d.beckon=-1,d.pointed=null,u(-1),g(),!0)}x("stars","star",e=>[[.13,-.165],[.205,-.125],[.308,-.15],[.265,-.2]][e%4]),x("lanterns","lantern",(e,t)=>{let a=t>1?e/(t-1)*2-1:0;return[.25+Math.min(.135,.035*t)*a,.42+.012*t*a*a/2]});let y=0,w=0;function E(e,t=!1){clearTimeout(w),e!==d.aside&&(d.aside=e,y=performance.now()+1600,a.classList.toggle("wide",e),a.classList.toggle("opening",e&&!t),l.inert=e&&t,p.textContent=e?"Back to the page":"See all the islands",setTimeout(L,1650),L())}p.addEventListener("click",()=>E(!d.aside,!0));let T=e=>{d.aside&&(a.classList.contains("opening")||performance.now()>y-700)&&Math.abs(e.deltaY??9)>3&&E(!1)};addEventListener("wheel",T,{passive:!0}),addEventListener("touchmove",T,{passive:!0}),addEventListener("keydown",e=>{let t=a.classList.contains("opening")?["Tab","Escape","ArrowDown","PageDown","End"," "]:["Escape","ArrowDown","PageDown"];d.aside&&t.includes(e.key)&&E(!1)});let A=!1,M=0,R=performance.now()+1500;function L(){let r=innerHeight,o=e=>e.getBoundingClientRect().top,n=i.matches?.62*r:Math.min(.36*r,120+1.5*scrollY),s=scrollY-M;if(Math.abs(s)>6){let e=s>0&&performance.now()>R&&scrollY>40&&scrollY+r<t.scrollHeight-80;a.classList.toggle("away",e),M=scrollY}if(A)return;let l=Math.min(n,i.matches?90:140),c=b(d.aside?-1:v.findLast(t=>o(i.matches?e[t].part:e[t].text)<=n)??v[0]);for(let e of["stars","lanterns"]){let t=d[e].findLast(({item:e})=>o(e)<=l)||d[e][0];t!==d.lit[e]&&(d.lit[e]=t,c=!0)}let p=i.matches&&e.some(({text:e})=>{let t=e.getBoundingClientRect();return t.top<=0&&t.bottom>=r});d.shown=d.aside||performance.now()<y||!i.matches?1:.68*!p,c&&d.changed()}function k(t){let r=t.length>1?document.getElementById(t.slice(1)):a,o=d.aside;if(!r)return;let i=e=>{r===a?scrollTo({top:0,behavior:e}):r.scrollIntoView({behavior:e});let t=r.querySelector("h1, h2, h3");t.tabIndex=-1,t.focus({preventScroll:!0})};try{history.pushState(null,"",t.length>1?t:location.pathname+location.search)}catch{}let l=r===a?scrollY:Math.abs(r.getBoundingClientRect().top);return(R=performance.now()+1200,o)?(E(!1),i("instant"),M=scrollY,L()):n.matches?i("instant"):l<1.3*innerHeight?i("smooth"):void(A=!0,s.classList.add("leaving"),b(e.findIndex(e=>e.part.contains(r)))&&d.changed(),setTimeout(()=>{i("instant"),s.classList.remove("leaving"),A=!1,L()},260))}addEventListener("scroll",L,{passive:!0}),document.addEventListener("click",e=>{let t=e.target.closest?.('a[href^="#"]');!t||e.metaKey||e.ctrlKey||e.shiftKey||(e.preventDefault(),k(t.getAttribute("href")))});let _=()=>{let e=location.hash.slice(1);Object.hasOwn(r,e)&&document.getElementById(r[e]).scrollIntoView({behavior:"instant"})};addEventListener("hashchange",_),addEventListener("popstate",()=>E(!1));let F=()=>{for(let{el:e}of(g(),[...d.stars,...d.lanterns]))e.inset=e.offsetWidth/2+8;L()};for(let e of(addEventListener("resize",F),document.fonts?.ready.then(F),o("#contact li a")))e.addEventListener("pointerenter",()=>d.signal());let S=e=>d.toWorld([e.clientX/d.size[0],e.clientY/d.size[1]]);function D(t){let a=e[d.chosen]?.id,r="projects"===a?d.lanterns:"research"===a?d.stars:[],[o,i]=S(t);return r.find(({now:e,at:t})=>{let[a,r]=e||t;return 1>Math.hypot((o-a)/.032,(i-r)/.05)})||null}function P(t){let[a,r]=S(t),o=-1,i=1;return e.forEach(({heart:e,reach:t},n)=>{let s=Math.hypot((a-e[0])/t[0],(r-e[1])/t[1]);s<i&&(o=n,i=s)}),o}let z=({target:e,clientX:r,clientY:o})=>(e===a||e===t||e===c||e.classList?.contains("sky"))&&(!!d.aside||!d.card||!(r>d.card.left)||!(r<d.card.right)||!(o>d.card.top)||!(o<d.card.bottom));addEventListener("click",t=>{if(!z(t)||!d.toWorld||!a.classList.contains("landed"))return;let r=D(t),o=P(t);r?k(`#${r.item.id}`):o>=0&&o!==d.chosen?k(`#${e[o].id}`):E(!d.aside,!0)}),addEventListener("pointermove",e=>{if("touch"===e.pointerType||!d.toWorld)return;let t=z(e),r=t?P(e):-1,o=t?D(e):null;t&&(d.pointed=o),a.classList.toggle("over",!!o||r>=0&&r!==d.chosen),t&&d.chosen<0&&u(r)}),d.put=(e,t,a,r,o,i=0)=>{let[n,s]=d.size,l=d.aside||!d.card?n:d.card.left,c=((t-r[0])/o[0]+.5)*n;e.style.transform=`translate(${i?Math.max(i,Math.min(l-i,c)):c}px,${((a-r[1])/o[1]+.5)*s}px) translate(-50%,${i?"-.625em":"-50%"})`},d.onScene=z,_();let B=performance.getEntriesByType("navigation")[0]?.type==="back_forward";return!location.hash&&scrollY<10&&!B&&!n.matches&&(E(!0),w=setTimeout(()=>E(!1),Math.max(800,3400-performance.now())),d.arrived=()=>{a.classList.contains("opening")&&(clearTimeout(w),w=setTimeout(()=>E(!1),600))}),t.classList.add("js"),F(),d}(),a=1672/941,i=[.522,.468],n=[.897,.065],s=([e,t])=>[(e+.1)/1.2,(t+.35)/1.4],l=document.getElementById("world"),{places:c}=t,p=matchMedia("(prefers-reduced-motion: reduce)").matches;function f(e){let r=t.size[0]/t.size[1],o=1.29,i=1.29*r/a;return i>1.13&&(o=(i=1.13)*a/r),[i/e,o/e]}function d(){for(let{el:a}of(document.body.classList.add("landed","flat"),t.arrived(),l.parentNode.style.backgroundImage=`url(${e}front.webp),url(${e}back.webp)`,l.style.opacity=0,[...t.stars,...t.lanterns]))a.style.opacity=0;let r=()=>{let e=t.size[0]/t.size[1];return e>a?[1,a/e]:[e/a,1]},o=()=>{document.body.classList.contains("flat")&&c.forEach(e=>t.put(e.el,...e.label,[.5,.5],r()))};t.toWorld=([e,t])=>{let a=r();return[.5+(e-.5)*a[0],.5+(t-.5)*a[1]]},o(),addEventListener("resize",o)}let m=l.getContext("webgl2",{antialias:!1,powerPreference:"high-performance"}),h=null,v=0;function u(){let e=h=new AbortController;if(!m?.getExtension("EXT_color_buffer_float"))return d();x(e.signal).catch(t=>{e.signal.aborted||(console.error(t),d())})}async function x(r){let d=async(e,t)=>{let a=await fetch(e);if(!a.ok)throw Error(`${e}: ${a.status}`);return createImageBitmap(await a.blob(),{premultiplyAlpha:t,colorSpaceConversion:"none"})},h=await Promise.all(["back.webp","front.webp","maps.png"].map(t=>d(e+t,"none")));function u(e,t){let a=m.createProgram();for(let[r,o]of[[m.VERTEX_SHADER,e],[m.FRAGMENT_SHADER,t]]){let e=m.createShader(r);if(m.shaderSource(e,o),m.compileShader(e),!m.getShaderParameter(e,m.COMPILE_STATUS))throw Error(m.getShaderInfoLog(e));m.attachShader(a,e)}if(m.bindAttribLocation(a,0,"a"),m.bindAttribLocation(a,1,"b"),m.linkProgram(a),!m.getProgramParameter(a,m.LINK_STATUS))throw Error(m.getProgramInfoLog(a));let r={};for(let e=0;e<m.getProgramParameter(a,m.ACTIVE_UNIFORMS);e++){let t=m.getActiveUniform(a,e);r[t.name.replace("[0]","")]=[m.getUniformLocation(a,t.name),t.type]}return{p:a,u:r}}let x={};for(let e of["splat","advect","curl","divergence","pressure","project","wake","sparks","cloudy","soft","scene","bright","down","up","grade"])x[e]=u(o.vert,o[e]);function g(e,t,a,r,o,i,{filter:n=m.LINEAR,wrap:s=m.CLAMP_TO_EDGE,mips:l=!1}={}){let c=m.createTexture();return m.bindTexture(m.TEXTURE_2D,c),i instanceof ImageBitmap?m.texImage2D(m.TEXTURE_2D,0,a,r,o,i):m.texImage2D(m.TEXTURE_2D,0,a,e,t,0,r,o,i),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,l?m.LINEAR_MIPMAP_LINEAR:n),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MAG_FILTER,n),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_S,s),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_WRAP_T,s),l&&m.generateMipmap(m.TEXTURE_2D),c}function b(e,t,a={},r=m.RGBA16F,o=m.HALF_FLOAT,i=null){let n=()=>{let n=g(e,t,r,{[m.R16F]:m.RED,[m.RG16F]:m.RG}[r]??m.RGBA,o,i,a),s=m.createFramebuffer();return m.bindFramebuffer(m.FRAMEBUFFER,s),m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0,m.TEXTURE_2D,n,0),{tex:n,fb:s}},s={w:e,h:t,mips:a.mips,a:n(),b:n()};return s.swap=()=>{[s.a,s.b]=[s.b,s.a]},s}x.points=u(o.pointVert,o.pointFrag),x.lanterns=u(o.lanternVert,o.lanternFrag);let[y,w,E]=h.map(e=>g(0,0,m.RGBA,m.RGBA,m.UNSIGNED_BYTE,e,{mips:!0})),T=new Uint8Array(262144);{let e=7,t=()=>(e=16807*e%0x7fffffff)/0x7fffffff,a=new Float32Array(65536);for(let[e,r]of[[8,.5],[16,.27],[32,.15],[64,.08]]){let o=Float32Array.from({length:e*e},t),i=e=>e*e*(3-2*e);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let s=n/256*e,l=t/256*e,c=0|s,p=0|l,f=i(s-c),d=i(l-p),m=(t,a)=>o[a%e*e+t%e];a[256*t+n]+=r*((m(c,p)*(1-f)+m(c+1,p)*f)*(1-d)+(m(c,p+1)*(1-f)+m(c+1,p+1)*f)*d)}}a.forEach((e,t)=>{T[4*t]=Math.max(0,Math.min(255,((e-.5)*1.5+.5)*255))})}let A=g(256,256,m.RGBA,m.RGBA,m.UNSIGNED_BYTE,T,{wrap:m.REPEAT,mips:!0}),M=innerWidth<700&&matchMedia("(pointer: coarse)").matches,R=b(224,147,{},m.RG16F),L=b(224,147,{},m.R16F),k=b(224,147,{},m.R16F),_=M?b(768,504,{mips:!0},m.R16F):b(1024,672,{mips:!0},m.R16F),F=b(448,294,{mips:!0},m.R16F),S=b(1024,1024,{mips:!0,wrap:m.REPEAT},m.R16F),D=M?24:48,P=Float32Array.from({length:64*D*4},()=>Math.random()),z=b(64,D,{filter:m.NEAREST},m.RGBA32F,m.FLOAT,P),B=m.createVertexArray(),U=m.createVertexArray(),I=m.createVertexArray(),C=M?20:44,N=new Float32Array((C+12)*6),O=m.createBuffer();function X(e,t){m.useProgram(e.p);let a=0;for(let[r,o]of Object.entries(t)){if(!e.u[r])continue;let[t,i]=e.u[r];i===m.SAMPLER_2D?(m.activeTexture(m.TEXTURE0+a),m.bindTexture(m.TEXTURE_2D,o),m.uniform1i(t,a++)):i===m.FLOAT?m.uniform1f(t,o):i===m.FLOAT_VEC2?m.uniform2f(t,...o):m.uniform4fv(t,o)}}function K(e,t,a){X(e,a),m.bindFramebuffer(m.FRAMEBUFFER,t.b.fb),m.viewport(0,0,t.w,t.h),m.drawArrays(m.TRIANGLES,0,3),t.swap()}function q(e){m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,e.a.tex),m.generateMipmap(m.TEXTURE_2D)}m.bindVertexArray(I),m.bindBuffer(m.ARRAY_BUFFER,O),m.bufferData(m.ARRAY_BUFFER,N.byteLength,m.DYNAMIC_DRAW),m.enableVertexAttribArray(0),m.vertexAttribPointer(0,4,m.FLOAT,!1,24,0),m.enableVertexAttribArray(1),m.vertexAttribPointer(1,2,m.FLOAT,!1,24,16),m.bindVertexArray(B),m.bindBuffer(m.ARRAY_BUFFER,m.createBuffer()),m.bufferData(m.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),m.STATIC_DRAW),m.enableVertexAttribArray(0),m.vertexAttribPointer(0,2,m.FLOAT,!1,0,0),m.bindVertexArray(B),K(x.cloudy,S,{noise:A}),q(S);let G=[...n],V=[...n],j={c:[.5,.1],z:1.5,tilt:[0,0]},W=[0,0,0,0],Y=[.5,.5,0,1],$=[],H=Array.from({length:4},()=>({at:[0,0],born:-99,strength:0})),Z=0,J=(e,t)=>{H[Z++%4]={at:[...e],born:ee,strength:t}},Q=0,ee=0,et=0,ea=0,er=0,eo=0,ei=!1,en=!1,es=[.5,.5],el=null,ec=-99,ep=f(1),ef=()=>Math.min(2,Math.max(M?1:1.5,devicePixelRatio||1)),ed=+!t.aside,em=!0,eh=1,ev=t.chosen>=0||document.body.classList.contains("landed"),eu=null,ex=null,eg=[],eb=({fb:e,tex:t})=>{m.deleteFramebuffer(e),t.forEach(e=>m.deleteTexture(e))};function ey(e,t,a,r,o,i=1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t));let n=Array.from({length:i},()=>g(e,t,a,r,o,null)),s=m.createFramebuffer();return m.bindFramebuffer(m.FRAMEBUFFER,s),n.forEach((e,t)=>m.framebufferTexture2D(m.FRAMEBUFFER,m.COLOR_ATTACHMENT0+t,m.TEXTURE_2D,e,0)),m.drawBuffers(n.map((e,t)=>m.COLOR_ATTACHMENT0+t)),{w:e,h:t,tex:n,fb:s}}function ew(){eu&&[eu,ex,...eg].forEach(eb);let e=l.width*eh,t=l.height*eh,a=[m.R11F_G11F_B10F,m.RGB,m.HALF_FLOAT];eu=ey(e,t,...a),ex=ey(.4*e,.4*t,m.RGBA16F,m.RGBA,m.HALF_FLOAT,2),eg=[];for(let r=4;eg.length<5&&Math.min(e,t)/r>6;r*=2)eg.push(ey(e/r,t/r,...a))}function eE(){let[e,a]=t.size.map(e=>Math.max(1,Math.round(e*ef())));eu&&l.width===e&&l.height===a||(l.width=e,l.height=a,em=!0,ew())}addEventListener("resize",eE,{signal:r}),eE();let eT=([e,t])=>[j.c[0]+(e-.5)*ep[0],j.c[1]+(t-.5)*ep[1]],eA=e=>{if(!t.onScene(e)&&!e.target.closest?.("#labels")){ec=-99;return}el=[e.clientX/t.size[0],e.clientY/t.size[1]],ec=ee};function eM(e,t,a,r,o){K(x.splat,e,{src:e.a.tex,from:s(t),to:s(a),amount:r,radius:o/1.4})}function eR(e){ee+=e,Q+=e,V[0]=G[0],V[1]=G[1],function(e){let a=7,r;if(et=Math.min(1,ee/.8),ee<2.3){let e=Math.min(1,Math.max(0,(ee-.5)/(2.3-.5))),t=e*e*(3-2*e);G[0]=n[0]+(i[0]-n[0])*t,G[1]=n[1]+(i[1]-n[1])*t-.1*Math.sin(Math.PI*t)+.05*Math.sin(9*t)*(1-t);return}let{chosen:o,beckon:s}=t;if(s>=0&&o<0){let[e,t]=c[s].heart,o=2.2*ee;r=[e+.025*Math.cos(o),t+.03*Math.sin(o)],a=3.4}else if(o>=0&&ee-ec>1.2){let[e,t]=c[o].heart,i=1.1*ee;r=[e+.055*Math.cos(i),t+.06*Math.sin(i)],a=2.6}else if(el&&ee-ec<4)r=eT(el),a=11;else{var l;r=[.51+.3*Math.sin(.42*(l=ee-2.3))+.03*Math.sin(1.7*l),.47+.23*Math.sin(.84*l+.35)+.025*Math.cos(2.1*l)],a=1.5}let p=1-Math.exp(-e*a);G[0]+=(r[0]-G[0])*p,G[1]+=(r[1]-G[1])*p}(e);let r=(G[0]-V[0])*a/1.4/e,o=(G[1]-V[1])/1.4/e,l=Math.hypot(r,o),p=.075*Math.min(1,1.2/(l+.001)),d=.55*Math.sin(8*ee);m.bindVertexArray(B),m.disable(m.BLEND);let h=[1/R.w,1/R.h];if(eM(R,V,G,[(r-o*d)*p,(o+r*d)*p,0,0],.035),eM(_,V,G,[et*e*(3+20*Math.min(l,1.6)),0,0,0],.0085+.003*Math.min(l,1.5)),!ei&&ee>=2.3){ei=!0,J(i,1.2),document.body.classList.add("landed"),t.arrived();for(let e=0;e<10;e++){let t=e/10*Math.PI*2,r=Math.cos(t),o=Math.sin(t),n=[i[0]+.03*r/a,i[1]+.02*o];eM(R,n,n,[1.1*r,.8*o,0,0],.022),eM(_,n,n,[.9,0,0,0],.012)}}K(x.curl,R,{vel:R.a.tex,px:h,dt:e}),K(x.divergence,k,{vel:R.a.tex,px:h});for(let e=0;e<10;e++)K(x.pressure,L,{prs:L.a.tex,div:k.a.tex,px:h});K(x.project,R,{vel:R.a.tex,prs:L.a.tex,px:h}),K(x.advect,R,{vel:R.a.tex,src:R.a.tex,dt:e,fade:Math.exp(-(.75*e))}),K(x.advect,_,{vel:R.a.tex,src:_.a.tex,dt:e,fade:Math.exp(-(.8*e))}),q(_);let v=ei?(ee-2.3)*.3/1.4:0;K(x.wake,F,{src:F.a.tex,dye:_.a.tex,head:s(G),waveAt:s(i),dt:e,wave:v,power:et,floorLevel:ei&&(ev||ee>5.3)?.17+.75*er:0,homes:W.flatMap((e,t)=>[...s(c[t].heart),ei?.92*e:0,0])}),q(F),K(x.sparks,z,{src:z.a.tex,vel:R.a.tex,dye:_.a.tex,head:s(G),dt:e,time:Q,power:et}),W.forEach((r,o)=>{let[n,s]=c[o].heart,l=Math.hypot((G[0]-n)*a,G[1]-s),p=ei&&ee<7.8&&(ee-2.3)*.3>Math.hypot((i[0]-n)*a,i[1]-s)||t.chosen===o||ei&&c[t.chosen]?.id==="about"||ee>4.3&&t.chosen<0||ei&&t.beckon===o||ei&&l<.24;W[o]+=p?(1-W[o])*(1-Math.exp(-(.9*e))):-W[o]*(1-Math.exp(-(.11*e)))}),er=Math.min(1,W.reduce((e,t)=>e*Math.min(1,1.7*t),1)),ea+=((ei?.75+.36*er:.16)-ea)*(1-Math.exp(-(.55*e)));let u=2===t.chosen&&ei;if(u!==en&&(en=u)&&t.lanterns.forEach((e,t)=>{e.ship&&$.splice($.indexOf(e.ship),1),$.push(e.ship={x:.23+.02*t,y:.68,size:1.45,age:-(.22*t),way:1.9*t,drift:(t-1.5)*.003,lantern:e,bright:1,fade:1})}),eo-=e,W[2]>.35&&!en&&eo<=0&&$.length<C){let e=.45+Math.random()**2*1.05;$.push({x:.2+.13*Math.random(),y:.66+.04*Math.random(),size:e,age:0,way:6.3*Math.random(),drift:(Math.random()-.25)*.01,bright:1,fade:1}),eo=.16+.34*Math.random()}for(let a=$.length-1;a>=0;a--){let r=$[a];if(r.age+=e,r.lantern&&en){if(r.age<0)continue;let[a,o]=r.lantern.at,i=1-Math.exp(-(1.5*e));r.x+=(a+.004*Math.sin(.45*ee+r.way)-r.x)*i,r.y+=(o+.008*Math.sin(.7*ee+2*r.way)-r.y)*i;let n=r.lantern===(t.pointed||t.lit.lanterns),s=1-Math.exp(-(5*e));r.bright+=((n?1.1:.42)-r.bright)*s,r.size+=((n?1.75:1.35)-r.size)*s,r.lantern.now=[r.x,r.y];continue}r.bright+=(1-r.bright)*(1-Math.exp(-(2*e))),r.fade+=(!en-r.fade)*(1-Math.exp(-(2*e))),r.y-=e*(.018+.03*r.size)*Math.min(1,.25+.35*r.age),r.x+=e*(r.drift*Math.min(1,.2*r.age)+.004*Math.sin(.5*ee+r.way)),r.y<-.42&&($.splice(a,1),r.lantern&&(r.lantern.ship=null))}let g=c[t.chosen];if(g)for(let t of[0,1])Y[t]+=(g.heart[t]-Y[t])*(Y[2]<.02?1:1-Math.exp(-(2.4*e)));for(let a of(g&&(Y[3]+=(("about"===g.id?2.6:1)-Y[3])*(1-Math.exp(-(2.4*e)))),Y[2]+=(!!g-Y[2])*(1-Math.exp(-(2*e))),t.stars)){let r=0===t.chosen?W[0]*(a===(t.pointed||t.lit.stars)?1.1:.3):0;a.glow+=(r-a.glow)*(1-Math.exp(-(3*e)))}let b=1-Math.exp(-e*(ee<3.3?1.25:2.1)),y=c[t.chosen],{free:w}=t,E=y&&!t.narrow(),T=E&&y.plate||y?.look,A=1;if(E||y&&"about"!==y.id){let[e,t]=f(1),a=Math.hypot(j.c[0]-es[0],j.c[1]-es[1]),[r,o]=E?"about"===y.id?[.56,.88]:[.46,.62]:[.4,.5];A=1+((A=Math.max(E?.5:1,Math.min(1.85,(w.x1-w.x0)*e/r,(w.y1-w.y0)*t/o)))-1)*(1-Math.min(.6,1.2*a))}j.z+=(A-j.z)*b,ep=f(j.z);let M=[[-.065,1.065+(1-w.x1)*ep[0]],[-.32,1.01+(1-w.y1)*ep[1]]],S=ep.map((e,t)=>[M[t][0]+e/2,M[t][1]-e/2]),D=[.5+Math.max(-1,Math.min(1,(G[0]-.5)/.34))*Math.max(0,S[0][1]-.5),1];for(let e of(y?D=[T[0]-((w.x0+w.x1)/2-.5)*ep[0],T[1]-((w.y0+w.y1)/2-.5)*ep[1]]:ee<3.3&&t.size[0]<t.size[1]&&(D[0]=i[0]),es=D,[0,1])){let[t,a]=S[e],r=t>a?(t+a)/2:Math.max(t,Math.min(a,D[e]));j.c[e]+=(r-j.c[e])*b,j.tilt[e]+=((G[e]-.5)*[.014,.012][e]-j.tilt[e])*b}}function eL(e){m.bindFramebuffer(m.FRAMEBUFFER,e?e.fb:null),m.viewport(0,0,e?e.w:l.width,e?e.h:l.height)}function ek(e,t,a,r){X(e,{src:a.tex[0],px:[1/a.w,1/a.h],...r}),eL(t),m.drawArrays(m.TRIANGLES,0,3)}function e_(e){ed=t.aside||!t.card?Math.max(-.3,ed-e/.5):Math.min(1,ed+e/.9)}function eF(){em=!1;let e={centre:j.c,view:ep,time:Q},a={...e,back:y,front:w,maps:E,noise:A,cloudy:S.a.tex,dye:_.a.tex,awake:F.a.tex,tilt:j.tilt,head:G,power:et,aurora:ea,isles:W,focus:Y,marks:[0,1,2,3].flatMap(e=>{let a=t.stars[e];return a?[...a.at,a.glow,0]:[0,0,0,0]}),texel:[ep[0]/eu.w,ep[1]/eu.h],veil:p?0:Math.max(0,1-ee/2.6),rings:H.flatMap(e=>{let t=ee-e.born;return[e.at[0],e.at[1],.34*t,e.strength*Math.exp(-(1.15*t))]})},{card:r}=t,[o,i]=t.size,n=[[0,0,1,t.shown]];if(r&&1===ed){let e=(r.left+24)/o,t=(r.right-24)/o,a=(r.top+24)/i,s=(r.bottom-24)/i;n.splice(0,1,[0,0,e,1],[t,0,1,1],[e,0,t,a],[e,s,t,1])}let s=e=>{for(let[t,a,r,o]of(eL(e),m.clear(m.COLOR_BUFFER_BIT),m.enable(m.SCISSOR_TEST),n)){let[i,n,s,l]=[t*e.w,r*e.w,(1-o)*e.h,(1-a)*e.h].map(Math.round);m.scissor(i,s,Math.max(0,n-i),Math.max(0,l-s)),m.drawArrays(m.TRIANGLES,0,3)}m.disable(m.SCISSOR_TEST)};m.bindVertexArray(B),m.disable(m.BLEND),X(x.soft,a),s(ex),X(x.scene,{...a,softLight:ex.tex[0],softAir:ex.tex[1]}),s(eu),m.enable(m.BLEND),$.length&&($.sort((e,t)=>e.size-t.size).forEach((e,t)=>N.set([e.x+1.3*j.tilt[0],e.y+1.3*j.tilt[1],e.size,Math.max(0,Math.min(1,.8*e.age))*Math.min(1,(e.y+.42)*6)*e.fade,e.bright,e.way/6.3%1],6*t)),m.bindVertexArray(I),m.bindBuffer(m.ARRAY_BUFFER,O),m.bufferSubData(m.ARRAY_BUFFER,0,N),m.blendFunc(m.ONE,m.ONE_MINUS_SRC_ALPHA),X(x.lanterns,{...e,size:eu.h/ep[1]*.085}),m.drawArrays(m.POINTS,0,$.length)),m.bindVertexArray(U),m.blendFunc(m.ONE,m.ONE),X(x.points,{...e,src:z.a.tex,awake:F.a.tex,size:eu.h/420}),m.drawArrays(m.POINTS,0,64*D),m.bindVertexArray(B),m.disable(m.BLEND),ek(x.bright,eg[0],eu);for(let e=1;e<eg.length;e++)ek(x.down,eg[e],eg[e-1]);m.enable(m.BLEND),m.blendFunc(m.ONE,m.ONE);for(let e=eg.length-1;e>0;e--)ek(x.up,eg[e-1],eg[e]);m.disable(m.BLEND);let l=r?Math.max(0,ed):0;ek(x.grade,null,eu,{bloom:eg[0].tex[0],time:Q,size:t.size,open:l*l*(3-2*l),card:r?[r.left,r.top,r.right,r.bottom]:[0,0,0,0]});let f=[j.c[0]-j.tilt[0],j.c[1]-j.tilt[1]];for(let{el:e,label:a}of c)t.put(e,...a,f,ep);for(let{el:e,ship:a}of t.lanterns)e.style.opacity=en&&a?Math.max(0,Math.min(1,a.age-1.2))*Math.max(0,2.5*a.bright-1.5):0,en&&a&&t.put(e,a.x,a.y+.052,f,ep,e.inset);let d=[j.c[0]+.35*j.tilt[0],j.c[1]+.35*j.tilt[1]];for(let{el:e,at:a,glow:r}of t.stars)e.style.opacity=Math.max(0,Math.min(1,1.7*r-.7)),r>.3&&t.put(e,a[0],a[1]+.034,d,ep,e.inset)}t.toWorld=eT,t.signal=()=>J([.746,.112],.5),addEventListener("pointermove",eA,{signal:r}),addEventListener("pointerdown",e=>{eA(e),ei&&t.onScene(e)&&J(eT(el),.8)},{signal:r}),document.addEventListener("pointerleave",()=>{ec=-99},{signal:r});let eS=()=>new Promise(e=>setTimeout(e,12)),eD=async(t,a)=>{let o=await d(e+t,"none"),{width:i,height:n}=o,s=m.createTexture(),l=p?n:192;for(let e of(m.bindTexture(m.TEXTURE_2D,s),m.texStorage2D(m.TEXTURE_2D,Math.floor(Math.log2(Math.max(i,n)))+1,m.RGBA8,i,n),m.texParameteri(m.TEXTURE_2D,m.TEXTURE_MIN_FILTER,m.LINEAR_MIPMAP_LINEAR),[m.TEXTURE_WRAP_S,m.TEXTURE_WRAP_T]))m.texParameteri(m.TEXTURE_2D,e,m.CLAMP_TO_EDGE);for(let e=0;e<n;e+=l){if(r.aborted)return;m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,s),m.pixelStorei(m.UNPACK_SKIP_ROWS,e),m.texSubImage2D(m.TEXTURE_2D,0,0,e,i,Math.min(l,n-e),m.RGBA,m.UNSIGNED_BYTE,o),m.pixelStorei(m.UNPACK_SKIP_ROWS,0),await eS()}m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,s),m.generateMipmap(m.TEXTURE_2D),await eS(),!r.aborted&&(m.deleteTexture(a(s)),o.close(),eB=Math.max(eB,performance.now()+300),p&&eF())};Promise.all([eD(m.getParameter(m.MAX_TEXTURE_SIZE)>=8192&&!M&&!v?"front-3x.webp":"front-2x.webp",e=>{let t=w;return w=e,t}),eD("back-2x.webp",e=>{let t=y;return y=e,t})]).then(()=>{window.nightLight.detailed=!0}).catch(e=>console.warn("Keeping the smaller pictures.",e));let eP=0,ez=1/60,eB=performance.now()+1200,eU=[],eI=0,eC=2,eN=!1,eO=0,eX=!0,eK=null,eq=0,eG=0;addEventListener("keydown",e=>{if("f"===e.key.toLowerCase()&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(eK){eK.remove(),eK=null;return}(eK=document.createElement("div")).className="meter",eK.textContent="…",document.body.append(eK),eq=0,eG=performance.now()}},{signal:r});let eV=!1,ej=0,eW=-1;if(window.nightLight={paused:!1,advance(e,t,a){for(let a=0;a<e;a+=1/30)t&&(el=t(a/e),ec=ee),eR(1/30),e_(1/30);a||eF()}},ev){for(let{fb:e}of(W.fill(1),er=1,ea=1.1,m.clearColor(.92,0,0,1),[F.a,F.b]))m.bindFramebuffer(m.FRAMEBUFFER,e),m.clear(m.COLOR_BUFFER_BIT);m.clearColor(0,0,0,0),ee=2.29,G[0]=i[0],G[1]=i[1],j.c=[.5,.45],j.z=1}if(p){window.nightLight.paused=!0,ee=2.29,G[0]=i[0],G[1]=i[1];let e=()=>{for(let e=0;e<90;e++)eR(1/30),e_(1/30);eF()};e(),addEventListener("resize",()=>{eR(1/30),eF()},{signal:r}),t.changed=e}else requestAnimationFrame(e=>{eP=e,function e(a){if(r.aborted)return;window.nightLight.paused||requestAnimationFrame(e),t.chosen!==eW&&(eW=t.chosen,ej=a+5e3);let o=eW>=0&&a>ej&&ee-ec>3;if(o!==eV&&(eV=o,eU=[],eB=a+300),!t.shown){eB=a+300;return}if(eV&&a-eP<30&&!em)return;let i=(a-eP)/1e3;eP=a,i<.25&&(ez+=(Math.min(i,.05)-ez)*.2),eR(Math.max(1/240,ez)),e_(i),eF(),eV||function(e,t){if(!eX||e<eB||t>.25){eU=[];return}if(40>eU.push(t))return;let a=eU.filter(e=>e>1/48).length/40,r=eU.sort((e,t)=>e-t)[20],o=Math.max(.5,1/ef());if(eU=[],a>.2)if(eI=0,eN&&(eC--,eN=!1),1===eh&&(eO=r),eh>o)eh=Math.max(o,.84*eh);else{if(!eO||!(r>.9*eO))return;eh=1,eX=!1}else{if(++eI>=3&&(eN=!1),a>.05||1===eh||!eC||eI<8)return;eh=Math.min(1,eh/.84),eI=0,eN=!0}eB=e+250,ew()}(a,i),eq++,a-eG<500||(eK&&(eK.textContent=`${Math.round(1e3*eq/(a-eG))} fps \xb7 ${eu.w}\xd7${eu.h} \xb7 ${Math.round(100*eh)}%${eV?" · reading":""}`),eq=0,eG=a)}(e)});document.body.classList.remove("flat"),l.style.opacity=l.parentNode.style.backgroundImage="",document.body.classList.add("live")}u(),l.addEventListener("webglcontextlost",e=>{e.preventDefault(),v++,h.abort(),document.body.classList.remove("live"),d()}),l.addEventListener("webglcontextrestored",()=>{v<4&&u()})}((0,a.sitePath)("/night-light/")))},[]),null}],83289)}]);