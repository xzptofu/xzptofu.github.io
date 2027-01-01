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
}`;let l=!1;e.s(["default",0,function(){return(0,t.useEffect)(()=>{l||(l=!0,function(){let e=matchMedia("(prefers-reduced-motion: reduce)").matches;for(let t of document.querySelectorAll(".film")){let a=t.querySelector("video"),r=t.querySelector("button"),o=!e,i=()=>a.play().catch(()=>{}),n=()=>{t.classList.toggle("playing",!a.paused),r.setAttribute("aria-label",a.paused?"Play the video":"Pause the video")},s=()=>{(o=a.paused)?i():a.pause()};a.muted=!0,a.controls=!1,r.hidden=!1,a.addEventListener("play",n),a.addEventListener("pause",n),n(),r.addEventListener("click",s),a.addEventListener("click",s),new IntersectionObserver(([{isIntersecting:e}])=>{e?o&&i():a.pause()},{threshold:.3}).observe(a)}}(),function(e){let t=function(){let e=[{id:"research",label:[.215,.345],heart:[.265,.2],look:[.255,.07],plate:[.235,.125],reach:[.17,.2]},{id:"contact",label:[.715,.36],heart:[.73,.21],look:[.755,.19],plate:[.755,.16],reach:[.17,.2]},{id:"projects",label:[.235,.765],heart:[.25,.61],look:[.25,.615],plate:[.25,.59],reach:[.17,.2]},{id:"experience",label:[.755,.785],heart:[.785,.62],look:[.79,.63],plate:[.785,.6],reach:[.17,.2]},{id:"about",label:[.522,.535],heart:[.522,.455],look:[.522,.45],plate:[.3,.41],reach:[.075,.075]}],t=document.documentElement,{body:a}=document,o=(e,t=document)=>[...t.querySelectorAll(e)],i=matchMedia("(max-width: 900px), (max-aspect-ratio: 1/1)"),n=matchMedia("(prefers-reduced-motion: reduce)"),s=document.querySelector("main"),l=document.querySelector(".reading"),c=document.getElementById("world"),p=document.querySelector(".view"),f=document.querySelector(".card"),d=0,h=!1,m={places:e,chosen:-1,beckon:-1,aside:!1,narrow:()=>i.matches,size:[innerWidth||1440,innerHeight||900],card:null,shown:1,foot:0,pan:null,scrolling:!1,missing:-1,stars:[],lanterns:[],lit:{},pointed:null,changed(){},signal(){},arrived(){},cut(){},keep(){},moved(){},toWorld:null},u=document.getElementById("labels"),v=(e,t,a)=>{let r=document.createElement(e);return r.textContent=t,r.className=a,u.append(r),r};for(let[t,a]of e.entries()){a.part=document.getElementById(a.id),a.text=a.part.querySelector(".text"),a.link=document.querySelector(`nav a[href="#${a.id}"]`),a.el=v("a",a.link.textContent,"place"),a.el.href=`#${a.id}`,a.el.tabIndex=-1;let e=()=>{m.beckon=t,T(t)},r=()=>{m.beckon===t&&(m.beckon=-1),T(-1)};a.link.addEventListener("pointerenter",e),a.link.addEventListener("focus",e),a.link.addEventListener("pointerleave",r),a.link.addEventListener("blur",r)}let x=c.parentNode,g=document.createElement("div");for(let t of(g.id="pictures",g.setAttribute("aria-hidden","true"),x.before(g),e))t.picture=document.createElement("canvas"),t.ready=!1,g.append(t.picture);let b=m.flowing=()=>i.matches&&!m.aside,y=({at:e,open:t})=>Math.min(innerHeight,e+t-scrollY)-Math.max(0,e-scrollY),w=m.arriving=()=>performance.now()<d;m.missingNext=()=>{let t=E.indexOf(m.chosen);return E.map((e,a)=>E[(t+1+a)%E.length]).find(t=>!e[t].ready)??-1};let E=o(".part").map(t=>e.findIndex(e=>e.part===t));function T(t){e.forEach((e,a)=>e.el.classList.toggle("hot",t===a))}function M(e,t,a){let r=o(`[data-${t}]`);m[e]=r.map((e,o)=>{let i={at:a(o,r.length),el:v("span",e.dataset[t],"mark"),item:e,glow:0};return e.addEventListener("pointerenter",()=>{m.pointed=i}),e.addEventListener("pointerleave",()=>{m.pointed===i&&(m.pointed=null)}),i}),m.lit[e]=m[e][0]}function A(){if(!c.clientWidth||!c.clientHeight)return;let[t,a]=m.size=[c.clientWidth,c.clientHeight];m.card=i.matches?null:f.getBoundingClientRect(),m.foot=i.matches?(a-innerHeight+document.querySelector("header").offsetHeight)/a:0;let r=l.getBoundingClientRect().top;if(i.matches)for(let o of e){let e=o.part.getBoundingClientRect().top-r-20,i=o.text.offsetTop+40,{style:n}=o.picture;if((i!==o.open||t!==o.across)&&(o.ready=!1),Object.assign(o,{at:e,open:i,across:t}),n.top=`${e}px`,n.height=`${i}px`,m.painted){let e=.9*a,r=1672*e/941;n.background=["front","back"].map(a=>`url(${m.painted}${a}.webp) ${Math.min(0,Math.max(t-r,t/2-o.look[0]*r))}px ${Math.min(0,i/2-o.look[1]*e)}px/auto ${e}px`).join()}}}function R(t){let r=c.getBoundingClientRect().top,o=b()?e[m.chosen]:null;a.classList.toggle("flow",!!o),x.style.top=u.style.top=o?`${o.at}px`:"",x.style.setProperty("--open",o&&!w()?`${o.open}px`:"100%"),t&&m.moved(c.getBoundingClientRect().top-r)}function L(t=!0){if(m.scrolling=!1,!b()||h)return;let a=e.map(y),r=E.find(t=>a[t]>.6*e[t].open)??a.indexOf(Math.max(...a));if(m.chosen<0)F(r),R(!0),k(),m.changed();else if(r!==m.chosen&&a[r]>40){if(a[m.chosen]>0&&m.keep(m.chosen),F(r),R(),k(),m.cut(),t&&!n.matches)for(let e of[x,u])e.animate([{opacity:0},{opacity:1}],{duration:800,easing:"ease-out"})}else R();k()}function k(){if(!i.matches||m.aside||w()||m.chosen<0){m.shown=1,m.missing=-1;return}m.shown=y(e[m.chosen])>0?Math.min(1,e[m.chosen].open/m.size[1]):0,m.missing=e.findIndex((e,t)=>t!==m.chosen&&!e.ready&&y(e)>0)}M("stars","star",e=>[[.13,-.165],[.205,-.125],[.308,-.15],[.265,-.2]][e%4]),M("lanterns","lantern",(e,t)=>{let a=t>1?e/(t-1)*2-1:0;return[.25+Math.min(.135,.035*t)*a,.42+.012*t*a*a/2]}),m.room=e=>{let[t,a]=m.size;return e?i.matches?{x0:0,x1:1,y0:20/a,y1:(e.open-20)/a}:{x0:0,x1:m.card.left/t,y0:50/a,y1:1}:{x0:0,x1:1,y0:0,y1:1}};let S=-1;function _(t){t!==S&&(e[S]?.link.removeAttribute("aria-current"),e[t]?.link.setAttribute("aria-current","true"),S=t)}function F(e){return e!==m.chosen&&(m.chosen=e,m.beckon=-1,m.pointed=null,T(-1),A(),!0)}let z=0;function D(e,t=!1){clearTimeout(z),e!==m.aside&&(m.aside=e,m.pan=null,d=performance.now()+1600,a.classList.toggle("wide",e),a.classList.toggle("opening",e&&!t),l.inert=e&&t,p.textContent=e?"Back to the page":"See all the islands",e&&i.matches&&(F(-1),R(!0),k(),m.changed()),setTimeout(()=>{U(),L()},1650),U(),L())}p.addEventListener("click",()=>D(!m.aside,!0));let B=e=>{m.aside&&(a.classList.contains("opening")||performance.now()>d-700)&&Math.abs(e)>3&&D(!1)};addEventListener("wheel",e=>B(e.deltaY),{passive:!0});let P=null;addEventListener("touchstart",({touches:[e]})=>{P={x:e.clientX,y:e.clientY,from:m.toWorld?.([.5,.5])[0]}},{passive:!0}),addEventListener("touchmove",({touches:[e]})=>{if(!m.aside||!P)return;let t=e.clientX-P.x,r=e.clientY-P.y;return a.classList.contains("opening")||(P.way??=Math.abs(t)>10&&Math.abs(t)>Math.abs(r)?"across":Math.abs(r)>24?"down":void 0,"down"===P.way)?B(9):void(P.way&&m.toWorld&&(m.pan=P.from-t/m.size[0]*(m.toWorld([1,0])[0]-m.toWorld([0,0])[0])))},{passive:!0}),addEventListener("keydown",e=>{let t=a.classList.contains("opening")?["Tab","Escape","ArrowDown","PageDown","End"," "]:["Escape","ArrowDown","PageDown"];m.aside&&t.includes(e.key)&&D(!1)});let C=0,I=performance.now()+1500;function U(){let r=innerHeight,o=e=>e.getBoundingClientRect().top,n=i.matches?Math.min(.8*r,.4*r+1.5*scrollY):Math.min(.36*r,120+1.5*scrollY),s=scrollY-C;if(Math.abs(s)>6){let e=s>0&&performance.now()>I&&scrollY>40&&scrollY+r<t.scrollHeight-80;a.classList.toggle("away",e),C=scrollY}if(h)return;let l=Math.min(n,i.matches?90:140),c=m.aside?-1:E.findLast(t=>(i.matches?e[t].at-scrollY:o(e[t].text))<=n)??E[0];_(c);let p=!b()&&F(c);for(let e of["stars","lanterns"]){let t=m[e].findLast(({item:e})=>o(e)<=l)||m[e][0];t!==m.lit[e]&&(m.lit[e]=t,p=!0)}k(),p&&m.changed()}let N=0;function O(t){let r=t.length>1?document.getElementById(t.slice(1)):a,o=m.aside;if(!r)return;let c=e=>e===a?0:e.getBoundingClientRect().top-l.getBoundingClientRect().top-(parseFloat(getComputedStyle(e).scrollMarginTop)||0),p=e=>{r===a?scrollTo({top:0,behavior:e}):i.matches?scrollTo({top:c(r),behavior:e}):r.scrollIntoView({behavior:e});let t=r.querySelector("h1, h2, h3");t.tabIndex=-1,t.focus({preventScroll:!0})};try{history.pushState(null,"",t.length>1?t:location.pathname+location.search)}catch{}let f=r===a?scrollY:Math.abs(r.getBoundingClientRect().top);if(I=performance.now()+1200,o)return i.matches&&scrollTo({top:c(r),behavior:"instant"}),D(!1),p("instant"),C=scrollY,U();if(n.matches)return p("instant");if(f<(i.matches?60:1.3*innerHeight))return p("smooth");h=!0;let d=i.matches,v=d?[s,x,u,g]:[s],b=e.findIndex(e=>e.part.contains(r));for(let e of v)e.classList.add("leaving");_(b),!d&&F(b)&&m.changed(),setTimeout(()=>{for(let e of(p("instant"),h=!1,U(),d&&L(!1),v))e.classList.remove("leaving")},d?340:260)}addEventListener("scroll",()=>{m.scrolling=b(),clearTimeout(N),N=setTimeout(L,140),U()},{passive:!0}),document.addEventListener("click",e=>{let t=e.target.closest?.('a[href^="#"]');!t||e.metaKey||e.ctrlKey||e.shiftKey||(e.preventDefault(),O(t.getAttribute("href")))});let X=()=>{let e=location.hash.slice(1);Object.hasOwn(r,e)&&document.getElementById(r[e]).scrollIntoView({behavior:"instant"})};addEventListener("hashchange",X),addEventListener("popstate",()=>D(!1));let q=()=>{for(let{el:t}of(A(),[...m.stars,...m.lanterns,...e]))t.inset=t.offsetWidth/2+("mark"===t.className?8:-14);b()?L():R(),U()};for(let e of(addEventListener("resize",q),document.fonts?.ready.then(q),window.ResizeObserver&&new ResizeObserver(()=>{i.matches&&(A(),R())}).observe(l),o("#contact li a")))e.addEventListener("pointerenter",()=>m.signal());m.at=e=>[e.clientX/m.size[0],(e.clientY-c.getBoundingClientRect().top)/m.size[1]];let K=e=>m.toWorld(m.at(e));function Y(t){let a=e[m.chosen]?.id,r="projects"===a?m.lanterns:"research"===a?m.stars:[],[o,i]=K(t);return r.find(({now:e,at:t})=>{let[a,r]=e||t;return 1>Math.hypot((o-a)/.032,(i-r)/.05)})||null}function G(t){let[a,r]=K(t),o=-1,i=1;return e.forEach(({heart:e,reach:t},n)=>{let s=Math.hypot((a-e[0])/t[0],(r-e[1])/t[1]);s<i&&(o=n,i=s)}),o}let $=({target:e,clientX:r,clientY:o})=>(e===a||e===t||e===c||e.classList?.contains("sky"))&&(!!m.aside||!m.card||!(r>m.card.left)||!(r<m.card.right)||!(o>m.card.top)||!(o<m.card.bottom));addEventListener("click",t=>{if(!$(t)||!m.toWorld||!a.classList.contains("landed"))return;let r=b()?e.find(({at:e,open:a})=>t.clientY+scrollY>e&&t.clientY+scrollY<e+a):null;if(r&&r!==e[m.chosen])return O(`#${r.id}`);let o=Y(t),i=G(t);o?O(`#${o.item.id}`):i>=0&&i!==m.chosen?O(`#${e[i].id}`):D(!m.aside,!0)}),addEventListener("pointermove",e=>{if("touch"===e.pointerType||!m.toWorld)return;let t=$(e),r=t?G(e):-1,o=t?Y(e):null;t&&(m.pointed=o),a.classList.toggle("over",!!o||r>=0&&r!==m.chosen),t&&m.chosen<0&&T(r)}),m.put=(e,t,a,r,o,i=0)=>{let[n,s]=m.size,l=m.aside||!m.card?n:m.card.left,c=((t-r[0])/o[0]+.5)*n;e.style.transform=`translate(${i?Math.max(i,Math.min(l-i,c)):c}px,${((a-r[1])/o[1]+.5)*s}px) translate(-50%,${"mark"===e.className?"-.625em":"-50%"})`},m.onScene=$,X();let W=performance.getEntriesByType("navigation")[0]?.type==="back_forward";return!location.hash&&scrollY<10&&!W&&!n.matches&&(D(!0),z=setTimeout(()=>D(!1),Math.max(800,3400-performance.now())),m.arrived=()=>{a.classList.contains("opening")&&(clearTimeout(z),z=setTimeout(()=>D(!1),600))}),t.classList.add("js"),m.settle=q,q(),m}(),a=1672/941,i=[.522,.468],n=[.897,.065],s=([e,t])=>[(e+.1)/1.2,(t+.35)/1.4],l=document.getElementById("world"),{places:c}=t,p=matchMedia("(prefers-reduced-motion: reduce)").matches;function f(e){let r=t.size[0]/t.size[1],o=1.29,i=1.29*r/a;return i>1.13&&(o=(i=1.13)*a/r),[i/e,o/e]}function d(){for(let{el:a}of(document.body.classList.add("landed","flat"),t.painted=e,t.arrived(),t.cut=t.keep=t.moved=()=>{},l.parentNode.style.backgroundImage=`url(${e}front.webp),url(${e}back.webp)`,l.style.opacity=0,[...t.stars,...t.lanterns]))a.style.opacity=0;let r=()=>{let e=t.size[0]/t.size[1];return e>a?[1,a/e]:[e/a,1]},o=()=>{document.body.classList.contains("flat")&&c.forEach(e=>t.put(e.el,...e.label,[.5,.5],r()))};t.toWorld=([e,t])=>{let a=r();return[.5+(e-.5)*a[0],.5+(t-.5)*a[1]]},o(),addEventListener("resize",o),t.settle()}let h=l.getContext("webgl2",{antialias:!1,powerPreference:"high-performance"}),m=null,u=0;function v(){let e=m=new AbortController;if(!h?.getExtension("EXT_color_buffer_float"))return d();x(e.signal).catch(t=>{e.signal.aborted||(console.error(t),d())})}async function x(r){let d=async(e,t)=>{let a=await fetch(e);if(!a.ok)throw Error(`${e}: ${a.status}`);return createImageBitmap(await a.blob(),{premultiplyAlpha:t,colorSpaceConversion:"none"})},m=await Promise.all(["back.webp","front.webp","maps.png"].map(t=>d(e+t,"none")));function v(e,t){let a=h.createProgram();for(let[r,o]of[[h.VERTEX_SHADER,e],[h.FRAGMENT_SHADER,t]]){let e=h.createShader(r);if(h.shaderSource(e,o),h.compileShader(e),!h.getShaderParameter(e,h.COMPILE_STATUS))throw Error(h.getShaderInfoLog(e));h.attachShader(a,e)}if(h.bindAttribLocation(a,0,"a"),h.bindAttribLocation(a,1,"b"),h.linkProgram(a),!h.getProgramParameter(a,h.LINK_STATUS))throw Error(h.getProgramInfoLog(a));let r={};for(let e=0;e<h.getProgramParameter(a,h.ACTIVE_UNIFORMS);e++){let t=h.getActiveUniform(a,e);r[t.name.replace("[0]","")]=[h.getUniformLocation(a,t.name),t.type]}return{p:a,u:r}}let x={};for(let e of["splat","advect","curl","divergence","pressure","project","wake","sparks","cloudy","soft","scene","bright","down","up","grade"])x[e]=v(o.vert,o[e]);function g(e,t,a,r,o,i,{filter:n=h.LINEAR,wrap:s=h.CLAMP_TO_EDGE,mips:l=!1}={}){let c=h.createTexture();return h.bindTexture(h.TEXTURE_2D,c),i instanceof ImageBitmap?h.texImage2D(h.TEXTURE_2D,0,a,r,o,i):h.texImage2D(h.TEXTURE_2D,0,a,e,t,0,r,o,i),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,l?h.LINEAR_MIPMAP_LINEAR:n),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MAG_FILTER,n),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,s),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,s),l&&h.generateMipmap(h.TEXTURE_2D),c}function b(e,t,a={},r=h.RGBA16F,o=h.HALF_FLOAT,i=null){let n=()=>{let n=g(e,t,r,{[h.R16F]:h.RED,[h.RG16F]:h.RG}[r]??h.RGBA,o,i,a),s=h.createFramebuffer();return h.bindFramebuffer(h.FRAMEBUFFER,s),h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,n,0),{tex:n,fb:s}},s={w:e,h:t,mips:a.mips,a:n(),b:n()};return s.swap=()=>{[s.a,s.b]=[s.b,s.a]},s}x.points=v(o.pointVert,o.pointFrag),x.lanterns=v(o.lanternVert,o.lanternFrag);let[y,w,E]=m.map(e=>g(0,0,h.RGBA,h.RGBA,h.UNSIGNED_BYTE,e,{mips:!0})),T=new Uint8Array(262144);{let e=7,t=()=>(e=16807*e%0x7fffffff)/0x7fffffff,a=new Float32Array(65536);for(let[e,r]of[[8,.5],[16,.27],[32,.15],[64,.08]]){let o=Float32Array.from({length:e*e},t),i=e=>e*e*(3-2*e);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let s=n/256*e,l=t/256*e,c=0|s,p=0|l,f=i(s-c),d=i(l-p),h=(t,a)=>o[a%e*e+t%e];a[256*t+n]+=r*((h(c,p)*(1-f)+h(c+1,p)*f)*(1-d)+(h(c,p+1)*(1-f)+h(c+1,p+1)*f)*d)}}a.forEach((e,t)=>{T[4*t]=Math.max(0,Math.min(255,((e-.5)*1.5+.5)*255))})}let M=g(256,256,h.RGBA,h.RGBA,h.UNSIGNED_BYTE,T,{wrap:h.REPEAT,mips:!0}),A=innerWidth<700&&matchMedia("(pointer: coarse)").matches,R=b(224,147,{},h.RG16F),L=b(224,147,{},h.R16F),k=b(224,147,{},h.R16F),S=A?b(768,504,{mips:!0},h.R16F):b(1024,672,{mips:!0},h.R16F),_=b(448,294,{mips:!0},h.R16F),F=b(1024,1024,{mips:!0,wrap:h.REPEAT},h.R16F),z=A?24:48,D=Float32Array.from({length:64*z*4},()=>Math.random()),B=b(64,z,{filter:h.NEAREST},h.RGBA32F,h.FLOAT,D),P=h.createVertexArray(),C=h.createVertexArray(),I=h.createVertexArray(),U=A?20:44,N=new Float32Array((U+12)*6),O=h.createBuffer();function X(e,t){h.useProgram(e.p);let a=0;for(let[r,o]of Object.entries(t)){if(!e.u[r])continue;let[t,i]=e.u[r];i===h.SAMPLER_2D?(h.activeTexture(h.TEXTURE0+a),h.bindTexture(h.TEXTURE_2D,o),h.uniform1i(t,a++)):i===h.FLOAT?h.uniform1f(t,o):i===h.FLOAT_VEC2?h.uniform2f(t,...o):h.uniform4fv(t,o)}}function q(e,t,a){X(e,a),h.bindFramebuffer(h.FRAMEBUFFER,t.b.fb),h.viewport(0,0,t.w,t.h),h.drawArrays(h.TRIANGLES,0,3),t.swap()}function K(e){h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,e.a.tex),h.generateMipmap(h.TEXTURE_2D)}h.bindVertexArray(I),h.bindBuffer(h.ARRAY_BUFFER,O),h.bufferData(h.ARRAY_BUFFER,N.byteLength,h.DYNAMIC_DRAW),h.enableVertexAttribArray(0),h.vertexAttribPointer(0,4,h.FLOAT,!1,24,0),h.enableVertexAttribArray(1),h.vertexAttribPointer(1,2,h.FLOAT,!1,24,16),h.bindVertexArray(P),h.bindBuffer(h.ARRAY_BUFFER,h.createBuffer()),h.bufferData(h.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),h.STATIC_DRAW),h.enableVertexAttribArray(0),h.vertexAttribPointer(0,2,h.FLOAT,!1,0,0),h.bindVertexArray(P),q(x.cloudy,F,{noise:M}),K(F);let Y=[...n],G=[...n],$={c:[.5,.1],z:1.5,tilt:[0,0]},W=[0,0,0,0],j=[.5,.5,0,1],V=[],H=Array.from({length:4},()=>({at:[0,0],born:-99,strength:0})),Z=0,J=(e,t)=>{H[Z++%4]={at:[...e],born:ee,strength:t}},Q=0,ee=0,et=0,ea=0,er=0,eo=0,ei=!1,en=!1,es=[.5,.5],el=null,ec=-99,ep=f(1),ef=null,ed=null,eh=0,em=!1,eu=()=>Math.min(2,Math.max(A?1:1.5,devicePixelRatio||1)),ev=+!t.aside,ex=!0,eg=1,eb=t.chosen>=0||document.body.classList.contains("landed"),ey=null,ew=null,eE=[],eT=({fb:e,tex:t})=>{h.deleteFramebuffer(e),t.forEach(e=>h.deleteTexture(e))};function eM(e,t,a,r,o,i=1){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t));let n=Array.from({length:i},()=>g(e,t,a,r,o,null)),s=h.createFramebuffer();return h.bindFramebuffer(h.FRAMEBUFFER,s),n.forEach((e,t)=>h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+t,h.TEXTURE_2D,e,0)),h.drawBuffers(n.map((e,t)=>h.COLOR_ATTACHMENT0+t)),{w:e,h:t,tex:n,fb:s}}function eA(){ey&&[ey,ew,...eE].forEach(eT);let e=l.width*eg,t=l.height*eg,a=[h.R11F_G11F_B10F,h.RGB,h.HALF_FLOAT];ey=eM(e,t,...a),ew=eM(.4*e,.4*t,h.RGBA16F,h.RGBA,h.HALF_FLOAT,2),eE=[];for(let r=4;eE.length<5&&Math.min(e,t)/r>6;r*=2)eE.push(eM(e/r,t/r,...a))}function eR(){let[e,a]=t.size.map(e=>Math.max(1,Math.round(e*eu())));ey&&l.width===e&&l.height===a||(l.width=e,l.height=a,ex=!0,eA())}addEventListener("resize",eR,{signal:r}),eR();let eL=([e,t])=>[$.c[0]+(e-.5)*ep[0],$.c[1]+(t-.5)*ep[1]],ek=e=>"touch"===e.pointerType&&t.flowing(),eS=e=>{if(!ek(e)){if(!t.onScene(e)&&!e.target.closest?.("#labels")){ec=-99;return}el=t.at(e),ec=ee}};function e_(e,t,a,r,o){q(x.splat,e,{src:e.a.tex,from:s(t),to:s(a),amount:r,radius:o/1.4})}function eF(e){ee+=e,Q+=e,G[0]=Y[0],G[1]=Y[1],function(e){let a=7,r;if(et=Math.min(1,ee/.8),ee<2.3){let e=Math.min(1,Math.max(0,(ee-.5)/(2.3-.5))),t=e*e*(3-2*e);Y[0]=n[0]+(i[0]-n[0])*t,Y[1]=n[1]+(i[1]-n[1])*t-.1*Math.sin(Math.PI*t)+.05*Math.sin(9*t)*(1-t);return}let{chosen:o,beckon:s}=t;if(s>=0&&o<0){let[e,t]=c[s].heart,o=2.2*ee;r=[e+.025*Math.cos(o),t+.03*Math.sin(o)],a=3.4}else if(o>=0&&ee-ec>1.2){let[e,t]=c[o].heart,i=1.1*ee;r=[e+.055*Math.cos(i),t+.06*Math.sin(i)],a=2.6}else if(el&&ee-ec<4)r=eL(el),a=11;else{var l;r=[.51+.3*Math.sin(.42*(l=ee-2.3))+.03*Math.sin(1.7*l),.47+.23*Math.sin(.84*l+.35)+.025*Math.cos(2.1*l)],a=1.5}let p=1-Math.exp(-e*a);Y[0]+=(r[0]-Y[0])*p,Y[1]+=(r[1]-Y[1])*p}(e);let r=(Y[0]-G[0])*a/1.4/e,o=(Y[1]-G[1])/1.4/e,l=Math.hypot(r,o),p=.075*Math.min(1,1.2/(l+.001)),d=.55*Math.sin(8*ee);h.bindVertexArray(P),h.disable(h.BLEND);let m=[1/R.w,1/R.h];if(e_(R,G,Y,[(r-o*d)*p,(o+r*d)*p,0,0],.035),e_(S,G,Y,[et*e*(3+20*Math.min(l,1.6)),0,0,0],.0085+.003*Math.min(l,1.5)),!ei&&ee>=2.3){ei=!0,J(i,1.2),document.body.classList.add("landed"),t.arrived();for(let e=0;e<10;e++){let t=e/10*Math.PI*2,r=Math.cos(t),o=Math.sin(t),n=[i[0]+.03*r/a,i[1]+.02*o];e_(R,n,n,[1.1*r,.8*o,0,0],.022),e_(S,n,n,[.9,0,0,0],.012)}}q(x.curl,R,{vel:R.a.tex,px:m,dt:e}),q(x.divergence,k,{vel:R.a.tex,px:m});for(let e=0;e<10;e++)q(x.pressure,L,{prs:L.a.tex,div:k.a.tex,px:m});q(x.project,R,{vel:R.a.tex,prs:L.a.tex,px:m}),q(x.advect,R,{vel:R.a.tex,src:R.a.tex,dt:e,fade:Math.exp(-(.75*e))}),q(x.advect,S,{vel:R.a.tex,src:S.a.tex,dt:e,fade:Math.exp(-(.8*e))}),K(S);let u=ei?(ee-2.3)*.3/1.4:0;q(x.wake,_,{src:_.a.tex,dye:S.a.tex,head:s(Y),waveAt:s(i),dt:e,wave:u,power:et,floorLevel:ei&&(em||ee>5.3)?.17+.75*er:0,homes:W.flatMap((e,t)=>[...s(c[t].heart),ei?.92*e:0,0])}),K(_),q(x.sparks,B,{src:B.a.tex,vel:R.a.tex,dye:S.a.tex,head:s(Y),dt:e,time:Q,power:et}),W.forEach((r,o)=>{let[n,s]=c[o].heart,l=Math.hypot((Y[0]-n)*a,Y[1]-s),p=ei&&ee<7.8&&(ee-2.3)*.3>Math.hypot((i[0]-n)*a,i[1]-s)||ei&&t.narrow()||t.chosen===o||ei&&c[t.chosen]?.id==="about"||ee>4.3&&t.chosen<0||ei&&t.beckon===o||ei&&l<.24;W[o]+=p?(1-W[o])*(1-Math.exp(-(.9*e))):-W[o]*(1-Math.exp(-(.11*e)))}),er=Math.min(1,W.reduce((e,t)=>e*Math.min(1,1.7*t),1)),ea+=((ei?.75+.36*er:.16)-ea)*(1-Math.exp(-(.55*e)));let v=2===t.chosen&&ei;if(v!==en&&(en=v)&&t.lanterns.forEach((e,a)=>{e.ship&&V.splice(V.indexOf(e.ship),1);let[r,o]=t.narrow()?e.at:[.23+.02*a,.68];V.push(e.ship={x:r,y:o,size:1.45,age:-(.22*a),way:1.9*a,drift:(a-1.5)*.003,lantern:e,bright:1,fade:1})}),eo-=e,W[2]>.35&&!en&&eo<=0&&V.length<U){let e=.45+Math.random()**2*1.05;V.push({x:.2+.13*Math.random(),y:.66+.04*Math.random(),size:e,age:0,way:6.3*Math.random(),drift:(Math.random()-.25)*.01,bright:1,fade:1}),eo=.16+.34*Math.random()}for(let a=V.length-1;a>=0;a--){let r=V[a];if(r.age+=e,r.lantern&&en){if(r.age<0)continue;let[a,o]=r.lantern.at,i=1-Math.exp(-(1.5*e));r.x+=(a+.004*Math.sin(.45*ee+r.way)-r.x)*i,r.y+=(o+.008*Math.sin(.7*ee+2*r.way)-r.y)*i;let n=r.lantern===(t.pointed||t.lit.lanterns),s=1-Math.exp(-(5*e));r.bright+=((n?1.1:.42)-r.bright)*s,r.size+=((n?1.75:1.35)-r.size)*s,r.lantern.now=[r.x,r.y];continue}r.bright+=(1-r.bright)*(1-Math.exp(-(2*e))),r.fade+=(!en-r.fade)*(1-Math.exp(-(2*e))),r.y-=e*(.018+.03*r.size)*Math.min(1,.25+.35*r.age),r.x+=e*(r.drift*Math.min(1,.2*r.age)+.004*Math.sin(.5*ee+r.way)),r.y<-.42&&(V.splice(a,1),r.lantern&&(r.lantern.ship=null))}let g=c[t.chosen];if(g)for(let t of[0,1])j[t]+=(g.heart[t]-j[t])*(j[2]<.02?1:1-Math.exp(-(2.4*e)));for(let a of(g&&(j[3]+=(("about"===g.id?2.6:1)-j[3])*(1-Math.exp(-(2.4*e)))),j[2]+=(!!g-j[2])*(1-Math.exp(-(2*e))),t.stars)){let r=0===t.chosen?W[0]*(a===(t.pointed||t.lit.stars)?1.1:.3):0;a.glow+=(r-a.glow)*(1-Math.exp(-(3*e)))}let b=c[t.chosen]??null,y=1-Math.exp(-e*(ee<3.3&&!b?1.25:2.1));t.narrow()&&b!==ef&&(ed={c:[...$.c],z:$.z,t:0}),null===t.pan&&t.narrow()||(ed=null),ef=b;let w=[0,1].map(e=>(Y[e]-.5)*[.014,.012][e]);if(ed){ed.t=Math.min(1,ed.t+e/1.5);let t=ed.t**3*(ed.t*(6*ed.t-15)+10),a=ez(b,0),r=es=eP(b,f(a));for(let e of($.z=ed.z*(a/ed.z)**t,ep=f($.z),[0,1]))$.c[e]=ed.c[e]+(r[e]-ed.c[e])*t;1===ed.t&&(ed=null)}else{$.z+=(ez(b,Math.hypot($.c[0]-es[0],$.c[1]-es[1]))-$.z)*y,es=eB(b,ep=f($.z));let a=eP(b,ep);for(let r of[0,1])$.c[r]+=(a[r]-$.c[r])*(0!==r||b||null===t.pan?y:1-Math.exp(-(14*e)))}for(let e of[0,1])$.tilt[e]+=(w[e]-$.tilt[e])*y}function ez(e,a){let r=e&&!t.narrow(),o=t.room(e);if(!e&&t.narrow())return Math.max(.66,Math.min(1,f(1)[0]/.62));if(!r&&(!e||"about"===e.id))return 1;let[i,n]=f(1),[s,l]=r?"about"===e.id?[.56,.88]:[.46,.62]:[.4,.5];return 1+(Math.max(r?.5:1,Math.min(1.85,(o.x1-o.x0)*i/s,(o.y1-o.y0)*n/l))-1)*(1-Math.min(.6,1.2*a))}function eD(e,a){let r=t.room(e),o=[[-.065,1.065+(1-r.x1)*a[0]],[t.narrow()?-2:-.32,1.01+(1-r.y1+(e?0:t.foot))*a[1]]];return a.map((e,t)=>[o[t][0]+e/2,o[t][1]-e/2])}function eB(e,a){let r=t.room(e),o=e&&(t.narrow()?e.look:e.plate);return e?[o[0]-((r.x0+r.x1)/2-.5)*a[0],o[1]-((r.y0+r.y1)/2-.5)*a[1]]:null!==t.pan?[t.pan,1]:ee<3.3&&t.size[0]<t.size[1]?[i[0],1]:[.5+Math.max(-1,Math.min(1,(Y[0]-.5)/.34))*Math.max(0,Math.min(ei&&t.narrow()?.06:1,eD(e,a)[0][1]-.5)),1]}function eP(e,t){let a=eB(e,t);return eD(e,t).map(([e,t],r)=>e>t?(e+t)/2:Math.max(e,Math.min(t,a[r])))}function eC(){for(let{fb:e}of(W.fill(1),er=1,ea=1.1,em=!0,ee=Math.max(ee,2.29),h.clearColor(.92,0,0,1),[_.a,_.b]))h.bindFramebuffer(h.FRAMEBUFFER,e),h.clear(h.COLOR_BUFFER_BIT);h.clearColor(0,0,0,0)}function eI(e){let a=c[e],[r,o]=a.heart,i=1.1*ee;for(let n of(Y[0]=r+.055*Math.cos(i),Y[1]=o+.06*Math.sin(i),$.z=ez(a,0),ep=f($.z),$.c=eP(a,ep),$.tilt=[(Y[0]-.5)*.014,(Y[1]-.5)*.012],j.splice(0,4,r,o,1,"about"===a.id?2.6:1),t.stars))n.glow=0===e?n===t.lit.stars?1.1:.3:0}function eU(e){let a=c[e],r=a.picture,o=l.width,i=Math.min(l.height,Math.round(l.height*a.open/t.size[1]));(r.width!==o||r.height!==i)&&(r.width=o,r.height=i),r.getContext("2d",{alpha:!1}).drawImage(l,0,0,o,i,0,0,o,i),a.ready=!0}function eN(e){let a={c:$.c,z:$.z,tilt:$.tilt},r=[ep,t.shown,[...Y],[...j],t.stars.map(e=>e.glow)];t.shown=Math.min(1,c[e].open/t.size[1]),eI(e),eY(!0),eU(e),Object.assign($,a),[ep,t.shown]=r,Y.splice(0,2,...r[2]),j.splice(0,4,...r[3]),t.stars.forEach((e,t)=>{e.glow=r[4][t]})}function eO(e){h.bindFramebuffer(h.FRAMEBUFFER,e?e.fb:null),h.viewport(0,0,e?e.w:l.width,e?e.h:l.height)}function eX(e,t,a,r){X(e,{src:a.tex[0],px:[1/a.w,1/a.h],...r}),eO(t),h.drawArrays(h.TRIANGLES,0,3)}function eq(e){ev=t.aside||!t.card?Math.max(-.3,ev-e/.5):Math.min(1,ev+e/.9)}t.toWorld=eL,t.signal=()=>J([.746,.112],.5),addEventListener("pointermove",eS,{signal:r}),addEventListener("pointerdown",e=>{eS(e),ei&&!ek(e)&&t.onScene(e)&&J(eL(el),.8)},{signal:r}),document.addEventListener("pointerleave",()=>{ec=-99},{signal:r}),t.keep=e=>{eY(),eU(e)},t.cut=()=>{ee<5.3&&eC(),eI(t.chosen),ef=c[t.chosen],es=$.c,ed=null,G[0]=Y[0],G[1]=Y[1],eY()},t.moved=e=>{$.c[1]+=e/t.size[1]*ep[1]};let eK=g(1,1,h.R8,h.RED,h.UNSIGNED_BYTE,new Uint8Array([235]));function eY(e=!1){ex=!1;let a={centre:$.c,view:ep,time:Q},r={...a,back:y,front:w,maps:E,noise:M,cloudy:F.a.tex,dye:S.a.tex,awake:e?eK:_.a.tex,tilt:$.tilt,head:Y,focus:j,...e?{power:1,aurora:1.11,isles:[1,1,1,1]}:{power:et,aurora:ea,isles:W},marks:[0,1,2,3].flatMap(e=>{let a=t.stars[e];return a?[...a.at,a.glow,0]:[0,0,0,0]}),texel:[ep[0]/ey.w,ep[1]/ey.h],veil:p||e?0:Math.max(0,1-ee/2.6),rings:H.flatMap(e=>{let t=ee-e.born;return[e.at[0],e.at[1],.34*t,e.strength*Math.exp(-(1.15*t))]})},{card:o}=t,[i,n]=t.size,s=[[0,0,1,t.shown]];if(o&&1===ev){let e=(o.left+24)/i,t=(o.right-24)/i,a=(o.top+24)/n,r=(o.bottom-24)/n;s.splice(0,1,[0,0,e,1],[t,0,1,1],[e,0,t,a],[e,r,t,1])}let f=e=>{for(let[t,a,r,o]of(eO(e),h.clear(h.COLOR_BUFFER_BIT),h.enable(h.SCISSOR_TEST),s)){let[i,n,s,l]=[t*e.w,r*e.w,(1-o)*e.h,(1-a)*e.h].map(Math.round);h.scissor(i,s,Math.max(0,n-i),Math.max(0,l-s)),h.drawArrays(h.TRIANGLES,0,3)}h.disable(h.SCISSOR_TEST)};h.bindVertexArray(P),h.disable(h.BLEND),X(x.soft,r),f(ew),X(x.scene,{...r,softLight:ew.tex[0],softAir:ew.tex[1]}),f(ey),h.enable(h.BLEND),V.length&&(V.sort((e,t)=>e.size-t.size).forEach((e,t)=>N.set([e.x+1.3*$.tilt[0],e.y+1.3*$.tilt[1],e.size,Math.max(0,Math.min(1,.8*e.age))*Math.min(1,(e.y+.42)*6)*e.fade,e.bright,e.way/6.3%1],6*t)),h.bindVertexArray(I),h.bindBuffer(h.ARRAY_BUFFER,O),h.bufferSubData(h.ARRAY_BUFFER,0,N),h.blendFunc(h.ONE,h.ONE_MINUS_SRC_ALPHA),X(x.lanterns,{...a,size:ey.h/ep[1]*.085}),h.drawArrays(h.POINTS,0,V.length)),h.bindVertexArray(C),h.blendFunc(h.ONE,h.ONE),X(x.points,{...a,src:B.a.tex,awake:r.awake,size:ey.h/420}),h.drawArrays(h.POINTS,0,64*z),h.bindVertexArray(P),h.disable(h.BLEND),eX(x.bright,eE[0],ey);for(let e=1;e<eE.length;e++)eX(x.down,eE[e],eE[e-1]);h.enable(h.BLEND),h.blendFunc(h.ONE,h.ONE);for(let e=eE.length-1;e>0;e--)eX(x.up,eE[e-1],eE[e]);h.disable(h.BLEND);let d=o?Math.max(0,ev):0;t.shown<1&&(h.enable(h.SCISSOR_TEST),h.scissor(0,Math.floor((1-t.shown)*l.height),l.width,l.height)),eX(x.grade,null,ey,{bloom:eE[0].tex[0],time:Q,size:t.size,open:d*d*(3-2*d),card:o?[o.left,o.top,o.right,o.bottom]:[0,0,0,0]}),h.disable(h.SCISSOR_TEST);let m=[$.c[0]-$.tilt[0],$.c[1]-$.tilt[1]];for(let{el:e,label:a}of c)t.put(e,...a,m,ep,t.narrow()?e.inset:0);for(let{el:e,ship:a}of t.lanterns)e.style.opacity=en&&a?Math.max(0,Math.min(1,a.age-1.2))*Math.max(0,2.5*a.bright-1.5):0,en&&a&&t.put(e,a.x,a.y+.052,m,ep,e.inset);let u=[$.c[0]+.35*$.tilt[0],$.c[1]+.35*$.tilt[1]];for(let{el:e,at:a,glow:r}of t.stars)e.style.opacity=Math.max(0,Math.min(1,1.7*r-.7)),r>.3&&t.put(e,a[0],a[1]+.034,u,ep,e.inset)}let eG=()=>new Promise(e=>setTimeout(e,12)),e$=async(t,a)=>{let o=await d(e+t,"none"),{width:i,height:n}=o,s=h.createTexture(),l=p?n:192;for(let e of(h.bindTexture(h.TEXTURE_2D,s),h.texStorage2D(h.TEXTURE_2D,Math.floor(Math.log2(Math.max(i,n)))+1,h.RGBA8,i,n),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.LINEAR_MIPMAP_LINEAR),[h.TEXTURE_WRAP_S,h.TEXTURE_WRAP_T]))h.texParameteri(h.TEXTURE_2D,e,h.CLAMP_TO_EDGE);for(let e=0;e<n;e+=l){if(r.aborted)return;h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,s),h.pixelStorei(h.UNPACK_SKIP_ROWS,e),h.texSubImage2D(h.TEXTURE_2D,0,0,e,i,Math.min(l,n-e),h.RGBA,h.UNSIGNED_BYTE,o),h.pixelStorei(h.UNPACK_SKIP_ROWS,0),eV=Math.max(eV,performance.now()+300),await eG()}if(h.activeTexture(h.TEXTURE0),h.bindTexture(h.TEXTURE_2D,s),h.generateMipmap(h.TEXTURE_2D),await eG(),!r.aborted){for(let e of(h.deleteTexture(a(s)),c))e.ready=!1;o.close(),eV=Math.max(eV,performance.now()+300),p&&eY()}};Promise.all([e$(h.getParameter(h.MAX_TEXTURE_SIZE)>=8192&&!A&&!u?"front-3x.webp":"front-2x.webp",e=>{let t=w;return w=e,t}),e$("back-2x.webp",e=>{let t=y;return y=e,t})]).then(()=>{window.nightLight.detailed=!0}).catch(e=>console.warn("Keeping the smaller pictures.",e));let eW=0,ej=1/60,eV=performance.now()+1200,eH=[],eZ=0,eJ=0,eQ=!1,e0=8,e1=!1,e2=0,e5=!0,e3=null,e4=0,e6=0;addEventListener("keydown",e=>{if("f"===e.key.toLowerCase()&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e3){e3.remove(),e3=null;return}(e3=document.createElement("div")).className="meter",e3.textContent="…",document.body.append(e3),e4=0,e6=performance.now()}},{signal:r});let e7=!1,e8=0,e9=-1,te=0,tt=performance.now();for(let e of["pointermove","pointerdown","scroll","keydown"])addEventListener(e,()=>{tt=performance.now()},{passive:!0,signal:r});if(window.nightLight={paused:!1,advance(e,t,a){for(let a=0;a<e;a+=1/30)t&&(el=t(a/e),ec=ee),eF(1/30),eq(1/30);a||eY()}},eb&&(eC(),Y[0]=i[0],Y[1]=i[1],$.c=[.5,.45],$.z=1,t.flowing()&&t.cut()),p){window.nightLight.paused=!0,ee=2.29,Y[0]=i[0],Y[1]=i[1];let e=()=>{for(let e=0;e<90;e++)eF(1/30),eq(1/30);t.flowing()&&(eI(t.chosen),c.forEach((e,t)=>{e.ready||eN(t)})),eY()};e(),addEventListener("resize",()=>{if(t.flowing())return e();eF(1/30),eY()},{signal:r}),t.changed=t.cut=e}else requestAnimationFrame(e=>{eW=e,function e(a){if(r.aborted)return;window.nightLight.paused||requestAnimationFrame(e),te||=a,ee<2.3&&a-te>6e3&&(eC(),Y[0]=i[0],Y[1]=i[1],t.flowing()&&!t.arriving()&&t.cut()),t.chosen!==e9&&(e9=t.chosen,e8=a+5e3);let o=e9>=0&&(t.narrow()?a>e8&&ee-ec>3:a-tt>12e4);if(o!==e7&&(e7=o,eH=[],eV=a+300),t.flowing()&&!t.arriving()){let e=t.missing>=0?t.missing:!t.scrolling&&a>eh&&(window.nightLight.detailed||ee>8.3)?t.missingNext():-1;if(e>=0&&(eN(e),t.missing=-1,eh=a+400,t.shown&&eY()),t.scrolling){eV=a+300,eW=a;return}}if(!t.shown){eV=a+300;return}if(e7&&a-eW<30&&!ex)return;let n=(a-eW)/1e3;eW=a,n<.25&&(ej+=(Math.min(n,.05)-ej)*.2),eF(Math.max(1/240,ej)),eq(n),eY(),e7||function(e,t){if(!e5||e<eV||t>.25){eH=[];return}if(40>eH.push(t))return;let a=eH.filter(e=>e>1/48).length/40,r=eH.sort((e,t)=>e-t)[20],o=Math.max(.5,1/eu());if(eH=[],a>.2){if(eZ=0,e1&&(e0=Math.min(64,2*e0),e1=eQ=!1),eQ&&++eJ<3)return;if(1===eg&&(e2=r),eg>o)eg=Math.max(o,.84*eg);else{if(!e2||!(r>.9*e2))return;eg=1,e5=!1}}else{if(eJ=0,++eZ>=3&&(e1=!1),eZ>=8&&1===eg&&(eQ=!0),a>.05||1===eg||eZ<e0)return;eg=eQ?1:Math.min(1,eg/.84),eZ=0,e1=!0}eV=e+250,eA()}(a,n),e4++,a-e6<500||(e3&&(e3.textContent=`${Math.round(1e3*e4/(a-e6))} fps \xb7 ${ey.w}\xd7${ey.h} \xb7 ${Math.round(100*eg)}%${e7?" · resting":""}`),e4=0,e6=a)}(e)});for(let e of(t.painted=null,c))e.picture.style.background="",p||(e.ready=!1);document.body.classList.remove("flat"),l.style.opacity=l.parentNode.style.backgroundImage="",document.body.classList.add("live")}v(),l.addEventListener("webglcontextlost",e=>{e.preventDefault(),u++,m.abort(),document.body.classList.remove("live"),d()}),l.addEventListener("webglcontextrestored",()=>{u<4&&v()})}((0,a.sitePath)("/night-light/")))},[]),null}],83289)}]);