(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const $i=5,ac=10,Ca=n=>({capitulo:Math.ceil(n/ac),nivel:(n-1)%ac+1}),fp=n=>{const{capitulo:e,nivel:t}=Ca(n);return`${e}-${t}`},pp=[{nome:"Castelo em ruínas",estagio:1},{nome:"Castelo de pedra",estagio:106},{nome:"Castelo dourado",estagio:199},{nome:"Castelo real",estagio:225}],is={rosa:{nome:"Castelo das Rosas",preco:1e4,arena:"rosa"}},ih=n=>{var e;return n.casteloEquipado&&((e=n.castelosComprados)!=null&&e.includes(n.casteloEquipado))?n.casteloEquipado:n.castelo},sh=n=>pp.reduce((e,t,i)=>n.recorde.estagio>=t.estagio?i:e,0),Jh=["primavera","verao","outono","inverno"],ah=n=>Jh[(Ca(n).capitulo-1)%Jh.length];function rh(n){var s;const e=ah(n.estagio),t=n.arenaEquipada,i=is[t];return i!=null&&i.arena&&((s=n.castelosComprados)!=null&&s.includes(t))?`${i.arena}-${e}`:e}function f0(n,e){const t=n.casteloEquipado===e,i=n.arenaEquipada===e;return t&&i?"tudo":t?"castelo":i?"arenas":"nada"}function mp(n,e,t){n.casteloEquipado=e,n.arenaEquipada=e}const Ns=232,Zh={x:82,z:68};function rc(n){const e=Math.hypot(n.x,n.y)||1,t=Math.abs(n.x)/e,i=Math.abs(n.y)/e;return 1/(t/Zh.x+i/Zh.z)+8+n.raio*.5}const gp=45,_p=.32,xp=100*Math.PI/180,jh=12*3600,qi=(n,e)=>(n-1)*$i+e,di=n=>n===$i,p0=.5,cs=(n,e)=>Math.pow(n,e*p0),m0=1.04,g0=1.03,Pc=n=>Math.floor((n-1)/$i),ps=2.5,Sa=n=>6/ps*cs(1.09,n-1)*cs(g0,Pc(n)),vp=n=>1/ps*cs(1.07,n-1)*cs(m0,Pc(n)),Mp=n=>2/ps*cs(1.09,n-1),Qh={desde:100,porNivel:.06},Lr=n=>Math.ceil(Mp(n)*(1+Qh.porNivel)**Math.max(0,Pc(n)+1-Qh.desde)),yp=n=>Math.round((4+n)*ps),_0=15,Jc={desde:10,porNivel:.02,piso:.5},x0=n=>Math.max(Jc.piso,1-Jc.porNivel*Math.max(0,Pc(n)+1-Jc.desde)),jl=n=>Sa(n)*_0*x0(n),v0=n=>vp(n)*4*ps,Sp=n=>Lr(n)*20*ps,qo=0,ls={ataque:{nome:"Ataque",base:10,cresce:1.17},saude:{nome:"Muralhas",base:10,cresce:1.17},velocidade:{nome:"Cadência",base:60,maximo:60,ate:140},regeneracao:{nome:"Regeneração",base:20,maximo:100,ate:130},critico:{nome:"Chance de crítico",base:40,maximo:200,ate:140},fatorCritico:{nome:"Fator crítico",base:40,maximo:150,ate:140},alcance:{nome:"Alcance",base:200,maximo:68,ate:145}},M0=1e4;function Ql(n,e){const t=ls[n];if(!t.ate)return Math.ceil(t.base*cs(t.cresce,e));const i=M0*Math.ceil(Mp(qi(t.ate,1)));return Math.ceil(t.base*Math.pow(i/t.base,e/t.maximo))}const y0=n=>5*cs(1.12,n.ataque),S0=n=>100*cs(1.12,n.saude),Ic=n=>1+.55/60*Math.min(n.velocidade,ls.velocidade.maximo),Lc=(n,e)=>Math.min(n[e]??0,ls[e].maximo),b0=n=>.01+4e-4*Lc(n,"regeneracao"),bp=n=>.1+.0015*Lc(n,"critico"),Hi=n=>2+.01*Lc(n,"fatorCritico"),E0=n=>1+bp(n)*(Hi(n)-1),oc=n=>130+1.5*Lc(n,"alcance"),T0=n=>n/4,vr=[[61,0],[-61,0],[0,61],[0,0]],as=[[0,40],[0,40],[0,40],[0,40]],Xt={verde:{nome:"Kamu",estrelas:3,dano:1,ritmo:1,vel:420},roxo:{nome:"Zira",estrelas:3,dano:.85,ritmo:1.3,vel:460},elmo:{nome:"Brumo",estrelas:4,dano:2.2,ritmo:1,gelo:{duracao:2.5,lento:.5,dano:.3}},elfa:{nome:"Elyra",estrelas:4,dano:7,ritmo:1,fixo:1/4,forca:2.2,raizes:{preparo:.5,inicial:.5,dps:.6,duracao:3,minimo:.6}},mago:{nome:"Ossírio",estrelas:5,dano:15,ritmo:1,fixo:1/1.5,vel:300,fogo:{preparo:.45,queima:.15,duracao:3,chao:2,raioChao:14},especial:{nome:"Onda de ossos",intervalo:10,pose:2,impacto:.95,mult:20,vel:105,inicio:76}},bruxa:{nome:"Alicce",estrelas:5,dano:15,ritmo:1,fixo:1/1.5,vel:280,podridao:{preparo:.45,dps:.25,duracao:4,raio:70,alvos:5,passa:1},especial:{nome:"Guerreiros de sombra",intervalo:10,pose:2,impacto:1.1,mult:7.5,guerreiros:{quantos:4,vida:8,vel:110,golpe:1,alcance:9,surge:.6,chefe:{dano:.09}}}}},eu=[6,.2],tu=[null,null,null,null],A0=(n,e)=>Math.min(e.duracao,Math.max(e.minimo,e.duracao/Math.sqrt(Math.max(1,n.vida/Sa(n.w??1))))),ba=10,nu=.075,Di=(n,e=1)=>Xt[n].dano*(1+nu*(Math.min(e,ba)-1)),ed=["Torre da direita","Torre da esquerda","Torre do portão","Menagem"],Ea=(n,e)=>Xt[n].fixo??Ic(e)*Xt[n].ritmo,w0=(n,e)=>Ea(n,e)/Ic(e),Ep=(n,e,t)=>Xt[n].forca!=null?Xt[n].forca*Di(n,e)/Xt[n].dano:Di(n,e)*w0(n,t),Tp=n=>n.guarnicao.reduce((e,t)=>e+(t?Ep(t,n.herois[t],n.niveis):0),0),Rs=10,R0=[{tipo:"mago",chance:.005},{tipo:"bruxa",chance:.005},{tipo:"elmo",chance:.015},{tipo:"elfa",chance:.015},{tipo:"roxo",chance:.055},{tipo:"verde",chance:.055},{tipo:"ouro",chance:.85}],Ap=100,wp=50,Rp=10,C0=1,P0=10,I0=100,Zc=10,td=n=>Lr(qi(n.recorde.estagio,n.recorde.onda))*40*ps,en={chuva:{nome:"Chuva de flechas",recarga:20,descricao:"Fere todos os inimigos"},oleo:{nome:"Óleo fervente",recarga:30,duracao:6,raio:135,descricao:"Queima e atrasa quem chega perto"},bencao:{nome:"Bênção",recarga:45,duracao:8,descricao:"Cura e dobra a cadência"}},us={raio:{nome:"Tempestade de raios",estrelas:3,recarga:18,alvos:3,mult:6,raio:28,intervalo:.18,descricao:"3 raios caem do céu"},nevasca:{nome:"Nevasca",estrelas:4,recarga:35,duracao:3,lento:.15,mult:1,descricao:"Congela todos os inimigos"},meteoro:{nome:"Meteoro",estrelas:5,recarga:40,mult:25,raio:35,queda:.8,descricao:"Impacto forte, fogo no chão e onda de força",fogo:{duracao:5,raio:42,queima:.05,queimaAlvo:2.5},onda:{vel:320,mult:8,minimo:.15,empurra:22}}};Object.assign(en,us);const Nc=10,Cp=.1,oh=(n,e)=>{var t;return 1+Cp*(Math.min(((t=n.poderes)==null?void 0:t[e])??1,Nc)-1)},L0=4,Jr=["chuva","oleo","bencao",null],Cs=(n,e)=>{var t;return!!en[e]&&(!us[e]||!!((t=n.poderes)!=null&&t[e]))},ch=n=>(n.poderesEquipados??Jr).filter(e=>e&&Cs(n,e)),N0=ch,Ta={moeda:{nome:"Moeda da sorte",estrelas:3,bonus:{ouro:[.06,.02]}},presa:{nome:"Presa de lobo",estrelas:3,bonus:{dano:[.05,.015]}},pedra:{nome:"Pedra da muralha",estrelas:3,bonus:{vida:[.06,.02]}},olho:{nome:"Olho de águia",estrelas:4,bonus:{critico:[.03,.005]}},brasa:{nome:"Coração de brasa",estrelas:4,bonus:{regen:[.004,5e-4]}},ampulheta:{nome:"Ampulheta",estrelas:4,bonus:{recarga:[.08,.01]}},coroa:{nome:"Coroa do bastião",estrelas:5,bonus:{dano:[.12,.03],ouro:[.12,.03]}}},Dc=10,D0=3,Mr=(n,e)=>Object.fromEntries(Object.entries(Ta[n].bonus).map(([t,[i,s]])=>[t,i+s*(Math.min(e,Dc)-1)]));function zs(n){var t;const e={dano:0,ouro:0,vida:0,critico:0,regen:0,recarga:0};for(const i of n.amuletosEquipados??[])if(i&&((t=n.amuletos)!=null&&t[i]))for(const[s,a]of Object.entries(Mr(i,n.amuletos[i])))e[s]+=a;return e}const O0=100,iu=10,cc=10,lh={dano:{nome:"Fúria",efeito:"de dano dos heróis e poderes",passo:.1},vida:{nome:"Fortaleza",efeito:"de vida da torre",passo:.1},ouro:{nome:"Cobiça",efeito:"de ouro",passo:.1},poderes:{nome:"Arcano",efeito:"de dano dos poderes",passo:.1},recarga:{nome:"Pressa",efeito:"na recarga dos poderes",passo:.05,menos:!0},especial:{nome:"Ímpeto",efeito:"na espera dos especiais 5★",passo:.03,menos:!0}},uh=(n,e)=>{var t;return Math.min(((t=n.extras)==null?void 0:t[e])??0,cc)},Ua=(n,e)=>lh[e].passo*uh(n,e),Pp=n=>10+5*n,Zr=n=>y0(n.niveis)*(1+zs(n).dano)*(1+Ua(n,"dano")),Wn=n=>S0(n.niveis)*(1+zs(n).vida)*(1+Ua(n,"vida")),os=n=>Math.min(1,bp(n.niveis)+zs(n).critico),su=n=>b0(n.niveis)+zs(n).regen,Ip=n=>(1+zs(n).ouro)*(1+Ua(n,"ouro")),hh=(n,e)=>en[e].recarga*(1-zs(n).recarga)*(1-Ua(n,"recarga")),Lp=n=>Zr(n)*(1+Ua(n,"poderes")),au={herois:{nome:"Heróis",chances:R0,g5:["mago","bruxa"],g4:["elmo","elfa"],g3:["verde","roxo"]},amuletos:{nome:"Amuletos",g5:["coroa"],g4:["olho","brasa","ampulheta"],g3:["moeda","presa","pedra"],chances:[{tipo:"coroa",chance:.01},{tipo:"olho",chance:.02},{tipo:"brasa",chance:.02},{tipo:"ampulheta",chance:.02},{tipo:"moeda",chance:.08},{tipo:"presa",chance:.08},{tipo:"pedra",chance:.08},{tipo:"ouro",chance:.69}]},poderes:{nome:"Poderes",g5:["meteoro"],g4:["nevasca"],g3:["raio"],chances:[{tipo:"meteoro",chance:.02},{tipo:"nevasca",chance:.08},{tipo:"raio",chance:.1},{tipo:"ouro",chance:.8}]}},U0=[1,1,2,2,3,3,4,4,5],Yo=n=>U0[Math.max(0,n-1)]??1/0,lc=n=>n==="amuletos"?Ta:n==="poderes"?us:Xt;function jc(n,e){const t=en[e],i=oh(n,e),s=5;return e==="meteoro"?(t.mult*2+t.onda.mult*.6*s)*i:e==="raio"?t.alvos*t.mult*1.2*i:e==="nevasca"?t.mult*t.duracao*s*i:e==="chuva"?dh*s:e==="oleo"?fh*t.duracao*3:0}const dh=8,fh=1.5,Np=.4;function F0(n,e){const t=Zr(n)*Ic(n.niveis)*E0(n.niveis)*Math.max(.01,Tp(n));let{estagio:i,onda:s}=n,a=0,r=0,o=0;const l=(x,m)=>{const p=qi(x,m);return di(m)?jl(p)/t<=gp*.8:Sa(p)*ps/t<=3},c=(x,m)=>{const p=qi(x,m);if(di(m))return{tempo:(jl(p)+qo*Sa(p))/t+6,ouro:Sp(p)+qo*Lr(p),mortos:qo+1};const v=yp(m);return{tempo:Math.max(v*_p+6,v*Sa(p)/t+2),ouro:v*Lr(p),mortos:v}},u=!!n.aguardandoChefe||di(s),h=di(s)?s-1:s;s=h;const d=c(i,h),f=l(i,h)?1:.5,g=Math.floor(e/d.tempo);return a=g*d.ouro*f*Ip(n),o=Math.floor(g*d.mortos*f),{ouro:Math.floor(a),ondas:r,mortos:o,estagio:i,onda:s,aguardandoChefe:u}}function nd(){return{versao:1,estagio:1,onda:1,ouro:0,niveis:{ataque:0,saude:0,velocidade:0,regeneracao:0,critico:0,fatorCritico:0,alcance:0},recorde:{estagio:1,onda:1},autoHabilidades:!1,aguardandoChefe:!1,progressao:2,mortos:0,cristais:I0,onix:O0,extras:{},herois:{verde:1},guarnicao:[null,null,"verde",null],giros:0,semComum:0,semRaro:0,semLendario:0,amuletos:{},amuletosEquipados:[null,null,null],poderes:{},poderesEquipados:[...Jr],garantias:{amuletos:{},poderes:{}},copias:{herois:{},amuletos:{},poderes:{}},castelosComprados:[],casteloEquipado:null,nome:"",avatar:"verde",arenaEquipada:null,resgatados:[],visto:Date.now()}}function Dp(n){const e={save:n,inimigos:[],flechas:[],textos:[],faiscas:[],timersHeroi:[.2,.45,0,.3],chamas:[],lancando:[null,null,null,null],raizes:[],feitico:[null,null,null,null],jatos:[null,null,null,null],especiais:[0,0,0,0].map(()=>({espera:10,pose:0,inicio:null,soltou:!0})),ondasEnergia:[],sombras:[],podres:[],efeitos:Object.fromEntries(Object.keys(en).map(t=>[t,0])),recargas:Object.fromEntries(Object.keys(en).map(t=>[t,0])),raios:[],meteoros:[],ondasMeteoro:[],torre:{vida:Wn(n)},timerAtaque:0,aviso:null,tempo:0,sons:[]};return Nr(e),e}function Nr(n){const{estagio:e,onda:t}=n.save;n.inimigos=[],n.flechas=[],n.fila=[];const i=qi(e,t);if(di(t)){n.fila.push({chefe:!0,w:i});for(let s=0;s<qo;s++)n.fila.push({chefe:!1,w:i});n.tempoChefe=gp;for(const s of Object.keys(n.recargas))n.recargas[s]=0}else{for(let s=0;s<yp(t);s++)n.fila.push({chefe:!1,w:i});n.tempoChefe=null}n.timerSurgir=.6}function B0(n,e){n.aviso={texto:e,ate:n.tempo+2.2}}function z0(n,{chefe:e,w:t}){const i=Math.PI/2+(Math.random()-.5)*xp,s=e?jl(t):Sa(t);n.inimigos.push({x:Math.cos(i)*Ns,y:Math.sin(i)*Ns,vida:s,vidaMax:s,chefe:e,w:t,dano:e?v0(t):vp(t),ouro:Math.ceil((e?Sp(t):Lr(t))*Ip(n.save)),velocidade:e?16:28+Math.random()*6,raio:e?8:4,golpe:0,tipo:Math.floor(Math.random()*3)})}function Op(n,e){const t=n.save;n.tempo+=e;for(const c of n.inimigos)c.px=c.x,c.py=c.y;for(const c of n.flechas)c.px=c.x,c.py=c.y;for(const c of n.sombras)c.px=c.x,c.py=c.y;const i=Wn(t),s=Zr(t);for(const c of Object.keys(n.recargas))n.recargas[c]=Math.max(0,n.recargas[c]-e);for(const c of Object.keys(n.efeitos))n.efeitos[c]=Math.max(0,n.efeitos[c]-e);if(n.chuvaDano&&n.efeitos.chuva<=1.5){const c=n.chuvaDano;n.chuvaDano=0,n.inimigos.forEach(u=>Tn(n,u,c,!0))}if(t.autoHabilidades&&n.inimigos.length){const c=new Set(ch(t)),u=d=>c.has(d)&&n.recargas[d]===0,h=n.inimigos.some(d=>d.chefe&&d.vida>0);u("chuva")&&(n.inimigos.length>=3||h)&&ws(n,"chuva"),u("oleo")&&n.inimigos.some(d=>Ni(d)<en.oleo.raio)&&ws(n,"oleo"),u("bencao")&&n.torre.vida<i*.6&&ws(n,"bencao"),u("raio")&&ws(n,"raio"),u("nevasca")&&(n.inimigos.length>=4||h)&&ws(n,"nevasca"),u("meteoro")&&(n.inimigos.length>=5||h)&&ws(n,"meteoro")}for(const c of n.meteoros){if((c.cai-=e)>0)continue;c.fim=!0,n.sons.push({tipo:"explosao"});for(const f of n.inimigos)f.vida>0&&Math.hypot(f.x-c.x,f.y-c.y)<=c.raio+f.raio&&(Tn(n,f,c.dano,!1),n.textos.push({x:f.x+(Math.random()-.5)*16,y:f.y-f.raio,texto:Gt(c.dano),vida:.9,critico:!0}));n.faiscas.push({x:c.x,y:c.y,vida:.35,critico:!0,fogo:!0}),n.explosoes=[...n.explosoes??[],{x:c.x,y:c.y,raio:c.raio,vida:.6}];const u=us.meteoro,h=u.fogo,d=u.onda;n.chamas.push({x:c.x,y:c.y,vida:h.duracao,total:h.duracao,raio:h.raio,dps:c.dano*h.queima,duracao:h.queimaAlvo}),n.ondasMeteoro.push({x:c.x,y:c.y,r:c.raio,max:Ns+Math.hypot(c.x,c.y),vel:d.vel,dano:c.dano*(d.mult/u.mult),atingidos:new Set,inicio:n.tempo})}n.meteoros=n.meteoros.filter(c=>!c.fim);for(const c of n.ondasMeteoro??[]){c.r+=c.vel*e;const u=us.meteoro.onda;for(const h of n.inimigos){if(h.vida<=0||c.atingidos.has(h))continue;const d=h.x-c.x,f=h.y-c.y,g=Math.hypot(d,f);if(g>c.r||g>c.max)continue;c.atingidos.add(h);const x=Math.max(u.minimo,1-g/c.max),m=c.dano*x;if(Tn(n,h,m,!1),n.textos.push({x:h.x+(Math.random()-.5)*16,y:h.y-h.raio,texto:Gt(m),vida:.8,critico:x>.6}),h.vida>0&&g>.01){const p=u.empurra*x*(h.chefe?.3:1);h.x+=d/g*p,h.y+=f/g*p;const v=Ni(h),y=Math.min(Ns,Math.max(rc(h),v));v>0&&(h.x*=y/v,h.y*=y/v)}}}n.ondasMeteoro&&(n.ondasMeteoro=n.ondasMeteoro.filter(c=>c.r<c.max));for(const c of n.raios){if(c.atraso>0){c.atraso-=e;continue}if(!c.bateu){c.bateu=!0,n.sons.push({tipo:"trovao"});for(const u of n.inimigos)u.vida>0&&Math.hypot(u.x-c.x,u.y-c.y)<=c.raio+u.raio&&(Tn(n,u,c.dano,!1),n.textos.push({x:u.x+(Math.random()-.5)*16,y:u.y-u.raio,texto:Gt(c.dano),vida:.9,raio:!0}))}c.vida-=e}n.raios=n.raios.filter(c=>c.atraso>0||c.vida>0),n.explosoes&&(n.explosoes=n.explosoes.filter(c=>(c.vida-=e)>0)),n.fila.length&&(n.timerSurgir-=e,n.timerSurgir<=0&&(z0(n,n.fila.shift()),n.timerSurgir=_p));for(const c of n.inimigos){const u=Ni(c),h=n.efeitos.oleo>0&&u<en.oleo.raio;h&&Tn(n,c,Lp(t)*fh*e,!1);const d=c.gelo&&c.gelo.ate>n.tempo?c.gelo:null;if(d){const v=d.dps*e;if(Tn(n,c,v,!1),d.acum+=v,(d.tick-=e)<=0&&(d.tick=.5,d.acum>=1&&n.textos.push({x:c.x+(Math.random()-.5)*16,y:c.y-c.raio,texto:Gt(d.acum),vida:.7,gelo:!0}),d.acum=0),c.vida<=0)continue}const f=c.fogo&&c.fogo.ate>n.tempo?c.fogo:null;if(f){const v=f.dps*e;if(Tn(n,c,v,!1),f.acum+=v,(f.tick-=e)<=0&&(f.tick=.5,f.acum>=1&&n.textos.push({x:c.x+(Math.random()-.5)*16,y:c.y-c.raio,texto:Gt(f.acum),vida:.7,fogo:!0}),f.acum=0),c.vida<=0)continue}const g=c.podre&&c.podre.ate>n.tempo?c.podre:null;if(g){const v=g.dps*e;if(Tn(n,c,v,!1),g.acum+=v,(g.tick-=e)<=0&&(g.tick=.5,g.acum>=1&&n.textos.push({x:c.x+(Math.random()-.5)*16,y:c.y-c.raio,texto:Gt(g.acum),vida:.7,podre:!0}),g.acum=0),c.vida<=0)continue}const x=c.preso&&c.preso.ate>n.tempo?c.preso:null;if(x){const v=x.dps*e;Tn(n,c,v,!1),x.acum+=v,(x.tick-=e)<=0&&(x.tick=.5,x.acum>=1&&n.textos.push({x:c.x+(Math.random()-.5)*16,y:c.y-c.raio,texto:Gt(x.acum),vida:.7,raizes:!0}),x.acum=0);continue}if(c.luta&&c.luta.ate>n.tempo&&!c.chefe)continue;const p=d?d.lento:1;if(u>rc(c)){const v=c.velocidade*(h?.5:1)*p*e;c.x-=c.x/u*v,c.y-=c.y/u*v}else c.golpe-=e*p,c.golpe<=0&&(n.torre.vida-=c.dano,n.torre.acerto=n.tempo,n.sons.push({tipo:"torre",chefe:c.chefe}),n.textos.push({x:(Math.random()-.5)*50,y:0,texto:`-${Gt(c.dano)}`,vida:1.1,torre:!0}),c.golpe=c.chefe?1.6:1.2)}const a=oc(t.niveis),r=n.inimigos.filter(c=>c.vida>0),o=n.efeitos.bencao>0?2:1,l=new Set(n.flechas.map(c=>c.alvo));t.guarnicao.forEach((c,u)=>{if(!c)return;const h=Xt[c].especial,d=n.especiais[u];if(h){if(d.espera=Math.max(0,d.espera-e),d.pose>0){if(d.pose-=e,!d.soltou&&h.pose-d.pose>=h.impacto){if(d.soltou=!0,h.guerreiros){H0(n,h,s*Di(c,t.herois[c])*h.mult);return}n.sons.push({tipo:"onda"}),n.ondasEnergia.push({raio:h.inicio??0,vel:h.vel,dano:s*Di(c,t.herois[c])*h.mult,atingidos:new Set,inicio:n.tempo})}return}if(d.espera===0&&n.inimigos.some(P=>P.vida>0)){d.espera=h.intervalo*(1-Ua(t,"especial")),d.pose=h.pose,d.inicio=n.tempo,d.soltou=!1,n.lancando[u]=null;return}}const[f,g]=vr[u],x=r.filter(P=>Math.hypot(P.x-f,P.y-g)<=a);if(Xt[c].gelo){k0(n,e,u,c,x,a,s,o);return}const m=n.lancando[u];if(m){if(n.tempo<m.solta)return;n.lancando[u]=null;const P=Xt[c];if(P.raizes){const q=P.raizes,V=s*Di(c,t.herois[c]);if(n.timersHeroi[u]=Math.max(0,1/Ea(c,t.niveis)-q.preparo),!r.length)return;n.sons.push({tipo:"raizes"});for(const X of r){if(X.vida<=0)continue;const B=Math.random()<os(t),K=V*(B?Hi(t.niveis):1),te=A0(X,q);Tn(n,X,K*q.inicial,!0,B),X.vida>0&&G0(n,X,K*q.dps,te),n.raizes.push({x:X.x,y:X.y,inicio:n.tempo,ate:n.tempo+te,alvo:X,chefe:X.chefe})}return}const N=m.alvo.vida>0?m.alvo:x.length?x.reduce((q,V)=>Ni(V)<Ni(q)?V:q):null;if(!N)return;const R=Math.random()<os(t),[z,W]=as[u];n.sons.push({tipo:P.podridao?"podridao":"fogo"}),n.flechas.push({x:z,y:W,alvo:N,dano:s*Di(c,t.herois[c])*(R?Hi(t.niveis):1),critico:R,arqueiro:u,vel:P.vel,fogo:P.fogo,podre:P.podridao}),n.timersHeroi[u]=Math.max(0,1/Ea(c,t.niveis)-(P.fogo??P.podridao).preparo);return}const p=Xt[c],[v,y]=as[u],M=p.raizes?r:x;if(n.timersHeroi[u]-=e*o,n.timersHeroi[u]>0||!M.length){n.timersHeroi[u]=Math.max(n.timersHeroi[u],0);return}const w=M.filter(P=>!l.has(P)),E=w.length?w:M,_=P=>Ni(P)+.35*Math.hypot(P.x-v,P.y-y),b=E.reduce((P,N)=>_(N)<_(P)?N:P);l.add(b);const C=Math.random()<os(t),A=s*Di(c,t.herois[c])*(C?Hi(t.niveis):1);if(p.fogo||p.raizes||p.podridao){const P=(p.fogo??p.raizes??p.podridao).preparo;n.lancando[u]={alvo:b,solta:n.tempo+P},n.feitico[u]={alvo:b,inicio:n.tempo,solta:n.tempo+P};return}else n.sons.push({tipo:p.especial?"magia":"arco"}),n.flechas.push({x:v,y,alvo:b,dano:A,critico:C,arqueiro:u,vel:p.vel});n.timersHeroi[u]=(p.fixo?1:.9+Math.random()*.2)/Ea(c,t.niveis)});for(const c of n.flechas){const u=c.alvo.x-c.x,h=c.alvo.y-c.y,d=Math.hypot(u,h),f=(c.vel??420)*e;if(d<=f||c.alvo.vida<=0){if(c.alvo.vida>0&&(n.sons.push({tipo:c.fogo?"brasa":c.podre?"gosma":c.critico?"critico":"acerto"}),Tn(n,c.alvo,c.dano,!0,c.critico),n.faiscas.push({x:c.alvo.x,y:c.alvo.y,vida:.35,critico:c.critico,fogo:!!c.fogo,podre:!!c.podre}),c.podre&&c.alvo.vida>0?Up(n,c.alvo,c.dano*c.podre.dps,c.podre):c.podre&&sd(n,c.alvo,c.dano*c.podre.dps,c.podre),c.fogo)){const g=c.dano*c.fogo.queima;c.alvo.vida>0&&id(n,c.alvo,g,c.fogo.duracao),n.chamas.push({x:c.alvo.x,y:c.alvo.y,vida:c.fogo.chao,total:c.fogo.chao,raio:c.fogo.raioChao,dps:g,duracao:c.fogo.duracao})}c.fim=!0}else c.x+=u/d*f,c.y+=h/d*f,c.ang=Math.atan2(h,u)}n.flechas=n.flechas.filter(c=>!c.fim);for(const c of n.ondasEnergia){c.raio+=c.vel*e;for(const u of n.inimigos)u.vida<=0||c.atingidos.has(u)||Ni(u)>c.raio||(c.atingidos.add(u),Tn(n,u,c.dano,!1),n.textos.push({x:u.x+(Math.random()-.5)*16,y:u.y-u.raio,texto:Gt(c.dano),vida:.9,critico:!0}),n.faiscas.push({x:u.x,y:u.y,vida:.35,critico:!0}))}n.ondasEnergia=n.ondasEnergia.filter(c=>c.raio<Ns+30);for(const c of n.chamas)for(const u of n.inimigos)u.vida>0&&Math.hypot(u.x-c.x,u.y-c.y)<=c.raio+u.raio&&id(n,u,c.dps,c.duracao);n.chamas=n.chamas.filter(c=>(c.vida-=e)>0),n.raizes=n.raizes.filter(c=>n.tempo<c.ate+.6),V0(n,e);for(const c of n.inimigos)c.vida<=0&&c.podre&&c.podre.ate>n.tempo&&sd(n,c,c.podre.dps,c.podre.tipo);if(n.podres=n.podres.filter(c=>n.tempo-c.inicio<1.2),n.inimigos=n.inimigos.filter(c=>c.vida>0),n.textos=n.textos.filter(c=>(c.vida-=e)>0),n.faiscas=n.faiscas.filter(c=>(c.vida-=e)>0),n.torre.vida=Math.min(i,n.torre.vida+i*su(t)*e),n.tempoChefe!=null&&(n.tempoChefe-=e),n.torre.vida<=0||n.tempoChefe!=null&&n.tempoChefe<=0){const c=di(t.onda);t.onda=Math.max(1,t.onda-1),c&&(t.aguardandoChefe=!0),n.torre.vida=i,(n.tempoChefe==null||n.tempoChefe>0)&&(n.torre.queda=n.tempo),c&&B0(n,"O chefe venceu: fortaleça a torre"),Nr(n);return}if(!n.fila.length&&!n.inimigos.length){if(di(t.onda)&&t.estagio>=t.recorde.estagio&&(t.onix=(t.onix??0)+iu,n.textos.push({x:0,y:70,texto:`+${iu} ônix`,vida:1.6,onix:!0})),t.cristais=(t.cristais??0)+(di(t.onda)&&t.estagio>=t.recorde.estagio?P0:C0),di(t.onda)){t.estagio++,t.onda=1,n.torre.vida=i;for(const c of Object.keys(n.recargas))n.recargas[c]=0}else t.aguardandoChefe&&t.onda===$i-1||(t.onda=Math.min($i,t.onda+1));qi(t.estagio,t.onda)>qi(t.recorde.estagio,t.recorde.onda)&&(t.recorde={estagio:t.estagio,onda:t.onda}),Nr(n)}}const Ni=n=>Math.hypot(n.x,n.y);function k0(n,e,t,i,s,a,r,o){var v;const l=n.save,c=Xt[i],u=(v=n.jatos)[t]??(v[t]={alvo:null,ativo:!1,som:0});if(u.ativo=s.length>0,!u.ativo){u.alvo=null,u.som=0;return}(!u.alvo||u.alvo.vida<=0||!s.includes(u.alvo))&&(u.alvo=s.reduce((y,M)=>Ni(M)<Ni(y)?M:y)),(u.som-=e)<=0&&(n.sons.push({tipo:"gelo"}),u.som=.9);let h,d,f,g;const x=tu[t];if(x)({x:h,y:d,dx:f,dy:g}=x);else{[h,d]=as[t];const y=Math.hypot(u.alvo.x-h,u.alvo.y-d)||1;f=(u.alvo.x-h)/y,g=(u.alvo.y-d)/y}const m=1/(Ea(i,l.niveis)*o),p=r*Di(i,l.herois[i]);for(const y of n.inimigos){if(y.vida<=0)continue;const M=y.x-h,w=y.y-d,E=M*f+w*g;if(E<0||E>a||Math.abs(M*g-w*f)>eu[0]+E*eu[1]+y.raio||(y.jato??(y.jato=[0,0,0,0]),n.tempo<y.jato[t]))continue;y.jato[t]=n.tempo+m;const _=Math.random()<os(l),b=p*(_?Hi(l.niveis):1);Tn(n,y,b,!0,_),y.vida>0&&Fp(n,y,c.gelo,b)}}function id(n,e,t,i){const s=e.fogo&&e.fogo.ate>n.tempo?e.fogo:null;e.fogo={ate:Math.max((s==null?void 0:s.ate)??0,n.tempo+i),dps:Math.max((s==null?void 0:s.dps)??0,t),acum:(s==null?void 0:s.acum)??0,tick:(s==null?void 0:s.tick)??.5}}function Up(n,e,t,i){const s=e.podre&&e.podre.ate>n.tempo?e.podre:null;e.podre={ate:Math.max((s==null?void 0:s.ate)??0,n.tempo+i.duracao),dps:Math.max((s==null?void 0:s.dps)??0,t),acum:(s==null?void 0:s.acum)??0,tick:(s==null?void 0:s.tick)??.5,tipo:i}}function sd(n,e,t,i){if(e.contagiou)return;e.contagiou=!0,n.podres.push({x:e.x,y:e.y,inicio:n.tempo,raio:i.raio});const s=a=>Math.hypot(a.x-e.x,a.y-e.y);n.inimigos.filter(a=>a.vida>0&&s(a)<=i.raio).sort((a,r)=>s(a)-s(r)).slice(0,i.alvos).forEach(a=>Up(n,a,t*i.passa,i))}function H0(n,e,t){const i=e.guerreiros;n.sons.push({tipo:"sombras"});for(let s=0;s<i.quantos;s++){const a=Math.PI/2+((s+.5)/i.quantos-.5)*xp,r=rc({x:Math.cos(a),y:Math.sin(a),raio:4})+14,o=Math.cos(a)*r,l=Math.sin(a)*r;n.sombras.push({x:o,y:l,px:o,py:l,inicio:n.tempo,ate:n.tempo+i.vida,alvo:null,golpe:i.golpe*.5,dano:t,w:i,lutando:!1})}}function V0(n,e){n.sombras=n.sombras.filter(t=>n.tempo<t.ate);for(const t of n.sombras){if(t.lutando=!1,n.tempo-t.inicio<t.w.surge)continue;if(!t.alvo||t.alvo.vida<=0||!n.inimigos.includes(t.alvo)){const c=new Set(n.sombras.filter(h=>h!==t).map(h=>h.alvo)),u=h=>Math.hypot(h.x-t.x,h.y-t.y)+(c.has(h)?120:0);if(t.alvo=n.inimigos.reduce((h,d)=>d.vida>0&&(!h||u(d)<u(h))?d:h,null),!t.alvo)continue}const i=t.alvo,s=i.x-t.x,a=i.y-t.y,r=Math.hypot(s,a)||1,o=t.w.alcance+i.raio;if(r>o+1){const c=Math.min(t.w.vel*e,r-o);t.x+=s/r*c,t.y+=a/r*c;continue}if(t.lutando=!0,i.luta={ate:n.tempo+.15,com:t},(t.golpe-=e)>0)continue;t.golpe+=t.w.golpe;const l=Math.random()<os(n.save);Tn(n,i,t.dano*(i.chefe?t.w.chefe.dano:1)*(l?Hi(n.save.niveis):1),!0,l),n.sons.push({tipo:"acerto"}),n.faiscas.push({x:i.x,y:i.y,vida:.35,critico:!1,sombra:!0})}}function G0(n,e,t,i){const s=e.preso&&e.preso.ate>n.tempo?e.preso:null;e.preso={ate:Math.max((s==null?void 0:s.ate)??0,n.tempo+i),dps:Math.max((s==null?void 0:s.dps)??0,t),acum:(s==null?void 0:s.acum)??0,tick:(s==null?void 0:s.tick)??.5}}function Fp(n,e,t,i){const s=e.gelo&&e.gelo.ate>n.tempo?e.gelo:null;e.gelo={ate:n.tempo+t.duracao,lento:t.lento,dps:Math.max((s==null?void 0:s.dps)??0,i*t.dano),acum:(s==null?void 0:s.acum)??0,tick:(s==null?void 0:s.tick)??.5}}function Tn(n,e,t,i,s=!1){if(e.vida<=0)return;const a=Math.max(0,Math.min(t,e.vida));e.vida-=t,e.ouroDevido=(e.ouroDevido??0)+e.ouro*a/e.vidaMax;const r=e.vida<=0?e.ouro-(e.ouroPago??0):Math.floor(e.ouroDevido-(e.ouroPago??0));r>0&&(n.save.ouro+=r,e.ouroPago=(e.ouroPago??0)+r),i&&s?n.textos.push({x:e.x+(Math.random()-.5)*16,y:e.y-e.raio,texto:`CRIT ${Gt(t)}`,vida:.9,critico:!0}):i&&e.chefe&&e.vida>0&&n.textos.push({x:e.x+(Math.random()-.5)*16,y:e.y-e.raio,texto:Gt(t),vida:.6}),e.vida<=0&&(n.save.mortos++,n.textos.push({x:e.x,y:e.y,texto:`+${Gt(e.ouro)}`,vida:.9,ouro:!0}))}function W0(n){const e=n.save;e.aguardandoChefe&&(e.aguardandoChefe=!1,e.onda=$i,n.torre.vida=Wn(e),Nr(n))}function X0(n,e){const t=n.save;return!Number.isInteger(e)||e<1||e>t.recorde.estagio||e===t.estagio?!1:(t.estagio=e,t.onda=1,t.aguardandoChefe=!1,n.torre.vida=Wn(t),n.sombras=[],n.chamas=[],n.raizes=[],n.podres=[],Nr(n),!0)}function ws(n,e){const t=n.save;if(n.recargas[e]>0||!ch(t).includes(e))return!1;const i=Lp(t),s=en[e],a=n.inimigos.filter(o=>o.vida>0);if(us[e]&&!a.length)return!1;const r=oh(t,e);if(e==="chuva"&&(n.chuvaDano=i*dh,n.efeitos.chuva=2.2),e==="oleo"&&(n.efeitos.oleo=s.duracao),e==="bencao"){const o=Wn(t);n.torre.vida=Math.min(o,n.torre.vida+o*Np),n.efeitos.bencao=s.duracao}if(e==="raio"){const o=i*s.mult*r,l=[...a].sort(()=>Math.random()-.5);for(let c=0;c<s.alvos;c++){const u=l[c],h=l[c%l.length],d=Math.random()*Math.PI*2,f=30+Math.random()*40,g=u?u.x:h.x+Math.cos(d)*f,x=u?u.y:h.y+Math.sin(d)*f;n.raios.push({x:g,y:x,atraso:c*s.intervalo,vida:.75,total:.75,dano:o,raio:s.raio,bateu:!1})}}if(e==="nevasca"){for(const o of a)Fp(n,o,{duracao:s.duracao,lento:s.lento,dano:1},i*s.mult*r);n.efeitos.nevasca=s.duracao}if(e==="meteoro"){const o=c=>a.filter(u=>Math.hypot(u.x-c.x,u.y-c.y)<=s.raio).length+(c.chefe?100:0),l=a.reduce((c,u)=>o(u)>o(c)?u:c);n.meteoros.push({x:l.x,y:l.y,cai:s.queda,total:s.queda,dano:i*s.mult*r,raio:s.raio})}return n.recargas[e]=hh(t,e),n.sons.push({tipo:e}),!0}function $0(n,e){const t=n.save,i=uh(t,e),s=Pp(i);if(i>=cc||(t.onix??0)<s)return!1;const a=Wn(t);return t.onix-=s,t.extras={...t.extras,[e]:i+1},n.torre.vida+=Wn(t)-a,!0}function q0(n,e){const t=n.save,i=t.niveis[e],s=Ql(e,i),a=ls[e].maximo;if(t.ouro<s||a&&i>=a)return!1;const r=Wn(t);return t.ouro-=s,t.niveis[e]++,e==="saude"&&(n.torre.vida+=Wn(t)-r),!0}const Qc=n=>n[Math.floor(Math.random()*n.length)];function Y0(n,e,t="herois"){var u,h;{if(n.cristais<Rs*e)return null;n.cristais-=Rs*e}const i=au[t],s=lc(t);n.garantias??(n.garantias={amuletos:{},poderes:{}});const a=t==="herois"?n:(u=n.garantias)[t]??(u[t]={}),r=t==="herois"?n.herois:t==="amuletos"?n.amuletos??(n.amuletos={}):n.poderes??(n.poderes={}),o=t==="herois"?ba:t==="amuletos"?Dc:Nc,l=d=>d==="ouro"?0:s[d].estrelas,c=[];for(let d=0;d<e;d++){let f=Math.random(),g="ouro";for(const p of i.chances){if(f<p.chance){g=p.tipo;break}f-=p.chance}if(n.giros=(n.giros??0)+1,a.semLendario=(a.semLendario??0)+1,a.semLendario>=Ap&&(g=Qc(i.g5)),l(g)===5&&(a.semLendario=0),a.semRaro=(a.semRaro??0)+1,a.semRaro>=wp&&l(g)<4&&(g=Qc(i.g4)),l(g)===4&&(a.semRaro=0),a.semComum=(a.semComum??0)+1,a.semComum>=Rp&&g==="ouro"&&(g=Qc(i.g3)),l(g)===3&&(a.semComum=0),t==="herois")for(const[p,v,y]of[[4,i.g4,"proximo4"],[5,i.g5,"proximo5"]])l(g)===p&&(a[y]&&v.includes(a[y])&&(g=a[y]),a[y]=(r[g]??0)>0?v.find(M=>M!==g)??null:null);if(g==="ouro"){const p=td(n);n.ouro+=p,c.push({banner:t,tipo:g,ouro:p});continue}const x=r[g]??0;if(x>=o){const p=td(n)*5;n.ouro+=p,c.push({banner:t,tipo:g,ouro:p,maximo:!0});continue}n.copias??(n.copias={});const m=(h=n.copias)[t]??(h[t]={});if(x){const p=Yo(x),v=(m[g]??0)+1;v>=p?(r[g]=x+1,m[g]=0,c.push({banner:t,tipo:g,nivel:x+1,subiu:!0,copias:0,precisa:Yo(x+1)})):(m[g]=v,c.push({banner:t,tipo:g,nivel:x,copias:v,precisa:p}));continue}if(r[g]=1,!x&&t==="herois"){const p=n.guarnicao.indexOf(null);p>=0&&(n.guarnicao[p]=g)}if(!x&&t==="poderes"){n.poderesEquipados??(n.poderesEquipados=[...Jr]);const p=n.poderesEquipados.indexOf(null);p>=0&&(n.poderesEquipados[p]=g)}if(!x&&t==="amuletos"){n.amuletosEquipados??(n.amuletosEquipados=[null,null,null]);const p=n.amuletosEquipados.indexOf(null);p>=0&&(n.amuletosEquipados[p]=g)}c.push({banner:t,tipo:g,novo:!0,nivel:1,copias:0,precisa:Yo(1)})}return c}function Qr(n,e,t){const i=n.poderesEquipados??(n.poderesEquipados=[...Jr]),s=i[e];if(t&&!Cs(n,t))return!1;const a=t?i.indexOf(t):-1;return a>=0&&(i[a]=s),i[e]=t,!0}function ad(n,e,t){var r;const i=n.amuletosEquipados??(n.amuletosEquipados=[null,null,null]),s=i[e];if(t&&!((r=n.amuletos)!=null&&r[t]))return!1;const a=t?i.indexOf(t):-1;return a>=0&&(i[a]=s),i[e]=t,!0}function rd(n,e,t){const i=n.guarnicao,s=i[e];if(t&&!n.herois[t]||!t&&i.filter(Boolean).length<=1)return!1;const a=t?i.indexOf(t):-1;return a>=0&&(i[a]=s),i[e]=t,!0}const K0=10,Gt=n=>Ps(n/K0);function Ps(n){if(n<10&&n>0&&n%1)return(Math.floor(n*10)/10||.1).toString().replace(".",",");if(n<1e3)return String(Math.floor(n));const e=["K","M","B","T","Qa","Qi"];let t=-1;for(;n>=1e3&&t<e.length-1;)n/=1e3,t++;return(n<10?n.toFixed(2):n<100?n.toFixed(1):Math.floor(n)).toString().replace(".",",")+e[t]}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ph="188",J0=0,od=1,Z0=2,Ko=1,Bp=2,yr=3,hs=0,yn=1,$t=2,Aa=0,Vi=1,dn=2,cd=3,ld=4,j0=5,ga=100,Q0=101,eg=102,tg=103,ng=104,ig=200,sg=201,ag=202,rg=203,zp=204,kp=205,og=206,cg=207,lg=208,ug=209,hg=210,dg=211,fg=212,pg=213,mg=214,ru=0,ou=1,cu=2,Dr=3,lu=4,uu=5,hu=6,du=7,Hp=0,gg=1,_g=2,Gi=0,Vp=1,Gp=2,Wp=3,mh=4,Xp=5,$p=6,qp=7,ud="attached",xg="detached",Yp=300,ds=301,Os=302,Jo=303,Zo=304,Pa=1e3,fi=1001,uc=1002,Ut=1003,jo=1004,fu=1005,fn=1006,Kp=1007,fs=1008,On=1009,Jp=1010,Zp=1011,Or=1012,gh=1013,xi=1014,Un=1015,vi=1016,_h=1017,xh=1018,Ia=1020,jp=35902,Qp=35899,em=1021,tm=1022,Zn=1023,Yi=1026,Oi=1027,ks=1028,vh=1029,Us=1030,Mh=1031,yh=1033,Qo=33776,ec=33777,tc=33778,nc=33779,pu=35840,mu=35841,gu=35842,_u=35843,xu=36196,vu=37492,Mu=37496,yu=37488,Su=37489,hc=37490,bu=37491,Eu=37808,Tu=37809,Au=37810,wu=37811,Ru=37812,Cu=37813,Pu=37814,Iu=37815,Lu=37816,Nu=37817,Du=37818,Ou=37819,Uu=37820,Fu=37821,Bu=36492,zu=36494,ku=36495,Hu=36283,Vu=36284,dc=36285,Gu=36286,nm=2200,vg=2201,Mg=2202,Ur=2300,Fr=2301,el=2302,hd=2303,_a=2400,xa=2401,fc=2402,Sh=2500,im=2501,yg=0,sm=1,Wu=2,Sg=3200,pc=0,bg=1,rs="",Bt="srgb",Bn="srgb-linear",mc="linear",Nt="srgb",tl=7680,Eg=519,Tg=512,Ag=513,wg=514,am=515,Rg=516,Cg=517,rm=518,om=519,cm=35044,dd="300 es",jn=2e3,Br=2001;function Pg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function lm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ig(){const n=zr("canvas");return n.style.display="block",n}const fd={};function gc(...n){const e="THREE."+n.shift();console.log(e,...n)}function um(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=um(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function at(...n){n=um(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qn(...n){const e=n.join(" ");e in fd||(fd[e]=!0,Ze(...n))}function Lg(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Ng={[ru]:ru,[cu]:hu,[lu]:lu,[Dr]:uu,[ou]:ou,[hu]:cu,[du]:du,[uu]:Dr};class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let pd=1234567;const Tr=Math.PI/180,La=180/Math.PI;function ti(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function bh(n,e){return(n%e+e)%e}function Dg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Og(n,e,t){return n!==e?(t-n)/(e-n):0}function Ar(n,e,t){return(1-t)*n+t*e}function Ug(n,e,t,i){return Ar(n,e,1-Math.exp(-t*i))}function Fg(n,e=1){return e-Math.abs(bh(n,e*2)-e)}function Bg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function zg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function kg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Hg(n,e){return n+Math.random()*(e-n)}function Vg(n){return n*(.5-Math.random())}function Gg(n){n!==void 0&&(pd=n);let e=pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wg(n){return n*Tr}function Xg(n){return n*La}function $g(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function qg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function _c(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Yg(n,e,t,i,s){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),u=r((e+i)/2),h=a((e-i)/2),d=r((e-i)/2),f=a((i-e)/2),g=r((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*u,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eh(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Th(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Ds={DEG2RAD:Tr,RAD2DEG:La,generateUUID:ti,clamp:yt,euclideanModulo:bh,mapLinear:Dg,inverseLerp:Og,lerp:Ar,damp:Ug,pingpong:Fg,smoothstep:Bg,smootherstep:zg,randInt:kg,randFloat:Hg,randFloatSpread:Vg,seededRandom:Gg,degToRad:Wg,radToDeg:Xg,isPowerOfTwo:$g,ceilPowerOfTwo:qg,floorPowerOfTwo:_c,setQuaternionFromProperEuler:Yg,normalize:Th,denormalize:Eh},$h=class $h{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$h.prototype.isVector2=!0;let pe=$h;class _n{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=a[r+0],f=a[r+1],g=a[r+2],x=a[r+3];if(h!==x||l!==d||c!==f||u!==g){let m=l*d+c*f+u*g+h*x;m<0&&(d=-d,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,o=Math.sin(o*v)/y,l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+x*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+x*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(a/2),d=l(i/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qh=class qh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),u=2*(o*t-a*s),h=2*(a*i-r*t);return this.x=t+l*c+r*h-o*u,this.y=i+l*u+o*c-a*h,this.z=s+l*h+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qh.prototype.isVector3=!0;let O=qh;const nl=new O,md=new _n,Yh=class Yh{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],M=s[7],w=s[2],E=s[5],_=s[8];return a[0]=r*x+o*v+l*w,a[3]=r*m+o*y+l*E,a[6]=r*p+o*M+l*_,a[1]=c*x+u*v+h*w,a[4]=c*m+u*y+h*E,a[7]=c*p+u*M+h*_,a[2]=d*x+f*v+g*w,a[5]=d*m+f*y+g*E,a[8]=d*p+f*M+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*r-o*c,d=o*l-u*a,f=c*a-r*l,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*r)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(r*t-i*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(il.makeScale(e,t)),this}rotate(e){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(il.makeRotation(-e)),this}translate(e,t){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yh.prototype.isMatrix3=!0;let ut=Yh;const il=new ut,gd=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kg(){const n={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Nt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Nt&&(s.r=wa(s.r),s.g=wa(s.g),s.b=wa(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?mc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bn]:{primaries:e,whitePoint:i,transfer:mc,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}const Tt=Kg();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qs;class Jg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qs===void 0&&(qs=zr("canvas")),qs.width=e.width,qs.height=e.height;const s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Wi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zg=0;class Ah{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(sl(s[r].image)):a.push(sl(s[r]))}else a=sl(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let jg=0;const al=new O;class an extends ms{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,i=fi,s=fi,a=fn,r=fs,o=Zn,l=On,c=an.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ti(),this.name="",this.source=new Ah(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pa:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pa:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Yp;an.DEFAULT_ANISOTROPY=1;const Kh=class Kh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=yt(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(f+1)/2,w=(p+1)/2,E=(u+d)/4,_=(h+x)/4,b=(g+m)/4;return y>M&&y>w?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=E/i,a=_/i):M>w?M<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),i=E/s,a=b/s):w<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),i=_/a,s=b/a),this.set(i,s,a,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kh.prototype.isVector4=!0;let Ct=Kh;class Qg extends ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new an({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ah(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends Qg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class hm extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class e_ extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Cc=class Cc{constructor(e,t,i,s,a,r,o,l,c,u,h,d,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,u,h,d,f,g,x,m)}set(e,t,i,s,a,r,o,l,c,u,h,d,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),a=1/Ys.setFromMatrixColumn(e,1).length(),r=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const d=r*u,f=r*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-r*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*u,t[9]=x-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*u,f=r*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){const d=r*l,f=r*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=r*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t_,e,n_)}lookAt(e,t,i){const s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ji.crossVectors(i,Pn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ji.crossVectors(i,Pn)),Ji.normalize(),eo.crossVectors(Pn,Ji),s[0]=Ji.x,s[4]=eo.x,s[8]=Pn.x,s[1]=Ji.y,s[5]=eo.y,s[9]=Pn.y,s[2]=Ji.z,s[6]=eo.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],y=i[7],M=i[11],w=i[15],E=s[0],_=s[4],b=s[8],C=s[12],A=s[1],P=s[5],N=s[9],R=s[13],z=s[2],W=s[6],q=s[10],V=s[14],X=s[3],B=s[7],K=s[11],te=s[15];return a[0]=r*E+o*A+l*z+c*X,a[4]=r*_+o*P+l*W+c*B,a[8]=r*b+o*N+l*q+c*K,a[12]=r*C+o*R+l*V+c*te,a[1]=u*E+h*A+d*z+f*X,a[5]=u*_+h*P+d*W+f*B,a[9]=u*b+h*N+d*q+f*K,a[13]=u*C+h*R+d*V+f*te,a[2]=g*E+x*A+m*z+p*X,a[6]=g*_+x*P+m*W+p*B,a[10]=g*b+x*N+m*q+p*K,a[14]=g*C+x*R+m*V+p*te,a[3]=v*E+y*A+M*z+w*X,a[7]=v*_+y*P+M*W+w*B,a[11]=v*b+y*N+M*q+w*K,a[15]=v*C+y*R+M*V+w*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=l*f-c*d,y=o*f-c*h,M=o*d-l*h,w=r*f-c*u,E=r*d-l*u,_=r*h-o*u;return t*(x*v-m*y+p*M)-i*(g*v-m*w+p*E)+s*(g*y-x*w+p*_)-a*(g*M-x*E+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*o-i*r,y=t*l-s*r,M=t*c-a*r,w=i*l-s*o,E=i*c-a*o,_=s*c-a*l,b=u*x-h*g,C=u*m-d*g,A=u*p-f*g,P=h*m-d*x,N=h*p-f*x,R=d*p-f*m,z=v*R-y*N+M*P+w*A-E*C+_*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/z;return e[0]=(o*R-l*N+c*P)*W,e[1]=(s*N-i*R-a*P)*W,e[2]=(x*_-m*E+p*w)*W,e[3]=(d*E-h*_-f*w)*W,e[4]=(l*A-r*R-c*C)*W,e[5]=(t*R-s*A+a*C)*W,e[6]=(m*M-g*_-p*y)*W,e[7]=(u*_-d*M+f*y)*W,e[8]=(r*N-o*A+c*b)*W,e[9]=(i*A-t*N-a*b)*W,e[10]=(g*E-x*M+p*v)*W,e[11]=(h*M-u*E-f*v)*W,e[12]=(o*C-r*P-l*b)*W,e[13]=(t*P-i*C+s*b)*W,e[14]=(x*y-g*w-m*v)*W,e[15]=(u*w-h*y+d*v)*W,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,h=o+o,d=a*c,f=a*u,g=a*h,x=r*u,m=r*h,p=o*h,v=l*c,y=l*u,M=l*h,w=i.x,E=i.y,_=i.z;return s[0]=(1-(x+p))*w,s[1]=(f+M)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+y)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Ys.set(s[0],s[1],s[2]).length();const o=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Xn.copy(this);const c=1/r,u=1/o,h=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=jn,l=!1){const c=this.elements,u=2*a/(t-e),h=2*a/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let g,x;if(l)g=a/(r-a),x=r*a/(r-a);else if(o===jn)g=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Br)g=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=jn,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,x;if(l)g=1/(r-a),x=r/(r-a);else if(o===jn)g=-2/(r-a),x=-(r+a)/(r-a);else if(o===Br)g=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Cc.prototype.isMatrix4=!0;let ft=Cc;const Ys=new O,Xn=new ft,t_=new O(0,0,0),n_=new O(1,1,1),Ji=new O,eo=new O,Pn=new O,xd=new ft,vd=new _n;class Ki{constructor(e=0,t=0,i=0,s=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class dm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let i_=0;const Md=new O,Ks=new _n,Ai=new ft,to=new O,Za=new O,s_=new O,a_=new _n,yd=new O(1,0,0),Sd=new O(0,1,0),bd=new O(0,0,1),Ed={type:"added"},r_={type:"removed"},Js={type:"childadded",child:null},rl={type:"childremoved",child:null};let ol=!0,cl=!0;class jt extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new O,t=new Ki,i=new _n,s=new O(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ut}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=ol,this.matrixWorldAutoUpdate=cl,this.matrixWorldNeedsUpdate=!1,this.layers=new dm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?to.copy(e):to.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Za,to,this.up):Ai.lookAt(to,Za,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),Js.child=e,this.dispatchEvent(Js),Js.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r_),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,s_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,a_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ol}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ol=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl=e}}jt.DEFAULT_UP=new O(0,1,0);class Et extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const o_={type:"move"};class ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},xs={h:0,s:0,l:0};function ul(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Tt.workingColorSpace){if(e=bh(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=ul(r,a,e+1/3),this.g=ul(r,a,e),this.b=ul(r,a,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function i(a){a!==void 0&&parseFloat(a)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const i=fm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Tt.workingToColorSpace(mn.copy(this),e),Math.round(yt(mn.r*255,0,255))*65536+Math.round(yt(mn.g*255,0,255))*256+Math.round(yt(mn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(mn.copy(this),t);const i=mn.r,s=mn.g,a=mn.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case i:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-i)/h+2;break;case a:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Bt){Tt.workingToColorSpace(mn.copy(this),e);const t=mn.r,i=mn.g,s=mn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(xs),$n.s===0&&($n.h=xs.h),xs.s===0&&(xs.h=$n.h);const i=Ar($n.h,xs.h,t),s=Ar($n.s,xs.s,t),a=Ar($n.l,xs.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new ke;ke.NAMES=fm;class Td extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const qn=new O,wi=new O,hl=new O,Ri=new O,Zs=new O,js=new O,Ad=new O,dl=new O,fl=new O,pl=new O,ml=new Ct,gl=new Ct,_l=new Ct;class Ui{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){qn.subVectors(s,t),wi.subVectors(i,t),hl.subVectors(e,t);const r=qn.dot(qn),o=qn.dot(wi),l=qn.dot(hl),c=wi.dot(wi),u=wi.dot(hl),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(r*u-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ri.x),l.addScaledVector(r,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return ml.setScalar(0),gl.setScalar(0),_l.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,i),_l.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ml,a.x),r.addScaledVector(gl,a.y),r.addScaledVector(_l,a.z),r}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),wi.subVectors(e,t),qn.cross(wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),qn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Ui.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;Zs.subVectors(s,i),js.subVectors(a,i),dl.subVectors(e,i);const l=Zs.dot(dl),c=js.dot(dl);if(l<=0&&c<=0)return t.copy(i);fl.subVectors(e,s);const u=Zs.dot(fl),h=js.dot(fl);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(Zs,r);pl.subVectors(e,a);const f=Zs.dot(pl),g=js.dot(pl);if(g>=0&&f<=g)return t.copy(a);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(js,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Ad.subVectors(a,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Ad,o);const p=1/(m+x+d);return r=x*p,o=d*p,t.copy(i).addScaledVector(Zs,r).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ni{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Yn):Yn.fromBufferAttribute(a,r),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ja),io.subVectors(this.max,ja),Qs.subVectors(e.a,ja),ea.subVectors(e.b,ja),ta.subVectors(e.c,ja),!xl(c_,Qs,ea,ta,io)))return!1;Zi.subVectors(ea,Qs),ji.subVectors(ta,ea),vs.subVectors(Qs,ta);let t=[0,-Zi.z,Zi.y,0,-ji.z,ji.y,0,-vs.z,vs.y,Zi.z,0,-Zi.x,ji.z,0,-ji.x,vs.z,0,-vs.x,-Zi.y,Zi.x,0,-ji.y,ji.x,0,-vs.y,vs.x,0];return xl(t,Qs,ea,ta,io)?(so.crossVectors(Zi,ji),t=[so.x,so.y,so.z],xl(t,Qs,ea,ta,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ci=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,no=new ni,Qs=new O,ea=new O,ta=new O,Zi=new O,ji=new O,vs=new O,ja=new O,io=new O,so=new O,Ms=new O,c_=[1,0,0,0,1,0,0,0,1];function xl(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Ms.fromArray(n,a);const o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),u=i.dot(Ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const nn=new O,ao=new pe;let l_=0;class Zt extends ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cm,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Th(e,this.array)}}class pm extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class mm extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wt extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const u_=new ni,Qa=new O,vl=new O;class Si{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):u_.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);const t=Qa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(vl)),this.expandByPoint(Qa.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let h_=0;const kn=new ft,Ml=new jt,na=new O,In=new ni,er=new ni,ri=new O,ro=new O,oo=new O;class zt extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pg(e)?mm:pm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ut().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return Ml.lookAt(e),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new wt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];In.setFromBufferAttribute(a),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,In.min),oo.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];er.setFromBufferAttribute(o),this.morphTargetsRelative?(ro.addVectors(In.min,er.min),oo.addVectors(In.max,er.max),In.expandByPoint(ro),In.expandByPoint(oo)):(In.expandByPoint(er.min),In.expandByPoint(er.max))}In.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)ri.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(ri));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ri.fromBufferAttribute(o,c),l&&(na.fromBufferAttribute(e,c),ri.add(na)),s=Math.max(s,i.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;const u=new O,h=new O,d=new O,f=new pe,g=new pe,x=new pe,m=new O,p=new O;function v(C,A,P){c[C]=c[A]=c[P]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),f.fromBufferAttribute(a,C),g.fromBufferAttribute(a,A),x.fromBufferAttribute(a,P),h.sub(u),d.sub(u),g.sub(f),x.sub(f);const N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(N),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(N),o[C].add(m),o[A].add(m),o[P].add(m),l[C].add(p),l[A].add(p),l[P].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,A=y.length;C<A;++C){const P=y[C],N=P.start,R=P.count;for(let z=N,W=Math.min(e.count,N+R);z<W;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const M=new O,w=new O,E=new O,_=new O;function b(C){E.fromBufferAttribute(s,C),_.copy(E);const A=o[C];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),w.crossVectors(_,A);const N=w.dot(l[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,A=i.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new O,a=new O,r=new O,o=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Zt(d,u,h)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cm,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=wd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function wd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ti()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const vn=new O;class kr{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){gc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new kr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Th(e,this.data.array)}}const yl=new O,d_=new O,f_=new ut;class ss{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=yl.subVectors(i,t).cross(d_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(yl),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||f_.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let p_=0;class Fn extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Vi,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zp,this.blendDst=kp,this.blendEquation=ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ss().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Mi extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ia;const tr=new O,sa=new O,aa=new O,ra=new pe,nr=new pe,_m=new ft,co=new O,ir=new O,lo=new O,Rd=new pe,Sl=new pe,Cd=new pe;class mi extends jt{constructor(e=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new zt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gm(t,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new kr(i,3,0,!1)),ia.setAttribute("uv",new kr(i,2,3,!1))}this.geometry=ia,this.material=e,this.center=new pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),_m.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-aa.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;uo(co.set(-.5,-.5,0),aa,r,sa,s,a),uo(ir.set(.5,-.5,0),aa,r,sa,s,a),uo(lo.set(.5,.5,0),aa,r,sa,s,a),Rd.set(0,0),Sl.set(1,0),Cd.set(1,1);let o=e.ray.intersectTriangle(co,ir,lo,!1,tr);if(o===null&&(uo(ir.set(-.5,.5,0),aa,r,sa,s,a),Sl.set(0,1),o=e.ray.intersectTriangle(co,lo,ir,!1,tr),o===null))return;const l=e.ray.origin.distanceTo(tr);l<e.near||l>e.far||t.push({distance:l,point:tr.clone(),uv:Ui.getInterpolation(tr,co,ir,lo,Rd,Sl,Cd,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function uo(n,e,t,i,s,a){ra.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(nr.x=a*ra.x-s*ra.y,nr.y=s*ra.x+a*ra.y):nr.copy(ra),n.copy(e),n.x+=nr.x,n.y+=nr.y,n.applyMatrix4(_m)}const Pi=new O,bl=new O,ho=new O,fo=new O;class Uc{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bl.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),fo.copy(this.origin).sub(bl);const a=e.distanceTo(t)*.5,r=-this.direction.dot(ho),o=fo.dot(this.direction),l=-fo.dot(ho),c=fo.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*l-o,d=r*o-l,g=a*u,h>=0)if(d>=-g)if(d<=g){const x=1/u;h*=x,d*=x,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*a+o)),d=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(h=Math.max(0,-(r*a+o)),d=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+d*(d+2*l)+c);else d=r>0?-a:a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bl).addScaledVector(ho,d),f}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);const i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-r.x,d=e.y-r.y,f=e.z-r.z,g=t.x-r.x,x=t.y-r.y,m=t.z-r.z,p=i.x-r.x,v=i.y-r.y,y=i.z-r.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let _,b,C,A,P,N,R,z,W,q,V,X;if(M>=w&&M>=E?(C=l,N=h,W=g,X=p,l>=0?(_=c,b=u,A=d,P=f,R=x,z=m,q=v,V=y):(_=u,b=c,A=f,P=d,R=m,z=x,q=y,V=v)):w>=E?(C=c,N=d,W=x,X=v,c>=0?(_=u,b=l,A=f,P=h,R=m,z=g,q=y,V=p):(_=l,b=u,A=h,P=f,R=g,z=m,q=p,V=y)):(C=u,N=f,W=m,X=y,u>=0?(_=l,b=c,A=h,P=d,R=g,z=x,q=p,V=v):(_=c,b=l,A=d,P=h,R=x,z=g,q=v,V=p)),C===0)return null;const B=_/C,K=b/C,te=1/C,oe=A-B*N,_e=P-K*N,J=R-B*W,ve=z-K*W,De=q-B*X,Ke=V-K*X,Re=De*ve-Ke*J,$e=oe*Ke-_e*De,bt=J*_e-ve*oe;if(s){if(Re<0||$e<0||bt<0)return null}else if((Re<0||$e<0||bt<0)&&(Re>0||$e>0||bt>0))return null;const qe=Re+$e+bt;if(qe===0)return null;const lt=te*(Re*N+$e*W+bt*X);return(qe>0?lt<0:lt>0)?null:this.at(lt/qe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pd=new ft,ys=new Uc,po=new Si,Id=new O,mo=new O,go=new O,_o=new O,Ld=new O,Nd=new O,Dd=new O,xo=new pe,vo=new pe,Mo=new pe,El=new Ct,yo=new Ct,Od=new O,So=new O;class Ge extends jt{constructor(e=new zt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){yo.setScalar(0);for(let c=0,u=r.length;c<u;c++){const h=l[c];h!==0&&(El.fromBufferAttribute(r[c],t),o?yo.addScaledVector(El,h):yo.addScaledVector(El.sub(i),h))}i.add(yo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(a),ys.copy(e.ray).recast(e.near),!(po.containsPoint(ys.origin)===!1&&(ys.intersectSphere(po,Id)===null||ys.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Pd.copy(a).invert(),ys.copy(e.ray).applyMatrix4(Pd),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=y;M<w;M+=3){const E=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=bo(this,p,e,i,c,u,h,E,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const v=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=bo(this,r,e,i,c,u,h,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,w=y;M<w;M+=3){const E=M,_=M+1,b=M+2;s=bo(this,p,e,i,c,u,h,E,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const v=m,y=m+1,M=m+2;s=bo(this,r,e,i,c,u,h,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function m_(n,e,t,i,s,a,r,o){let l;if(e.side===yn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===hs,o),l===null)return null;So.copy(o),So.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(So);return c<t.near||c>t.far?null:{distance:c,point:So.clone(),object:n}}function bo(n,e,t,i,s,a,r,o,l,c){n.getVertexAttribute("position",o,mo),n.getVertexAttribute("position",l,go),n.getVertexAttribute("position",c,_o);const u=m_(n,e,t,i,mo,go,_o,Od);if(u){const h=new O;Ui.getBarycoord(Od,mo,go,_o,h),s&&(n.getVertexAttribute("uv",o,xo),n.getVertexAttribute("uv",l,vo),n.getVertexAttribute("uv",c,Mo),u.uv=new pe().addScaledVector(xo,h.x).addScaledVector(vo,h.y).addScaledVector(Mo,h.z)),a&&(n.getVertexAttribute("uv1",o,xo),n.getVertexAttribute("uv1",l,vo),n.getVertexAttribute("uv1",c,Mo),u.uv1=new pe().addScaledVector(xo,h.x).addScaledVector(vo,h.y).addScaledVector(Mo,h.z)),r&&(n.getVertexAttribute("normal",o,Ld),n.getVertexAttribute("normal",l,Nd),n.getVertexAttribute("normal",c,Dd),u.normal=new O().addScaledVector(Ld,h.x).addScaledVector(Nd,h.y).addScaledVector(Dd,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new O,materialIndex:0};Ui.getNormal(mo,go,_o,d.normal),u.face=d,u.barycoord=h}return u}const sr=new Ct,Ud=new Ct,Fd=new Ct,Bd=new Ct,ar=new Ct,Eo=new O,Tl=new Si,zd=new ft,Al=new Uc;class g_ extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ud,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Eo),this.boundingBox.expandByPoint(Eo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Si),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Eo),this.boundingSphere.expandByPoint(Eo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(s),e.ray.intersectsSphere(Tl)!==!1&&(zd.copy(s).invert(),Al.copy(e.ray).applyMatrix4(zd),!(this.boundingBox!==null&&Al.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Al)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(ar.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,ar),i.x=ar.x,i.y=ar.y,i.z=ar.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ct,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ud?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;Ud.fromBufferAttribute(s.attributes.skinIndex,e),Fd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(sr.copy(t),t.set(0,0,0,0)):(sr.set(t.x,t.y,t.z,1),t.set(0,0,0)),sr.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=Fd.getComponent(a);if(r!==0){const o=Ud.getComponent(a);Bd.copy(sr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Bd,r)}}return t.isVector4&&(t.w=sr.w),t.applyMatrix4(this.bindMatrixInverse)}}class xm extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Hs extends an{constructor(e=null,t=1,i=1,s,a,r,o,l,c=Ut,u=Ut,h,d){super(null,r,o,l,c,u,s,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const kd=new ft,__=new ft;class wh{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ft;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){const o=e[a]?e[a].matrixWorld:__;kd.multiplyMatrices(o,t[a]),kd.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new wh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Hs(t,e,e,Zn,Un);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const a=e.bones[i];let r=t[a];r===void 0&&(Ze("Skeleton: No bone found with UUID:",a),r=new xm),this.bones.push(r),this.boneInverses.push(new ft().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const r=t[s];e.bones.push(r.uuid);const o=i[s];e.boneInverses.push(o.toArray())}return e}}class xc extends Zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const oa=new ft,Hd=new ft,To=[],Vd=new ni,x_=new ft,rr=new Ge,or=new Si;class Hr extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,x_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),Vd.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(Vd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),or.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(i),e.ray.intersectsSphere(or)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,oa),Hd.multiplyMatrices(i,oa),rr.matrixWorld=Hd,rr.raycast(e,To);for(let r=0,o=To.length;r<o;r++){const l=To[r];l.instanceId=a,l.object=this,t.push(l)}To.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,ks,Un));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ss=new Si,v_=new pe(.5,.5),Ao=new O;class Vr{constructor(e=new ss,t=new ss,i=new ss,s=new ss,a=new ss,r=new ss){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],d=a[6],f=a[7],g=a[8],x=a[9],m=a[10],p=a[11],v=a[12],y=a[13],M=a[14],w=a[15];if(s[0].setComponents(c-r,f-u,p-g,w-v).normalize(),s[1].setComponents(c+r,f+u,p+g,w+v).normalize(),s[2].setComponents(c+o,f+h,p+x,w+y).normalize(),s[3].setComponents(c-o,f-h,p-x,w-y).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,w-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-M).normalize(),t===jn)s[5].setComponents(c+l,f+d,p+m,w+M).normalize();else if(t===Br)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);const t=v_.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gd=new ft;class Rh{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Gd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vr),i[s].setFromProjectionMatrix(Gd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Rh().copy(this)}}class Ch extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vc=new O,Mc=new O,Wd=new ft,cr=new Uc,wo=new Si,wl=new O,Xd=new O;class Fc extends jt{constructor(e=new zt,t=new Ch){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)vc.fromBufferAttribute(t,s-1),Mc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vc.distanceTo(Mc);e.setAttribute("lineDistance",new wt(i,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(s),wo.radius+=a,e.ray.intersectsSphere(wo)===!1)return;Wd.copy(s).invert(),cr.copy(e.ray).applyMatrix4(Wd);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=c){const p=u.getX(x),v=u.getX(x+1),y=Ro(this,e,cr,l,p,v,x);y&&t.push(y)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(f),p=Ro(this,e,cr,l,x,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=c){const p=Ro(this,e,cr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Ro(this,e,cr,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ro(n,e,t,i,s,a,r){const o=n.geometry.attributes.position;if(vc.fromBufferAttribute(o,s),Mc.fromBufferAttribute(o,a),t.distanceSqToSegment(vc,Mc,wl,Xd)>i)return;wl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(wl);if(!(c<e.near||c>e.far))return{distance:c,point:Xd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const $d=new O,qd=new O;class M_ extends Fc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)$d.fromBufferAttribute(t,s),qd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$d.distanceTo(qd);e.setAttribute("lineDistance",new wt(i,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class y_ extends Fc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ph extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yd=new ft,Xu=new Uc,Co=new Si,Po=new O;class vm extends jt{constructor(e=new zt,t=new Ph){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(s),Co.radius+=a,e.ray.intersectsSphere(Co)===!1)return;Yd.copy(s).invert(),Xu.copy(e.ray).applyMatrix4(Yd);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);Po.fromBufferAttribute(h,m),Kd(Po,m,l,s,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=d,x=f;g<x;g++)Po.fromBufferAttribute(h,g),Kd(Po,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Kd(n,e,t,i,s,a,r){const o=Xu.distanceSqToPoint(n);if(o<t){const l=new O;Xu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Mm extends an{constructor(e=[],t=ds,i,s,a,r,o,l,c,u){super(e,t,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fa extends an{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Na extends an{constructor(e,t,i=xi,s,a,r,o=Ut,l=Ut,c,u=Yi,h=1){if(u!==Yi&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ah(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ym extends Na{constructor(e,t=xi,i=ds,s,a,r=Ut,o=Ut,l,c=Yi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,a,r,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sm extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gn extends zt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,r,a,0),g("z","y","x",1,-1,i,t,-e,r,a,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function g(x,m,p,v,y,M,w,E,_,b,C){const A=M/_,P=w/b,N=M/2,R=w/2,z=E/2,W=_+1,q=b+1;let V=0,X=0;const B=new O;for(let K=0;K<q;K++){const te=K*P-R;for(let oe=0;oe<W;oe++){const _e=oe*A-N;B[x]=_e*v,B[m]=te*y,B[p]=z,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=E>0?1:-1,u.push(B.x,B.y,B.z),h.push(oe/_),h.push(1-K/b),V+=1}}for(let K=0;K<b;K++)for(let te=0;te<_;te++){const oe=d+te+W*K,_e=d+te+W*(K+1),J=d+(te+1)+W*(K+1),ve=d+(te+1)+W*K;l.push(oe,_e,ve),l.push(_e,J,ve),X+=6}o.addGroup(f,X,C),f+=X,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class gs extends zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new O,u=new pe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[d]/e+1)/2,u.y=(r[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ei extends zt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const u=[],h=[],d=[],f=[];let g=0;const x=[],m=i/2;let p=0;v(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function v(){const M=new O,w=new O;let E=0;const _=(t-e)/i;for(let b=0;b<=a;b++){const C=[],A=b/a,P=A*(t-e)+e;for(let N=0;N<=s;N++){const R=N/s,z=R*l+o,W=Math.sin(z),q=Math.cos(z);w.x=P*W,w.y=-A*i+m,w.z=P*q,h.push(w.x,w.y,w.z),M.set(W,_,q).normalize(),d.push(M.x,M.y,M.z),f.push(R,1-A),C.push(g++)}x.push(C)}for(let b=0;b<s;b++)for(let C=0;C<a;C++){const A=x[C][b],P=x[C+1][b],N=x[C+1][b+1],R=x[C][b+1];(e>0||C!==0)&&(u.push(A,P,R),E+=3),(t>0||C!==a-1)&&(u.push(P,N,R),E+=3)}c.addGroup(p,E,0),p+=E}function y(M){const w=g,E=new pe,_=new O;let b=0;const C=M===!0?e:t,A=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;const P=g;for(let N=0;N<=s;N++){const z=N/s*l+o,W=Math.cos(z),q=Math.sin(z);_.x=C*q,_.y=m*A,_.z=C*W,h.push(_.x,_.y,_.z),d.push(0,A,0),E.x=W*.5+.5,E.y=q*.5*A+.5,f.push(E.x,E.y),g++}for(let N=0;N<s;N++){const R=w+N,z=P+N;M===!0?u.push(z,z+1,R):u.push(z+1,z,R),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sn extends ei{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Sn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jr extends zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),c(i),u(),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(a.slice(),3)),this.setAttribute("uv",new wt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new O,M=new O,w=new O;for(let E=0;E<t.length;E+=3)f(t[E+0],y),f(t[E+1],M),f(t[E+2],w),l(y,M,w,v)}function l(v,y,M,w){const E=w+1,_=[];for(let b=0;b<=E;b++){_[b]=[];const C=v.clone().lerp(M,b/E),A=y.clone().lerp(M,b/E),P=E-b;for(let N=0;N<=P;N++)N===0&&b===E?_[b][N]=C:_[b][N]=C.clone().lerp(A,N/P)}for(let b=0;b<E;b++)for(let C=0;C<2*(E-b)-1;C++){const A=Math.floor(C/2);C%2===0?(d(_[b][A+1]),d(_[b+1][A]),d(_[b][A])):(d(_[b][A+1]),d(_[b+1][A+1]),d(_[b+1][A]))}}function c(v){const y=new O;for(let M=0;M<a.length;M+=3)y.x=a[M+0],y.y=a[M+1],y.z=a[M+2],y.normalize().multiplyScalar(v),a[M+0]=y.x,a[M+1]=y.y,a[M+2]=y.z}function u(){const v=new O;for(let y=0;y<a.length;y+=3){v.x=a[y+0],v.y=a[y+1],v.z=a[y+2];const M=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;r.push(M,1-w)}g(),h()}function h(){for(let v=0;v<r.length;v+=6){const y=r[v+0],M=r[v+2],w=r[v+4],E=Math.max(y,M,w),_=Math.min(y,M,w);E>.9&&_<.1&&(y<.2&&(r[v+0]+=1),M<.2&&(r[v+2]+=1),w<.2&&(r[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function f(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){const v=new O,y=new O,M=new O,w=new O,E=new pe,_=new pe,b=new pe;for(let C=0,A=0;C<a.length;C+=9,A+=6){v.set(a[C+0],a[C+1],a[C+2]),y.set(a[C+3],a[C+4],a[C+5]),M.set(a[C+6],a[C+7],a[C+8]),E.set(r[A+0],r[A+1]),_.set(r[A+2],r[A+3]),b.set(r[A+4],r[A+5]),w.copy(v).add(y).add(M).divideScalar(3);const P=m(w);x(E,A+0,v,P),x(_,A+2,y,P),x(b,A+4,M,P)}}function x(v,y,M,w){w<0&&v.x===1&&(r[y]=v.x-1),M.x===0&&M.z===0&&(r[y]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.vertices,e.indices,e.radius,e.detail)}}class Ih extends jr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ih(e.radius,e.detail)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const a=i.length;let r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);const u=i[s],d=i[s+1]-u,f=(r-u)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new pe:new O);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,s=[],a=[],r=[],o=new O,l=new ft;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new O)}a[0]=new O,r[0]=new O;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(yt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(yt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Lh extends bi{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class S_ extends Lh{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Nh(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,h){let d=(r-a)/c-(o-a)/(c+u)+(o-r)/u,f=(o-r)/u-(l-r)/(u+h)+(l-o)/h;d*=u,f*=u,s(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return n+e*a+t*r+i*o}}}const Jd=new O,Zd=new O,Rl=new Nh,Cl=new Nh,Pl=new Nh;class Dh extends bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){const i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(Zd.subVectors(s[0],s[1]).add(s[0]),c=Zd);const h=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(Jd.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=Jd),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Rl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),Cl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),Pl.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Cl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Pl.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Rl.calc(l),Cl.calc(l),Pl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jd(n,e,t,i,s){const a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function b_(n,e){const t=1-n;return t*t*e}function E_(n,e){return 2*(1-n)*n*e}function T_(n,e){return n*n*e}function wr(n,e,t,i){return b_(n,e)+E_(n,t)+T_(n,i)}function A_(n,e){const t=1-n;return t*t*t*e}function w_(n,e){const t=1-n;return 3*t*t*n*e}function R_(n,e){return 3*(1-n)*n*n*e}function C_(n,e){return n*n*n*e}function Rr(n,e,t,i,s){return A_(n,e)+w_(n,t)+R_(n,i)+C_(n,s)}class bm extends bi{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Rr(e,s.x,a.x,r.x,o.x),Rr(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class P_ extends bi{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Rr(e,s.x,a.x,r.x,o.x),Rr(e,s.y,a.y,r.y,o.y),Rr(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Em extends bi{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class I_ extends bi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tm extends bi{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(wr(e,s.x,a.x,r.x),wr(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Am extends bi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(wr(e,s.x,a.x,r.x),wr(e,s.y,a.y,r.y),wr(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wm extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(jd(o,l.x,c.x,u.x,h.x),jd(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new pe().fromArray(s))}return this}}var yc=Object.freeze({__proto__:null,ArcCurve:S_,CatmullRomCurve3:Dh,CubicBezierCurve:bm,CubicBezierCurve3:P_,EllipseCurve:Lh,LineCurve:Em,LineCurve3:I_,QuadraticBezierCurve:Tm,QuadraticBezierCurve3:Am,SplineCurve:wm});class L_ extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new yc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Qd extends L_{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Em(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const a=new Tm(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,r){const o=new bm(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new wm(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,a,r),this}absarc(e,t,i,s,a,r){return this.absellipse(e,t,i,i,s,a,r),this}ellipse(e,t,i,s,a,r,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,a,r,o,l),this}absellipse(e,t,i,s,a,r,o,l){const c=new Lh(e,t,i,s,a,r,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bc extends Qd{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Qd().fromJSON(s))}return this}}function N_(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let a=Rm(n,0,s,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=B_(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let u=o,h=l;for(let d=t;d<s;d+=t){const f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Gr(a,r,t,o,l,c,0),r}function Rm(n,e,t,i,s){let a;if(s===K_(n,e,t,i)>0)for(let r=e;r<t;r+=i)a=ef(r/i|0,n[r],n[r+1],a);else for(let r=t-i;r>=e;r-=i)a=ef(r/i|0,n[r],n[r+1],a);return a&&Da(a,a.next)&&(Xr(a),a=a.next),a}function Fs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Da(t,t.next)||qt(t.prev,t,t.next)===0)){if(Xr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Gr(n,e,t,i,s,a,r){if(!n)return;!r&&a&&G_(n,i,s,a);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(a?O_(n,i,s,a):D_(n)){e.push(l.i,n.i,c.i),Xr(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=U_(Fs(n),e),Gr(n,e,t,i,s,a,2)):r===2&&F_(n,e,t,i,s,a):Gr(Fs(n),e,t,i,s,a,1);break}}}function D_(n){const e=n.prev,t=n,i=n.next;if(qt(e,t,i)>=0)return!1;const s=e.x,a=t.x,r=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,a,r),h=Math.min(o,l,c),d=Math.max(s,a,r),f=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Sr(s,o,a,l,r,c,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function O_(n,e,t,i){const s=n.prev,a=n,r=n.next;if(qt(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,u=s.y,h=a.y,d=r.y,f=Math.min(o,l,c),g=Math.min(u,h,d),x=Math.max(o,l,c),m=Math.max(u,h,d),p=$u(f,g,e,t,i),v=$u(x,m,e,t,i);let y=n.prevZ,M=n.nextZ;for(;y&&y.z>=p&&M&&M.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Sr(o,u,l,h,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Sr(o,u,l,h,c,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Sr(o,u,l,h,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Sr(o,u,l,h,c,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function U_(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Da(i,s)&&Pm(i,t,t.next,s)&&Wr(i,s)&&Wr(s,i)&&(e.push(i.i,t.i,s.i),Xr(t),Xr(t.next),t=n=s),t=t.next}while(t!==n);return Fs(t)}function F_(n,e,t,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&$_(r,o)){let l=Im(r,o);r=Fs(r,r.next),l=Fs(l,l.next),Gr(r,e,t,i,s,a,0),Gr(l,e,t,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function B_(n,e,t,i){const s=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*i,l=a<r-1?e[a+1]*i:n.length,c=Rm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(X_(c))}s.sort(z_);for(let a=0;a<s.length;a++)t=k_(s[a],t);return t}function z_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function k_(n,e){const t=H_(n,e);if(!t)return e;const i=Im(t,n);return Fs(i,i.next),Fs(t,t.next)}function H_(n,e){let t=e;const i=n.x,s=n.y;let a=-1/0,r;if(Da(n,t))return t;do{if(Da(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>a&&(a=h,r=t.x<t.next.x?t:t.next,h===i))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Cm(s<c?i:a,s,l,c,s<c?a:i,s,t.x,t.y)){const h=Math.abs(s-t.y)/(i-t.x);Wr(t,n)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&V_(r,t)))&&(r=t,u=h)}t=t.next}while(t!==o);return r}function V_(n,e){return qt(n.prev,n,e.prev)<0&&qt(e.next,n,n.next)<0}function G_(n,e,t,i){let s=n;do s.z===0&&(s.z=$u(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,W_(s)}function W_(n){let e,t=1;do{let i=n,s;n=null;let a=null;for(e=0;i;){e++;let r=i,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,t*=2}while(e>1);return n}function $u(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function X_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cm(n,e,t,i,s,a,r,o){return(s-r)*(e-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(i-o)}function Sr(n,e,t,i,s,a,r,o){return!(n===r&&e===o)&&Cm(n,e,t,i,s,a,r,o)}function $_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!q_(n,e)&&(Wr(n,e)&&Wr(e,n)&&Y_(n,e)&&(qt(n.prev,n,e.prev)||qt(n,e.prev,e))||Da(n,e)&&qt(n.prev,n,n.next)>0&&qt(e.prev,e,e.next)>0)}function qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Da(n,e){return n.x===e.x&&n.y===e.y}function Pm(n,e,t,i){const s=Lo(qt(n,e,t)),a=Lo(qt(n,e,i)),r=Lo(qt(t,i,n)),o=Lo(qt(t,i,e));return!!(s!==a&&r!==o||s===0&&Io(n,t,e)||a===0&&Io(n,i,e)||r===0&&Io(t,n,i)||o===0&&Io(t,e,i))}function Io(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Lo(n){return n>0?1:n<0?-1:0}function q_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Pm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Wr(n,e){return qt(n.prev,n,n.next)<0?qt(n,e,n.next)>=0&&qt(n,n.prev,e)>=0:qt(n,e,n.prev)<0||qt(n,n.next,e)<0}function Y_(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Im(n,e){const t=qu(n.i,n.x,n.y),i=qu(e.i,e.x,e.y),s=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function ef(n,e,t,i){const s=qu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K_(n,e,t,i){let s=0;for(let a=e,r=t-i;a<t;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}class J_{static triangulate(e,t,i=2){return N_(e,t,i)}}class Bi{static area(e){const t=e.length;let i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return Bi.area(e)<0}static triangulateShape(e,t){const i=[],s=[],a=[];tf(e),nf(i,e);let r=e.length;t.forEach(tf);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,nf(i,t[l]);const o=J_.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function tf(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function nf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Oh extends zt{constructor(e=new Bc([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(a,2)),this.computeVertexNormals();function r(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Z_;let y,M=!1,w,E,_,b;if(p){y=p.getSpacedPoints(u),M=!0,d=!1;const ae=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,ae),E=new O,_=new O,b=new O}d||(m=0,f=0,g=0,x=0);const C=o.extractPoints(c);let A=C.shape;const P=C.holes;!Bi.isClockWise(A)&&(A=A.reverse());for(let ae=0,be=P.length;ae<be;ae++){const xe=P[ae];Bi.isClockWise(xe)&&(P[ae]=xe.reverse())}function R(ae){const xe=10000000000000001e-36;let we=ae[0];for(let L=1;L<=ae.length;L++){const G=L%ae.length,k=ae[G],ne=k.x-we.x,ie=k.y-we.y,ce=ne*ne+ie*ie,D=Math.max(Math.abs(k.x),Math.abs(k.y),Math.abs(we.x),Math.abs(we.y)),We=xe*D*D;if(ce<=We){ae.splice(G,1),L--;continue}we=k}}R(A),P.forEach(R);const z=P.length,W=A;for(let ae=0;ae<z;ae++){const be=P[ae];A=A.concat(be)}function q(ae,be,xe){return be||at("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(be,xe)}const V=A.length;function X(ae,be,xe){let we,L,G;const k=ae.x-be.x,ne=ae.y-be.y,ie=xe.x-ae.x,ce=xe.y-ae.y,D=k*k+ne*ne,We=k*ce-ne*ie;if(Math.abs(We)>Number.EPSILON){const Ue=Math.sqrt(D),ht=Math.sqrt(ie*ie+ce*ce),Ee=be.x-ne/Ue,Vt=be.y+k/Ue,nt=xe.x-ce/ht,rt=xe.y+ie/ht,I=((nt-Ee)*ce-(rt-Vt)*ie)/(k*ce-ne*ie);we=Ee+k*I-ae.x,L=Vt+ne*I-ae.y;const T=we*we+L*L;if(T<=2)return new pe(we,L);G=Math.sqrt(T/2)}else{let Ue=!1;k>Number.EPSILON?ie>Number.EPSILON&&(Ue=!0):k<-Number.EPSILON?ie<-Number.EPSILON&&(Ue=!0):Math.sign(ne)===Math.sign(ce)&&(Ue=!0),Ue?(we=-ne,L=k,G=Math.sqrt(D)):(we=k,L=ne,G=Math.sqrt(D/2))}return new pe(we/G,L/G)}const B=[];for(let ae=0,be=W.length,xe=be-1,we=ae+1;ae<be;ae++,xe++,we++)xe===be&&(xe=0),we===be&&(we=0),B[ae]=X(W[ae],W[xe],W[we]);const K=[];let te,oe=B.concat();for(let ae=0,be=z;ae<be;ae++){const xe=P[ae];te=[];for(let we=0,L=xe.length,G=L-1,k=we+1;we<L;we++,G++,k++)G===L&&(G=0),k===L&&(k=0),te[we]=X(xe[we],xe[G],xe[k]);K.push(te),oe=oe.concat(te)}let _e;if(m===0)_e=Bi.triangulateShape(W,P);else{const ae=[],be=[];for(let xe=0;xe<m;xe++){const we=xe/m,L=f*Math.cos(we*Math.PI/2),G=g*Math.sin(we*Math.PI/2)+x;for(let k=0,ne=W.length;k<ne;k++){const ie=q(W[k],B[k],G);$e(ie.x,ie.y,-L),we===0&&ae.push(ie)}for(let k=0,ne=z;k<ne;k++){const ie=P[k];te=K[k];const ce=[];for(let D=0,We=ie.length;D<We;D++){const Ue=q(ie[D],te[D],G);$e(Ue.x,Ue.y,-L),we===0&&ce.push(Ue)}we===0&&be.push(ce)}}_e=Bi.triangulateShape(ae,be)}const J=_e.length,ve=g+x;for(let ae=0;ae<V;ae++){const be=d?q(A[ae],oe[ae],ve):A[ae];M?(_.copy(w.normals[0]).multiplyScalar(be.x),E.copy(w.binormals[0]).multiplyScalar(be.y),b.copy(y[0]).add(_).add(E),$e(b.x,b.y,b.z)):$e(be.x,be.y,0)}for(let ae=1;ae<=u;ae++)for(let be=0;be<V;be++){const xe=d?q(A[be],oe[be],ve):A[be];M?(_.copy(w.normals[ae]).multiplyScalar(xe.x),E.copy(w.binormals[ae]).multiplyScalar(xe.y),b.copy(y[ae]).add(_).add(E),$e(b.x,b.y,b.z)):$e(xe.x,xe.y,h/u*ae)}for(let ae=m-1;ae>=0;ae--){const be=ae/m,xe=f*Math.cos(be*Math.PI/2),we=g*Math.sin(be*Math.PI/2)+x;for(let L=0,G=W.length;L<G;L++){const k=q(W[L],B[L],we);$e(k.x,k.y,h+xe)}for(let L=0,G=P.length;L<G;L++){const k=P[L];te=K[L];for(let ne=0,ie=k.length;ne<ie;ne++){const ce=q(k[ne],te[ne],we);M?$e(ce.x,ce.y+y[u-1].y,y[u-1].x+xe):$e(ce.x,ce.y,h+xe)}}}De(),Ke();function De(){const ae=s.length/3;if(d){let be=0,xe=V*be;for(let we=0;we<J;we++){const L=_e[we];bt(L[2]+xe,L[1]+xe,L[0]+xe)}be=u+m*2,xe=V*be;for(let we=0;we<J;we++){const L=_e[we];bt(L[0]+xe,L[1]+xe,L[2]+xe)}}else{for(let be=0;be<J;be++){const xe=_e[be];bt(xe[2],xe[1],xe[0])}for(let be=0;be<J;be++){const xe=_e[be];bt(xe[0]+V*u,xe[1]+V*u,xe[2]+V*u)}}i.addGroup(ae,s.length/3-ae,0)}function Ke(){const ae=s.length/3;let be=0;Re(W,be),be+=W.length;for(let xe=0,we=P.length;xe<we;xe++){const L=P[xe];Re(L,be),be+=L.length}i.addGroup(ae,s.length/3-ae,1)}function Re(ae,be){let xe=ae.length;for(;--xe>=0;){const we=xe;let L=xe-1;L<0&&(L=ae.length-1);for(let G=0,k=u+m*2;G<k;G++){const ne=V*G,ie=V*(G+1),ce=be+we+ne,D=be+L+ne,We=be+L+ie,Ue=be+we+ie;qe(ce,D,We,Ue)}}}function $e(ae,be,xe){l.push(ae),l.push(be),l.push(xe)}function bt(ae,be,xe){lt(ae),lt(be),lt(xe);const we=s.length/3,L=v.generateTopUV(i,s,we-3,we-2,we-1);pt(L[0]),pt(L[1]),pt(L[2])}function qe(ae,be,xe,we){lt(ae),lt(be),lt(we),lt(be),lt(xe),lt(we);const L=s.length/3,G=v.generateSideWallUV(i,s,L-6,L-3,L-2,L-1);pt(G[0]),pt(G[1]),pt(G[3]),pt(G[1]),pt(G[2]),pt(G[3])}function lt(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function pt(ae){a.push(ae.x),a.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return j_(t,i,e)}static fromJSON(e,t){const i=[];for(let a=0,r=e.shapes.length;a<r;a++){const o=t[e.shapes[a]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yc[s.type]().fromJSON(s)),new Oh(i,e.options)}}const Z_={generateTopUV:function(n,e,t,i,s){const a=e[t*3],r=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new pe(a,r),new pe(o,l),new pe(c,u)]},generateSideWallUV:function(n,e,t,i,s,a){const r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[a*3],m=e[a*3+1],p=e[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new pe(r,1-l),new pe(c,1-h),new pe(d,1-g),new pe(x,1-p)]:[new pe(o,1-l),new pe(u,1-h),new pe(f,1-g),new pe(m,1-p)]}};function j_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class zc extends jr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zc(e.radius,e.detail)}}class Uh extends jr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Uh(e.radius,e.detail)}}class wn extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const v=p*d-r;for(let y=0;y<c;y++){const M=y*h-a;g.push(M,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const y=v+c*p,M=v+c*(p+1),w=v+1+c*(p+1),E=v+1+c*p;f.push(y,M,E),f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class zi extends zt{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,f=new O,g=new pe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const p=a+m/i*r;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){const m=x*(i+1);for(let p=0;p<i;p++){const v=p+m,y=v,M=v+i+1,w=v+i+2,E=v+1;o.push(y,M,E),o.push(M,w,E)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Fh extends zt{constructor(e=new Bc([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],a=[],r=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(a,3)),this.setAttribute("uv",new wt(r,2));function c(u){const h=s.length/3,d=u.extractPoints(t);let f=d.shape;const g=d.holes;Bi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];Bi.isClockWise(v)===!0&&(g[m]=v.reverse())}const x=Bi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){const v=f[m];s.push(v.x,v.y,0),a.push(0,0,1),r.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){const v=x[m],y=v[0]+h,M=v[1]+h,w=v[2]+h;i.push(y,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Q_(t,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const r=t[e.shapes[s]];i.push(r)}return new Fh(i,e.curveSegments)}}function Q_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class gi extends zt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new O,d=new O,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const v=[],y=p/i,M=r+y*o,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let _=0;p===0&&r===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const C=b/t,A=s+C*a;h.x=-E*Math.cos(A),h.y=w,h.z=E*Math.sin(A),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(C+_,1-y),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const y=u[p][v+1],M=u[p][v],w=u[p+1][v],E=u[p+1][v+1];(p!==0||r>0)&&f.push(y,M,E),(p!==i-1||l<Math.PI)&&f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kc extends zt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new O,f=new O,g=new O;for(let x=0;x<=i;x++){const m=r+x/i*o;for(let p=0;p<=s;p++){const v=p/s*a;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(p/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){const p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,y=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(p,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Hc extends zt{constructor(e=new Am(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new O,l=new O,c=new pe;let u=new O;const h=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(f,2));function x(){for(let y=0;y<t;y++)m(y);m(a===!1?t:0),v(),p()}function m(y){u=e.getPointAt(y/t,u);const M=r.normals[y],w=r.binormals[y];for(let E=0;E<=s;E++){const _=E/s*Math.PI*2,b=Math.sin(_),C=-Math.cos(_);l.x=C*M.x+b*w.x,l.y=C*M.y+b*w.y,l.z=C*M.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){const w=(s+1)*(y-1)+(M-1),E=(s+1)*y+(M-1),_=(s+1)*y+M,b=(s+1)*(y-1)+M;g.push(w,E,b),g.push(E,_,b)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)c.x=y/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Hc(new yc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ex extends Fn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function Oa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(sf(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(sf(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Mn(n){const e={};for(let t=0;t<n.length;t++){const i=Oa(n[t]);for(const s in i)e[s]=i[s]}return e}function sf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function tx(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const nx={clone:Oa,merge:Mn};var ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yi extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ix,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oa(e.uniforms),this.uniformsGroups=tx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ax extends yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Wt extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ii extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bh extends Fn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class rx extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ox extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Jn(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function va(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Nm(n){function e(s,a){return n[s]-n[a]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Yu(n,e,t){const i=n.length,s=new n.constructor(i);for(let a=0,r=0;r!==i;++a){const o=t[a]*e;for(let l=0;l!==e;++l)s[r++]=n[o+l]}return s}function Dm(n,e,t,i){let s=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[s++];if(a===void 0)return;let r=a[i];if(r!==void 0)if(Array.isArray(r))do r=a[i],r!==void 0&&(e.push(a.time),t.push(...r)),a=n[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[i],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=n[s++];while(a!==void 0);else do r=a[i],r!==void 0&&(e.push(a.time),t.push(r)),a=n[s++];while(a!==void 0)}function cx(n,e,t,i,s=30){const a=n.clone();a.name=e;const r=[];for(let l=0;l<a.tracks.length;++l){const c=a.tracks[l],u=c.getValueSize(),h=[],d=[];for(let f=0;f<c.times.length;++f){const g=c.times[f]*s;if(!(g<t||g>=i)){h.push(c.times[f]);for(let x=0;x<u;++x)d.push(c.values[f*u+x])}}h.length!==0&&(c.times=Jn(h,c.times.constructor),c.values=Jn(d,c.values.constructor),r.push(c))}a.tracks=r;let o=1/0;for(let l=0;l<a.tracks.length;++l)o>a.tracks[l].times[0]&&(o=a.tracks[l].times[0]);for(let l=0;l<a.tracks.length;++l)a.tracks[l].shift(-1*o);return a.resetDuration(),a}function lx(n,e=0,t=n,i=30){i<=0&&(i=30);const s=t.tracks.length,a=e/i;for(let r=0;r<s;++r){const o=t.tracks[r],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;const c=n.tracks.find(function(p){return p.name===o.name&&p.ValueTypeName===l});if(c===void 0)continue;let u=0;const h=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let d=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);const g=o.times.length-1;let x;if(a<=o.times[0]){const p=u,v=h-u;x=o.values.slice(p,v)}else if(a>=o.times[g]){const p=g*h+u,v=p+h-u;x=o.values.slice(p,v)}else{const p=o.createInterpolant();p.evaluate(a),x=p.resultBuffer.slice()}l==="quaternion"&&new _n().fromArray(x).normalize().conjugate().toArray(x);const m=c.times.length;for(let p=0;p<m;++p)if(l==="quaternion")for(let v=0;v<f;v+=4){const y=p*f+v;_n.multiplyQuaternionsFlat(c.values,y,x,0,c.values,y)}else{const v=p*f+d,y=f-d*2;for(let M=0;M<y;++M)c.values[v+M]-=x[M]}}return n.blendMode=im,n}class af{static convertArray(e,t){return Jn(e,t)}static isTypedArray(e){return lm(e)}static hasTangents(e){return va(e)}static getKeyframeOrder(e){return Nm(e)}static sortedArray(e,t,i){return Yu(e,t,i)}static flattenJSON(e,t,i,s){Dm(e,t,i,s)}static subclip(e,t,i,s,a=30){return cx(e,t,i,s,a)}static makeClipAdditive(e,t=0,i=e,s=30){return lx(e,t,i,s)}}class Ba{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],a=t[i-1];e:{t:{let r;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break t}r=t.length;break n}if(!(e>=a)){const o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break t}r=i,i=0;break n}break e}for(;i<r;){const o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ux extends Ba{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_a,endingEnd:_a}}intervalChanged_(e,t,i){const s=this.parameterPositions;let a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case xa:a=e,o=2*t-i;break;case fc:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xa:r=e,l=2*i-t;break;case fc:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let w=0;w!==o;++w)a[w]=p*r[u+w]+v*r[c+w]+y*r[l+w]+M*r[h+w];return a}}class Om extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)a[d]=r[c+d]*h+r[l+d]*u;return a}}class hx extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class dx extends Ba{interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const g=(i-t)/(s-t),x=1-g;for(let m=0;m!==o;++m)a[m]=r[c+m]*x+r[l+m]*g;return a}const d=o*2,f=e-1;for(let g=0;g!==o;++g){const x=r[c+g],m=r[l+g],p=f*d+g*2,v=h[p],y=h[p+1],M=e*d+g*2,w=u[M],E=u[M+1],_=px(i,t,v,w,s);a[g]=Um(_,x,y,E,m)}return a}}function Um(n,e,t,i,s){const a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function fx(n,e,t,i,s){const a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function px(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){const o=Um(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;const l=fx(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}class si{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jn(t,this.TimeBufferType),this.values=Jn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jn(e.times,Array),values:Jn(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),va(e.settings)&&(i.settings={inTangents:Jn(e.settings.inTangents,Array),outTangents:Jn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ux(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new dx(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case Fr:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case hd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;va(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;va(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,s=i.length;let a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,a=i.length;a===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){at("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&lm(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===el,a=e.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){const x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];const h=o*i,d=r*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function rf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function of(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Fr;class za extends si{constructor(e,t,i){super(e,t,i)}}za.prototype.ValueTypeName="bool";za.prototype.ValueBufferType=Array;za.prototype.DefaultInterpolation=Ur;za.prototype.InterpolantFactoryMethodLinear=void 0;za.prototype.InterpolantFactoryMethodSmooth=void 0;class Fm extends si{constructor(e,t,i,s){super(e,t,i,s)}}Fm.prototype.ValueTypeName="color";class $r extends si{constructor(e,t,i,s){super(e,t,i,s)}}$r.prototype.ValueTypeName="number";class mx extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)_n.slerpFlat(a,0,r,c-o,r,c,l);return a}}class qr extends si{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new mx(this.times,this.values,this.getValueSize(),e)}}qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;class ka extends si{constructor(e,t,i){super(e,t,i)}}ka.prototype.ValueTypeName="string";ka.prototype.ValueBufferType=Array;ka.prototype.DefaultInterpolation=Ur;ka.prototype.InterpolantFactoryMethodLinear=void 0;ka.prototype.InterpolantFactoryMethodSmooth=void 0;class Sc extends si{constructor(e,t,i,s){super(e,t,i,s)}}Sc.prototype.ValueTypeName="vector";class Ku{constructor(e="",t=-1,i=[],s=Sh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let r=0,o=i.length;r!==o;++r)t.push(_x(i[r]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=i.length;a!==r;++a)t.push(si.toJSON(i[a]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const u=Nm(l);l=Yu(l,1,u),c=Yu(c,1,u),!s&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new $r(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(a);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return r}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function gx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $r;case"vector":case"vector2":case"vector3":case"vector4":return Sc;case"color":return Fm;case"quaternion":return qr;case"bool":case"boolean":return za;case"string":return ka}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function _x(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=gx(n.type);if(n.times===void 0){const i=[],s=[];Dm(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),va(n.settings)&&(t.settings={inTangents:Jn(n.settings.inTangents,Float32Array),outTangents:Jn(n.settings.outTangents,Float32Array)}),t}const ki={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(cf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!cf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function cf(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class xx{constructor(e,t,i){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const vx=new xx;class Ha{constructor(e){this.manager=e!==void 0?e:vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ii={};class Mx extends Error{constructor(e,t){super(e),this.response=t}}class Bm extends Ha{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=ki.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:i,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:i,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Ii[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const m=new ReadableStream({start(p){v();function v(){h.read().then(({done:y,value:M})=>{if(y)p.close();else{x+=M.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,_=u.length;E<_;E++){const b=u[E];b.onProgress&&b.onProgress(w)}p.enqueue(M),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Mx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ki.add(`file:${e}`,c);const u=Ii[e];delete Ii[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=Ii[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ca=new WeakMap;class yx extends Ha{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=ki.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let h=ca.get(r);h===void 0&&(h=[],ca.set(r,h)),h.push({onLoad:t,onError:s})}return r}const o=zr("img");function l(){u(),t&&t(this);const h=ca.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}ca.delete(this),a.manager.itemEnd(e)}function c(h){u(),s&&s(h),ki.remove(`image:${e}`);const d=ca.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}ca.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Bs extends Ha{constructor(e){super(e)}load(e,t,i,s){const a=new an,r=new yx(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class Vc extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Sx extends Vc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Il=new ft,lf=new O,uf=new O;class zh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(lf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const No=new O,Do=new _n,oi=new O;class zm extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(No,Do,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Do,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(No,Do,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Do,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Qi=new O,hf=new pe,df=new pe;class Dn extends zm{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,hf,df),t.subVectors(df,hf)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class bx extends zh{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=La*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ex extends Vc{constructor(e,t,i=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new bx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Tx extends zh{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ax extends Vc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Yr extends zm{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class wx extends zh{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ju extends Vc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new wx}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Cr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ll=new WeakMap;class Rx extends Ha{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=ki.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{Ll.has(r)===!0?(s&&s(Ll.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ll.set(l,c),ki.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const la=-90,ua=1;class kh extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(la,ua,e,t);s.layers=this.layers,this.add(s);const a=new Dn(la,ua,e,t);a.layers=this.layers,this.add(a);const r=new Dn(la,ua,e,t);r.layers=this.layers,this.add(r);const o=new Dn(la,ua,e,t);o.layers=this.layers,this.add(o);const l=new Dn(la,ua,e,t);l.layers=this.layers,this.add(l);const c=new Dn(la,ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Cx extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Px{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,a,r;switch(t){case"quaternion":s=this._slerp,a=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,a=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,a=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=a,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,s=this.valueSize,a=e*s+s;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==s;++o)i[a+o]=i[o];r=t}else{r+=t;const o=t/r;this._mixBufferRegion(i,a,0,o,s)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,s=e*t+t,a=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-a,t)}r>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let a=i,r=s;a!==r;++a)t[a]=t[s+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,a){if(s>=.5)for(let r=0;r!==a;++r)e[t+r]=e[i+r]}_slerp(e,t,i,s){_n.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,a){const r=this._workIndex*a;_n.multiplyQuaternionsFlat(e,r,e,t,e,i),_n.slerpFlat(e,t,e,t,e,r,s)}_lerp(e,t,i,s,a){const r=1-s;for(let o=0;o!==a;++o){const l=t+o;e[l]=e[l]*r+e[i+o]*s}}_lerpAdditive(e,t,i,s,a){for(let r=0;r!==a;++r){const o=t+r;e[o]=e[o]+e[i+r]*s}}}const Hh="\\[\\]\\.:\\/",Ix=new RegExp("["+Hh+"]","g"),Vh="[^"+Hh+"]",Lx="[^"+Hh.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",Vh),Dx=/(WCOD+)?/.source.replace("WCOD",Lx),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),Fx=new RegExp("^"+Nx+Dx+Ox+Ux+"$"),Bx=["material","materials","bones","map"],Oo=["__proto__","constructor","prototype"];class zx{constructor(e,t,i){const s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Lt{constructor(e,t,i){this.path=t,this.parsedPath=i||Lt.parseTrackName(t),this.node=Lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Lt.Composite(e,t,i):new Lt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ix,"")}static parseTrackName(e){const t=Fx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=i.nodeName.substring(s+1);Bx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=Lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oo.includes(i)||Oo.includes(t.objectIndex)||Oo.includes(s)||Oo.includes(a)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[s];if(r===void 0){const c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Lt.Composite=zx;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class kx{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;const a=t.tracks,r=a.length,o=new Array(r),l={endingStart:_a,endingEnd:_a};for(let c=0;c!==r;++c){const u=a[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=vg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){const s=this._clip.duration,a=e._clip.duration,r=a/s,o=s/a;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const s=this._mixer,a=s.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+i,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}const a=this._startTime;if(a!==null){const l=(e-a)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case im:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(r),c[u].accumulateAdditive(o);break;case Sh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(r),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let s=this.time+e,a=this._loopCount;const r=i===Mg;if(e===0)return a===-1?s:r&&(a&1)===1?t-s:s;if(i===nm){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,a+=Math.abs(o);const l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=a,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=a,this.time=s;if(r&&(a&1)===1)return t-s}return s}_setEndings(e,t,i){const s=this._interpolantSettings,a=s.endingStart,r=s.endingEnd;if(i?(s.endingStart=xa,s.endingEnd=xa):(e?s.endingStart=this.zeroSlopeAtStart?xa:_a:s.endingStart=fc,t?s.endingEnd=this.zeroSlopeAtEnd?xa:_a:s.endingEnd=fc),s.endingStart!==a||s.endingEnd!==r){const o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,i){const s=this._mixer,a=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,l=r.sampleValues;return o[0]=a,l[0]=t,o[1]=a+e,l[1]=i,this}}const Hx=new Float32Array(1);class km extends ms{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const i=e._localRoot||this._root,s=e._clip.tracks,a=s.length,r=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let h=0;h!==a;++h){const d=s[h],f=d.name;let g=u.get(f);if(g!==void 0)++g.referenceCount,r[h]=g;else{if(g=r[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const x=t&&t._propertyBindings[h].binding.parsedPath;g=new Px(Lt.create(i,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),r[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,s=e._clip.uuid,a=this._actionsByClip.get(s);this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,s,i)}const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const s=this._actions,a=this._actionsByClip;let r=a.get(t);if(r===void 0)r={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,a.set(t,r);else{const o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),r.actionByRoot.set(i,e)}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;const a=e._clip.uuid,r=this._actionsByClip,o=r.get(a),l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,d=(e._localRoot||this._root).uuid;h.delete(d),l.length===0&&r.delete(a),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){const s=this._bindingsByRootAndName,a=this._bindings;let r=s.get(t);r===void 0&&(r=new Map,s.set(t,r)),r.set(i,e),e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,s=i.rootNode.uuid,a=i.path,r=this._bindingsByRootAndName,o=r.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(a),o.size===0&&r.delete(s)}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,a=t[s];e._cacheIndex=s,t[s]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new Om(new Float32Array(2),new Float32Array(2),1,Hx),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,a=t[s];e.__cacheIndex=s,t[s]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){const s=t||this._root,a=s.uuid;let r=typeof e=="string"?Ku.findByName(s,e):e;const o=r!==null?r.uuid:e,l=this._actionsByClip.get(o);let c=null;if(i===void 0&&(r!==null?i=r.blendMode:i=Sh),l!==void 0){const h=l.actionByRoot.get(a);if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const u=new kx(this,r,t,i);return this._bindAction(u,c),this._addInactiveAction(u,o,a),u}existingAction(e,t){const i=t||this._root,s=i.uuid,a=typeof e=="string"?Ku.findByName(i,e):e,r=a?a.uuid:e,o=this._actionsByClip.get(r);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,s=this.time+=e,a=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,a,r);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,s=this._actionsByClip,a=s.get(i);if(a!==void 0){const r=a.knownActions;for(let o=0,l=r.length;o!==l;++o){const c=r[o];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(i)}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const r of i.values()){const o=r.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}const s=this._bindingsByRootAndName,a=s.get(t);if(a!==void 0)for(const r of a.values())r.restoreOriginalState(),this._removeInactiveBinding(r)}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}function ff(n,e,t,i){const s=Vx(i);switch(t){case em:return n*e;case ks:return n*e/s.components*s.byteLength;case vh:return n*e/s.components*s.byteLength;case Us:return n*e*2/s.components*s.byteLength;case Mh:return n*e*2/s.components*s.byteLength;case tm:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case yh:return n*e*4/s.components*s.byteLength;case Qo:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mu:case _u:return Math.max(n,16)*Math.max(e,8)/4;case pu:case gu:return Math.max(n,8)*Math.max(e,8)/2;case xu:case vu:case yu:case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mu:case hc:case bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Au:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Du:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bu:case zu:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hu:case Vu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dc:case Gu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vx(n){switch(n){case On:case Jp:return{byteLength:1,components:1};case Or:case Zp:case vi:return{byteLength:2,components:1};case _h:case xh:return{byteLength:2,components:4};case xi:case gh:case Un:return{byteLength:4,components:1};case jp:case Qp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ph}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ph);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hm(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Gx(n){const e=new WeakMap;function t(l,c){const u=l.array,h=l.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){const h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){const x=d[f],m=d[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){const m=d[g];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:a,remove:r,update:o}}var Wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ev=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ov=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Vv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_M=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,vM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,EM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,RM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,CM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,IM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,NM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,UM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,FM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,BM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,VM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const GM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$M=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,JM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ZM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,QM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ny=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ay=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ry=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ly=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,py=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,my=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_y=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,My=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mt={alphahash_fragment:Wx,alphahash_pars_fragment:Xx,alphamap_fragment:$x,alphamap_pars_fragment:qx,alphatest_fragment:Yx,alphatest_pars_fragment:Kx,aomap_fragment:Jx,aomap_pars_fragment:Zx,batching_pars_vertex:jx,batching_vertex:Qx,begin_vertex:ev,beginnormal_vertex:tv,bsdfs:nv,iridescence_fragment:iv,bumpmap_pars_fragment:sv,clipping_planes_fragment:av,clipping_planes_pars_fragment:rv,clipping_planes_pars_vertex:ov,clipping_planes_vertex:cv,color_fragment:lv,color_pars_fragment:uv,color_pars_vertex:hv,color_vertex:dv,common:fv,defaultnormal_vertex:pv,displacementmap_pars_vertex:mv,displacementmap_vertex:gv,emissivemap_fragment:_v,emissivemap_pars_fragment:xv,colorspace_fragment:vv,colorspace_pars_fragment:Mv,envmap_fragment:yv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:bv,envmap_pars_vertex:Ev,envmap_physical_pars_fragment:Ov,envmap_vertex:Tv,fog_vertex:Av,fog_pars_vertex:wv,fog_fragment:Rv,fog_pars_fragment:Cv,gradientmap_pars_fragment:Pv,lightmap_pars_fragment:Iv,lights_lambert_fragment:Lv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Dv,lights_toon_fragment:Uv,lights_toon_pars_fragment:Fv,lights_phong_fragment:Bv,lights_phong_pars_fragment:zv,lights_physical_fragment:kv,lights_physical_pars_fragment:Hv,lights_fragment_begin:Vv,lights_fragment_maps:Gv,lights_fragment_end:Wv,lightprobes_pars_fragment:Xv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Yv,logdepthbuf_vertex:Kv,map_fragment:Jv,map_pars_fragment:Zv,map_particle_fragment:jv,map_particle_pars_fragment:Qv,metalnessmap_fragment:eM,metalnessmap_pars_fragment:tM,morphinstance_vertex:nM,morphcolor_vertex:iM,morphnormal_vertex:sM,morphtarget_pars_vertex:aM,morphtarget_vertex:rM,normal_fragment_begin:oM,normal_fragment_maps:cM,normal_pars_fragment:lM,normal_pars_vertex:uM,normal_vertex:hM,normalmap_pars_fragment:dM,clearcoat_normal_fragment_begin:fM,clearcoat_normal_fragment_maps:pM,clearcoat_pars_fragment:mM,iridescence_pars_fragment:gM,opaque_fragment:_M,packing:xM,premultiplied_alpha_fragment:vM,project_vertex:MM,dithering_fragment:yM,dithering_pars_fragment:SM,roughnessmap_fragment:bM,roughnessmap_pars_fragment:EM,shadowmap_pars_fragment:TM,shadowmap_pars_vertex:AM,shadowmap_vertex:wM,shadowmask_pars_fragment:RM,skinbase_vertex:CM,skinning_pars_vertex:PM,skinning_vertex:IM,skinnormal_vertex:LM,specularmap_fragment:NM,specularmap_pars_fragment:DM,tonemapping_fragment:OM,tonemapping_pars_fragment:UM,transmission_fragment:FM,transmission_pars_fragment:BM,uv_pars_fragment:zM,uv_pars_vertex:kM,uv_vertex:HM,worldpos_vertex:VM,background_vert:GM,background_frag:WM,backgroundCube_vert:XM,backgroundCube_frag:$M,cube_vert:qM,cube_frag:YM,depth_vert:KM,depth_frag:JM,distance_vert:ZM,distance_frag:jM,equirect_vert:QM,equirect_frag:ey,linedashed_vert:ty,linedashed_frag:ny,meshbasic_vert:iy,meshbasic_frag:sy,meshlambert_vert:ay,meshlambert_frag:ry,meshmatcap_vert:oy,meshmatcap_frag:cy,meshnormal_vert:ly,meshnormal_frag:uy,meshphong_vert:hy,meshphong_frag:dy,meshphysical_vert:fy,meshphysical_frag:py,meshtoon_vert:my,meshtoon_frag:gy,points_vert:_y,points_frag:xy,shadow_vert:vy,shadow_frag:My,sprite_vert:yy,sprite_frag:Sy};class Gh extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Mm(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Gn(5,5,5),a=new yi({name:"CubemapFromEquirect",uniforms:Oa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Aa});a.uniforms.tEquirect.value=t;const r=new Ge(s,a),o=t.minFilter;return t.minFilter===fs&&(t.minFilter=fn),new kh(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class Vm{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new kh(1,10,null),this._boxMesh=new Ge(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ds||e.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function bc(n,e,t){return new Gh(n,{minFilter:fs,generateMipmaps:e,type:vi,colorSpace:Bn,depthBuffer:t})}function Va(n,e,t){return new yi({name:n,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:yn,blending:Aa,depthTest:!1,depthWrite:!1})}function pf(n){return Va(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mf(n){return Va(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const by=256,gf=256,Ey=512;class Ty{constructor(e){this._cubeMapGenerator=new Vm(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(_c(6/a),16),by),o=Math.min(2*r,gf),l=2/o,c=2/r,u=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=bc(r,!1,!1),i.texture.minFilter=fn);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ay());const d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ds||e.mapping===Os?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(_c(s),gf),Ey);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bc(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Ay(){return Va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Fe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},hi={basic:{uniforms:Mn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Mn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Mn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Mn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Mn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Mn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Mn([Fe.points,Fe.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Mn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Mn([Fe.common,Fe.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Mn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Mn([Fe.sprite,Fe.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Mn([Fe.common,Fe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Mn([Fe.lights,Fe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};hi.physical={uniforms:Mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};const Uo={r:0,b:0,g:0},wy=new ft,Gm=new ut;Gm.set(-1,0,0,0,1,0,0,0,1);function Ry(n,e,t,i,s,a){const r=new ke(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,g=null;function x(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){const _=E.mapping;(_===ds||_===Os||_===Jo||_===Zo)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(w):E=e.get(E)}return E}function m(w){const E=w.background;let _=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));const b=w.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==b){const C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Ty(n)),_.renderTarget=g.fromTexture(E,b,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function p(w){let E=!1;const _=x(w);_===null?y(r,o):_&&_.isColor&&(y(_,1),E=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,E){const _=x(E);_&&_.isCubeTexture?(c===void 0&&(c=new Ge(new Gn(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Oa(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gm),c.material.toneMapped=Tt.getTransfer(_.colorSpace)!==Nt,(u!==_||h!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ge(new wn(2,2),new yi({name:"BackgroundMaterial",uniforms:Oa(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(_.colorSpace)!==Nt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,E){w.getRGB(Uo,Lm(n)),t.buffers.color.setClear(Uo.r,Uo.g,Uo.b,E,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(w,E=1){r.set(w),o=E,y(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(r,o)},render:p,addToRenderList:v,dispose:M}}function Cy(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let a=s,r=!1;function o(P,N,R,z,W){let q=!1;const V=h(P,z,R,N);a!==V&&(a=V,c(a.object)),q=f(P,z,R,W),q&&g(P,z,R,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,M(P,N,R,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function h(P,N,R,z){const W=z.wireframe===!0;let q=i[N.id];q===void 0&&(q={},i[N.id]=q);const V=P.isInstancedMesh===!0?P.id:0;let X=q[V];X===void 0&&(X={},q[V]=X);let B=X[R.id];B===void 0&&(B={},X[R.id]=B);let K=B[W];return K===void 0&&(K=d(l()),B[W]=K),K}function d(P){const N=[],R=[],z=[];for(let W=0;W<t;W++)N[W]=0,R[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:R,attributeDivisors:z,object:P,attributes:{},index:null}}function f(P,N,R,z){const W=a.attributes,q=N.attributes;let V=0;const X=R.getAttributes();for(const B in X)if(X[B].location>=0){const te=W[B];let oe=q[B];if(oe===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(oe=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(oe=P.instanceColor)),te===void 0||te.attribute!==oe||oe&&te.data!==oe.data)return!0;V++}return a.attributesNum!==V||a.index!==z}function g(P,N,R,z){const W={},q=N.attributes;let V=0;const X=R.getAttributes();for(const B in X)if(X[B].location>=0){let te=q[B];te===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(te=P.instanceColor));const oe={};oe.attribute=te,te&&te.data&&(oe.data=te.data),W[B]=oe,V++}a.attributes=W,a.attributesNum=V,a.index=z}function x(){const P=a.newAttributes;for(let N=0,R=P.length;N<R;N++)P[N]=0}function m(P){p(P,0)}function p(P,N){const R=a.newAttributes,z=a.enabledAttributes,W=a.attributeDivisors;R[P]=1,z[P]===0&&(n.enableVertexAttribArray(P),z[P]=1),W[P]!==N&&(n.vertexAttribDivisor(P,N),W[P]=N)}function v(){const P=a.newAttributes,N=a.enabledAttributes;for(let R=0,z=N.length;R<z;R++)N[R]!==P[R]&&(n.disableVertexAttribArray(R),N[R]=0)}function y(P,N,R,z,W,q,V){V===!0?n.vertexAttribIPointer(P,N,R,W,q):n.vertexAttribPointer(P,N,R,z,W,q)}function M(P,N,R,z){x();const W=z.attributes,q=R.getAttributes(),V=N.defaultAttributeValues;for(const X in q){const B=q[X];if(B.location>=0){let K=W[X];if(K===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){const te=K.normalized,oe=K.itemSize,_e=e.get(K);if(_e===void 0)continue;const J=_e.buffer,ve=_e.type,De=_e.bytesPerElement,Ke=ve===n.INT||ve===n.UNSIGNED_INT||K.gpuType===gh;if(K.isInterleavedBufferAttribute){const Re=K.data,$e=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,bt=K.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let qe=0;qe<B.locationSize;qe++)p(B.location+qe,Re.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let qe=0;qe<B.locationSize;qe++)m(B.location+qe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let qe=0;qe<B.locationSize;qe++)y(B.location+qe,oe/B.locationSize,ve,te,$e*De,(bt+oe/B.locationSize*qe)*De,Ke)}else{if(K.isInstancedBufferAttribute){for(let Re=0;Re<B.locationSize;Re++)p(B.location+Re,K.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Re=0;Re<B.locationSize;Re++)m(B.location+Re);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Re=0;Re<B.locationSize;Re++)y(B.location+Re,oe/B.locationSize,ve,te,oe*De,oe/B.locationSize*Re*De,Ke)}}else if(V!==void 0){const te=V[X];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(B.location,te);break;case 3:n.vertexAttrib3fv(B.location,te);break;case 4:n.vertexAttrib4fv(B.location,te);break;default:n.vertexAttrib1fv(B.location,te)}}}}v()}function w(){C();for(const P in i){const N=i[P];for(const R in N){const z=N[R];for(const W in z){const q=z[W];for(const V in q)u(q[V].object),delete q[V];delete z[W]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;const N=i[P.id];for(const R in N){const z=N[R];for(const W in z){const q=z[W];for(const V in q)u(q[V].object),delete q[V];delete z[W]}}delete i[P.id]}function _(P){for(const N in i){const R=i[N];for(const z in R){const W=R[z];if(W[P.id]===void 0)continue;const q=W[P.id];for(const V in q)u(q[V].object),delete q[V];delete W[P.id]}}}function b(P){for(const N in i){const R=i[N],z=P.isInstancedMesh===!0?P.id:0,W=R[z];if(W!==void 0){for(const q in W){const V=W[q];for(const X in V)u(V[X].object),delete V[X];delete W[q]}delete R[z],Object.keys(R).length===0&&delete i[N]}}}function C(){A(),r=!0,a!==s&&(a=s,c(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Py(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Iy(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==Zn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==On&&_!==Un&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:E}}function Ly(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new ss,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||a&&!m)a?u(null):c();else{const v=a?0:i,y=v*4;let M=p.clippingState||null;l.value=M,M=u(g,d,y,f);for(let w=0;w!==y;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==x;++y,M+=4)r.copy(h[y]).applyMatrix4(v,o),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const _f=256,Ny=3,Dy=20,Wm=256,Xm=16,Oy=3,Uy=new O,Fy=new ke;class Ec{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vm(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=Uy}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Fy));const m=new kh(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_f,_c(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Os?this._setSize(e.image.length===0?_f:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=bc(e,!1,!1),i=Math.log2(e)-Ny;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=By(),this._integrationMaterial=zy());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Xm);for(let r=0;r<=i;r++){const o=Ec.lodToRoughness(r,i);if(r>i-Oy)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Wm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ky());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function By(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zy(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ky(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===Jo||f===Zo)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new Gh(g.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===Jo||f===Zo,x=f===ds||f===Os;if(g||x){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Ec(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const v=d.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Ec(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Jo?d.mapping=ds:f===Zo&&(d.mapping=Os),d}function l(d){let f=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Vy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Qn("WebGLRenderer: "+i+" extension not supported."),s}}}function Gy(n,e,t,i){const s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);const x=a.get(g);x&&(e.remove(x),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(g){const x=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const v=x!==null?x.count:m.count-1,y=m.count>=65535?mm:pm,M=new y(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){const _=x.array;p=x.version;for(let b=0,C=0;b<v;b+=3){const A=_[b+0],P=_[b+1],N=_[b+2];w[C++]=A,w[C++]=P,w[C++]=P,w[C++]=N,w[C++]=N,w[C++]=A}}else{p=m.version;for(let _=0,b=0;_<v;_+=3){const C=_+0,A=_+1,P=_+2;w[b++]=C,w[b++]=A,w[b++]=A,w[b++]=P,w[b++]=P,w[b++]=C}}M.version=p;const E=a.get(g);E&&e.remove(E),a.set(g,M)}function d(g){const x=a.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&h(g)}else h(g);return a.get(g)}function f(){for(const g in s){const x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Wy(n,e,t){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,d){n.drawElements(i,d,a,h*r),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,a,h*r,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xy(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:at("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $y(n,e,t){const i=new WeakMap,s=new Ct;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let A=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",A)};var f=A;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let w=o.attributes.position.count*M,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*h),b=new hm(_,w,E,h);b.type=Un,b.needsUpdate=!0;const C=M*4;for(let P=0;P<h;P++){const N=p[P],R=v[P],z=y[P],W=w*E*4*P;for(let q=0;q<N.count;q++){const V=q*C;g===!0&&(s.fromBufferAttribute(N,q),_[W+V+0]=s.x,_[W+V+1]=s.y,_[W+V+2]=s.z,_[W+V+3]=0),x===!0&&(s.fromBufferAttribute(R,q),_[W+V+4]=s.x,_[W+V+5]=s.y,_[W+V+6]=s.z,_[W+V+7]=0),m===!0&&(s.fromBufferAttribute(z,q),_[W+V+8]=s.x,_[W+V+9]=s.y,_[W+V+10]=s.z,_[W+V+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new pe(w,E)},i.set(o,d),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function qy(n,e,t,i,s){let a=new WeakMap;function r(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return d}function o(){a=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const Yy={[Vp]:"LINEAR_TONE_MAPPING",[Gp]:"REINHARD_TONE_MAPPING",[Wp]:"CINEON_TONE_MAPPING",[mh]:"ACES_FILMIC_TONE_MAPPING",[$p]:"AGX_TONE_MAPPING",[qp]:"NEUTRAL_TONE_MAPPING",[Xp]:"CUSTOM_TONE_MAPPING"};function Ky(n,e,t,i,s,a){const r=new pi(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new zt;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));const h=new ax({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(u,h),f=new Yr(-1,1,1,-1,0,1);let g=null,x=null,m=!1,p,v=null,y=[],M=!1,w=performance.now();this.setSize=function(E,_){r.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let b=0;b<y.length;b++){const C=y[b];C.setSize&&C.setSize(E,_)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const _=r.width,b=r.height;y.length>0&&o===null&&(o=new pi(_,b,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(_,b,{type:vi,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&y.some(A=>A.needsDepthTexture===!0);C!==(r.depthTexture!==null)&&(C===!0&&c===null&&(c=new Na(_,b),a===!0&&(c.format=Oi,c.type=Ia)),r.dispose(),r.depthTexture=C?c:null,r.resolveDepthBuffer=C,r.storeMultisampledDepthBuffer=C);for(let A=0;A<y.length;A++){const P=y[A];P.setSize&&P.setSize(_,b),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,_){if(m||E.toneMapping===Gi&&y.length===0)return!1;if(v=_,_!==null){const b=_.width,C=_.height;(r.width!==b||r.height!==C)&&this.setSize(b,C)}return M===!1&&E.setRenderTarget(r),p=E.toneMapping,E.toneMapping=Gi,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=p,m=!0;const _=performance.now(),b=(_-w)/1e3;w=_;let C=r,A=o;for(let P=0;P<y.length;P++){const N=y[P];N.enabled!==!1&&(N.render(E,A,C,b),N.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,h.defines={},Tt.getTransfer(g)===Nt&&(h.defines.SRGB_TRANSFER="");const P=Yy[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(v),E.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const $m=new an,qm=new Na(1,1),Ym=new ym(1),Km=new hm,Jm=new e_,Zm=new Mm,xf=[],vf=[],Mf=new Float32Array(16),yf=new Float32Array(9),Sf=new Float32Array(4);function Ga(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=xf[s];if(a===void 0&&(a=new Float32Array(s),xf[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gc(n,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function jy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function Qy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function eS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(on(t,i))return;Sf.set(i),n.uniformMatrix2fv(this.addr,!1,Sf),cn(t,i)}}function tS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(on(t,i))return;yf.set(i),n.uniformMatrix3fv(this.addr,!1,yf),cn(t,i)}}function nS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(on(t,i))return;Mf.set(i),n.uniformMatrix4fv(this.addr,!1,Mf),cn(t,i)}}function iS(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function aS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function rS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function oS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function lS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function uS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function Wc(n){return n.version===0&&(n.compareFunction=om,n.needsUpdate=!0),n}function hS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Wc(qm):a=$m,t.setTexture2D(e||a,s)}function dS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jm,s)}function fS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Wc(Ym):a=Zm,t.setTextureCube(e||a,s)}function pS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Km,s)}function mS(n){switch(n){case 5126:return Jy;case 35664:return Zy;case 35665:return jy;case 35666:return Qy;case 35674:return eS;case 35675:return tS;case 35676:return nS;case 5124:case 35670:return iS;case 35667:case 35671:return sS;case 35668:case 35672:return aS;case 35669:case 35673:return rS;case 5125:return oS;case 36294:return cS;case 36295:return lS;case 36296:return uS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return dS;case 35680:case 36300:case 36308:case 36293:return fS;case 36289:case 36303:case 36311:case 36292:return pS}}function gS(n,e){n.uniform1fv(this.addr,e)}function _S(n,e){const t=Ga(e,this.size,2);n.uniform2fv(this.addr,t)}function xS(n,e){const t=Ga(e,this.size,3);n.uniform3fv(this.addr,t)}function vS(n,e){const t=Ga(e,this.size,4);n.uniform4fv(this.addr,t)}function MS(n,e){const t=Ga(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yS(n,e){const t=Ga(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SS(n,e){const t=Ga(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bS(n,e){n.uniform1iv(this.addr,e)}function ES(n,e){n.uniform2iv(this.addr,e)}function TS(n,e){n.uniform3iv(this.addr,e)}function AS(n,e){n.uniform4iv(this.addr,e)}function wS(n,e){n.uniform1uiv(this.addr,e)}function RS(n,e){n.uniform2uiv(this.addr,e)}function CS(n,e){n.uniform3uiv(this.addr,e)}function PS(n,e){n.uniform4uiv(this.addr,e)}function IS(n,e,t){const i=this.cache,s=e.length,a=Gc(t,s);on(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Wc(qm):r=$m;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function LS(n,e,t){const i=this.cache,s=e.length,a=Gc(t,s);on(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Jm,a[r])}function NS(n,e,t){const i=this.cache,s=e.length,a=Gc(t,s);on(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wc(Ym):r=Zm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function DS(n,e,t){const i=this.cache,s=e.length,a=Gc(t,s);on(i,a)||(n.uniform1iv(this.addr,a),cn(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Km,a[r])}function OS(n){switch(n){case 5126:return gS;case 35664:return _S;case 35665:return xS;case 35666:return vS;case 35674:return MS;case 35675:return yS;case 35676:return SS;case 5124:case 35670:return bS;case 35667:case 35671:return ES;case 35668:case 35672:return TS;case 35669:case 35673:return AS;case 5125:return wS;case 36294:return RS;case 36295:return CS;case 36296:return PS;case 35678:case 36198:case 36298:case 36306:case 35682:return IS;case 35679:case 36299:case 36307:return LS;case 35680:case 36300:case 36308:case 36293:return NS;case 36289:case 36303:case 36311:case 36292:return DS}}class US{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mS(t.type)}}class FS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OS(t.type)}}class BS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Nl=/(\w+)(\])?(\[|\.)?/g;function bf(n,e){n.seq.push(e),n.map[e.id]=e}function zS(n,e,t){const i=n.name,s=i.length;for(Nl.lastIndex=0;;){const a=Nl.exec(i),r=Nl.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){bf(t,c===void 0?new US(o,n,e):new FS(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new BS(o),bf(t,h)),t=h}}}class ic{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);zS(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Ef(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const kS=37297;let HS=0;function VS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Tf=new ut;function GS(n){Tt._getMatrix(Tf,Tt.workingColorSpace,n);const e=`mat3( ${Tf.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(n)){case mc:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Af(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+VS(n.getShaderSource(e),o)}else return a}function WS(n,e){const t=GS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const XS={[Vp]:"Linear",[Gp]:"Reinhard",[Wp]:"Cineon",[mh]:"ACESFilmic",[$p]:"AgX",[qp]:"Neutral",[Xp]:"Custom"};function $S(n,e){const t=XS[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fo=new O;function qS(){Tt.getLuminanceCoefficients(Fo);const n=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function KS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function JS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function br(n){return n!==""}function wf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ZS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(n){return n.replace(ZS,jS)}function jS(n,e){const t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zu(t)}const QS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(n){return n.replace(QS,eb)}function eb(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Pf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const tb={[Ko]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function nb(n){return tb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ib={[Os]:"ENVMAP_MODE_REFRACTION"};function sb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ib[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ab={[Hp]:"ENVMAP_BLENDING_MULTIPLY",[gg]:"ENVMAP_BLENDING_MIX",[_g]:"ENVMAP_BLENDING_ADD"};function rb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ab[n.combine]||"ENVMAP_BLENDING_NONE"}function ob(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=nb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sb(t),h=rb(t),d=YS(t),f=KS(a),g=s.createProgram();let x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(br).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(br).join(`
`),m.length>0&&(m+=`
`)):(x=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?$S("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,WS("linearToOutputTexel",t.outputColorSpace),qS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),r=Zu(r),r=wf(r,t),r=Rf(r,t),o=Zu(o),o=wf(o,t),o=Rf(o,t),r=Cf(r),o=Cf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=p+x+r,y=p+m+o,M=Ef(s,s.VERTEX_SHADER,v),w=Ef(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(w)||"",z=P.trim(),W=N.trim(),q=R.trim();let V=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,w);else{const B=Af(s,M,"vertex"),K=Af(s,w,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+B+`
`+K)}else z!==""?Ze("WebGLProgram: Program Info Log:",z):(W===""||q==="")&&(X=!1);X&&(A.diagnostics={runnable:V,programLog:z,vertexShader:{log:W,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(M),s.deleteShader(w),_=new ic(s,g),b=JS(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,kS)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}let cb=0;class lb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ub(e),t.set(e,i)),i}}class ub{constructor(e){this.id=cb++,this.code=e,this.usedTimes=0}}function hb(n){return n===Us||n===hc||n===dc}function db(n,e,t,i,s,a){const r=new dm,o=new lb,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,C,A,P,N){const R=A.fog,z=P.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||W,q),X=d[_.type];let B=i.precision;_.precision!==null&&(B=i.getMaxPrecision(_.precision),B!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));const K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,te=K!==void 0?K.length:0;let oe=0;z.morphAttributes.position!==void 0&&(oe=1),z.morphAttributes.normal!==void 0&&(oe=2),z.morphAttributes.color!==void 0&&(oe=3);let _e,J,ve,De;if(X){const Ne=hi[X];_e=Ne.vertexShader,J=Ne.fragmentShader}else{_e=_.vertexShader,J=_.fragmentShader;const Ne=o.getVertexShaderStage(_),mt=o.getFragmentShaderStage(_);o.update(_,Ne,mt),ve=Ne.id,De=mt.id}const Ke=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),$e=P.isInstancedMesh===!0,bt=P.isBatchedMesh===!0,qe=!!_.map,lt=!!_.matcap,pt=!!V,ae=pt&&V.isPMREMTexture===!0,be=!!_.aoMap,xe=!!_.lightMap,we=!!_.bumpMap&&_.wireframe===!1,L=!!_.normalMap,G=!!_.displacementMap,k=!!_.emissiveMap,ne=!!_.metalnessMap,ie=!!_.roughnessMap,ce=_.anisotropy>0,D=_.clearcoat>0,We=_.diffuseRoughness>0,Ue=_.dispersion>0,ht=_.retroreflectivity>0,Ee=_.iridescence>0,Vt=_.sheen>0,nt=_.transmission>0,rt=ce&&!!_.anisotropyMap,I=D&&!!_.clearcoatMap,T=D&&!!_.clearcoatNormalMap,ee=D&&!!_.clearcoatRoughnessMap,fe=We&&!!_.diffuseRoughnessMap,he=Ee&&!!_.iridescenceMap,Te=Ee&&!!_.iridescenceThicknessMap,Pe=Vt&&!!_.sheenColorMap,le=Vt&&!!_.sheenRoughnessMap,ue=!!_.specularMap,Ae=!!_.specularColorMap,He=!!_.specularIntensityMap,H=nt&&!!_.transmissionMap,re=nt&&!!_.thicknessMap,ge=!!_.gradientMap,Me=!!_.alphaMap,Le=_.alphaTest>0,Oe=!!_.alphaHash,je=!!_.extensions;let me=Gi;_.toneMapped&&(Ke===null||Ke.isXRRenderTarget===!0)&&(me=n.toneMapping);const dt=ae?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Xe={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:_e,fragmentShader:J,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:De,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:bt,batchingColor:bt&&P._colorsTexture!==null,instancing:$e,instancingColor:$e&&P.instanceColor!==null,instancingMorph:$e&&P.morphTexture!==null,outputColorSpace:Ke===null?n.outputColorSpace:Ke.isXRRenderTarget===!0?Ke.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:lt,envMap:pt,envMapMode:pt&&V.mapping,envMapPMREM:ae,envMapMaxLod:ae?dt.length-1:null,envMapSize:ae?dt[0].width:null,aoMap:be,lightMap:xe,bumpMap:we,normalMap:L,displacementMap:G,emissiveMap:k,normalMapObjectSpace:L&&_.normalMapType===bg,normalMapTangentSpace:L&&_.normalMapType===pc,packedNormalMap:L&&_.normalMapType===pc&&hb(_.normalMap.format),metalnessMap:ne,roughnessMap:ie,anisotropy:ce,anisotropyMap:rt,clearcoat:D,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:ee,diffuseRoughness:We,diffuseRoughnessMap:fe,dispersion:Ue,retroreflection:ht,iridescence:Ee,iridescenceMap:he,iridescenceThicknessMap:Te,sheen:Vt,sheenColorMap:Pe,sheenRoughnessMap:le,specularMap:ue,specularColorMap:Ae,specularIntensityMap:He,transmission:nt,transmissionMap:H,thicknessMap:re,gradientMap:ge,opaque:_.transparent===!1&&_.blending===Vi&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:Le,alphaHash:Oe,combine:_.combine,mapUv:qe&&f(_.map.channel),aoMapUv:be&&f(_.aoMap.channel),lightMapUv:xe&&f(_.lightMap.channel),bumpMapUv:we&&f(_.bumpMap.channel),normalMapUv:L&&f(_.normalMap.channel),displacementMapUv:G&&f(_.displacementMap.channel),emissiveMapUv:k&&f(_.emissiveMap.channel),metalnessMapUv:ne&&f(_.metalnessMap.channel),roughnessMapUv:ie&&f(_.roughnessMap.channel),anisotropyMapUv:rt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:le&&f(_.sheenRoughnessMap.channel),specularMapUv:ue&&f(_.specularMap.channel),specularColorMapUv:Ae&&f(_.specularColorMap.channel),specularIntensityMapUv:He&&f(_.specularIntensityMap.channel),transmissionMapUv:H&&f(_.transmissionMap.channel),thicknessMapUv:re&&f(_.thicknessMap.channel),alphaMapUv:Me&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(L||ce),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(qe||Me),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&L===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Re,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&Tt.getTransfer(_.map.colorSpace)===Nt,decodeVideoTextureEmissive:k&&_.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(_.emissiveMap.colorSpace)===Nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$t,flipSided:_.side===yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&_.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function v(_){const b=d[_.type];let C;if(b){const A=hi[b];C=nx.clone(A.uniforms)}else C=_.uniforms;return C}function y(_,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new ob(n,b,_,s),c.push(C),u.set(b,C)),C}function M(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function fb(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function pb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function If(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lf(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,m,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=r(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function l(d,f,g,x,m,p,v){v.reversedDepth===!0&&(m=-m);const y=o(d,f,g,x,m,p);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(d,f,g,x,m,p){const v=o(d,f,g,x,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||pb),i.length>1&&i.sort(f||If),s.length>1&&s.sort(f||If)}function h(){for(let d=e,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:h,sort:u}}function mb(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new Lf,n.set(i,[r])):s>=a.length?(r=new Lf,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function gb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ke};break;case"SpotLight":t={position:new O,direction:new O,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function _b(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let xb=0;function vb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Mb(n){const e=new gb,t=_b(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,a=new ft,r=new ft;function o(c){let u=0,h=0,d=0,f=0,g=0,x=0,m=0,p=0,v=0,y=0,M=0,w=0,E=0,_=0,b=0,C=0;c.sort(vb);for(let P=0,N=c.length;P<N;P++){const R=c[P],z=R.color,W=R.intensity,q=R.distance;let V=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Us?V=R.shadow.map.texture:V=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=z.r*W,h+=z.g*W,d+=z.b*W;else if(R.isSunLight){const X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,K=t.get(R);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=V;const te=B.getViewportCount();for(let oe=0;oe<te;oe++)i.sunShadowMatrix[x+oe]=B.getMatrix(oe),i.sunShadowCascade[x+oe]=B._cascadeData[oe];x+=te,g++}i.sun[f]=X,f++}else if(R.isDirectionalLight){const X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,K=t.get(R);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=R.shadow.matrix,w++}i.directional[m]=X,m++}else if(R.isSpotLight){const X=e.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(z).multiplyScalar(W),X.distance=q,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,i.spot[v]=X;const B=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,B.updateMatrices(R),R.castShadow&&C++),i.spotLightMatrix[v]=B.matrix,R.castShadow){const K=t.get(R);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=V,_++}v++}else if(R.isRectAreaLight){const X=e.get(R);X.color.copy(z).multiplyScalar(W),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),i.rectArea[y]=X,y++}else if(R.isPointLight){const X=e.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){const B=R.shadow,K=t.get(R);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,K.shadowCameraNear=B.camera.near,K.shadowCameraFar=B.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=R.shadow.matrix,E++}i.point[p]=X,p++}else if(R.isHemisphereLight){const X=e.get(R);X.skyColor.copy(R.color).multiplyScalar(W),X.groundColor.copy(R.groundColor).multiplyScalar(W),i.hemi[M]=X,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==E||A.numSpotShadows!==_||A.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=y,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=m,A.pointLength=p,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=E,A.numSpotShadows=_,A.numSpotMaps=b,i.version=xb++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,m=0;const p=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),h++}else if(M.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(M.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),r.identity(),a.copy(M.matrixWorld),a.premultiply(p),r.extractRotation(a),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),x++}else if(M.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Nf(n){const e=new Mb(n),t=[],i=[],s=[];function a(h){u.camera=h,t.length=0,i.length=0,s.length=0}function r(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function yb(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Nf(n),e.set(s,[o])):a>=r.length?(o=new Nf(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Eb=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Tb=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Df=new ft,lr=new O,Dl=new O;function Ab(n,e,t){let i=new Vr;const s=new pe,a=new pe,r=new Ct,o=new rx,l=new ox,c={},u=t.maxTextureSize,h={[hs]:yn,[yn]:hs,[$t]:$t},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Sb,fragmentShader:bb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new zt;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let p=this.type;this.render=function(E,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Bp&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ko);const C=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Aa),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const R=p!==this.type;R&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=E.length;z<W;z++){const q=E[z],V=q.shadow;if(V===void 0){Ze("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const X=V.getFrameExtents();s.multiply(X),a.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/X.x),s.x=a.x*X.x,V.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/X.y),s.y=a.y*X.y,V.mapSize.y=a.y));const B=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=B,V.map===null||R===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===yr){if(q.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pi(s.x,s.y,{format:Us,type:vi,minFilter:fn,magFilter:fn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Na(s.x,s.y,Un),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=Yi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut}else q.isPointLight?(V.map=new Gh(s.x),V.map.depthTexture=new ym(s.x,xi)):(V.map=new pi(s.x,s.y),V.map.depthTexture=new Na(s.x,s.y,xi)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=Yi,this.type===Ko?(V.map.depthTexture.compareFunction=B?rm:am,V.map.depthTexture.minFilter=fn,V.map.depthTexture.magFilter=fn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,b);const te=V.camera.layers.mask&4294967294?V.camera.layers:b.layers;for(let oe=0;oe<K;oe++){const _e=V.getCamera(oe);if(q.isPointLight){const J=V.camera,ve=V.matrix,De=q.distance||J.far;De!==J.far&&(J.far=De,J.updateProjectionMatrix()),lr.setFromMatrixPosition(q.matrixWorld),J.position.copy(lr),Dl.copy(J.position),Dl.add(Eb[oe]),J.up.copy(Tb[oe]),J.lookAt(Dl),J.updateMatrixWorld(),ve.makeTranslation(-lr.x,-lr.y,-lr.z),Df.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Df,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,oe),n.clear();else{oe===0&&(n.setRenderTarget(V.map),n.clear());const J=V.getViewport(oe);r.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),N.viewport(r)}i=V.getFrustum(oe),M(_,b,_e,q,te,this.type)}V.isPointLightShadow!==!0&&this.type===yr&&v(V,b),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(C,A,P)};function v(E,_){const b=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new pi(s.x,s.y,{format:Us,type:vi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,b,f,x,null)}function y(E,_,b,C){let A=null;const P=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)A=P;else if(A=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=A.uuid,R=_.uuid;let z=c[N];z===void 0&&(z={},c[N]=z);let W=z[R];W===void 0&&(W=A.clone(),z[R]=W,_.addEventListener("dispose",w)),A=W}if(A.visible=_.visible,A.wireframe=_.wireframe,C===yr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:h[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=n.properties.get(A);N.light=b}return A}function M(E,_,b,C,A,P){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===yr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const z=e.update(E),W=E.material;if(Array.isArray(W)){const q=z.groups;for(let V=0,X=q.length;V<X;V++){const B=q[V],K=W[B.materialIndex];if(K&&K.visible){const te=y(E,K,C,P);E.onBeforeShadow(n,E,_,b,z,te,B),n.renderBufferDirect(b,null,z,te,E,B),E.onAfterShadow(n,E,_,b,z,te,B)}}}else if(W.visible){const q=y(E,W,C,P);E.onBeforeShadow(n,E,_,b,z,q,null),n.renderBufferDirect(b,null,z,q,E,null),E.onAfterShadow(n,E,_,b,z,q,null)}}const R=E.children;for(let z=0,W=R.length;z<W;z++)M(R[z],_,b,C,A,P)}function w(E){E.target.removeEventListener("dispose",w);for(const b in c){const C=c[b],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function wb(n,e){function t(){let H=!1;const re=new Ct;let ge=null;const Me=new Ct(0,0,0,0);return{setMask:function(Le){ge!==Le&&!H&&(n.colorMask(Le,Le,Le,Le),ge=Le)},setLocked:function(Le){H=Le},setClear:function(Le,Oe,je,me,dt){dt===!0&&(Le*=me,Oe*=me,je*=me),re.set(Le,Oe,je,me),Me.equals(re)===!1&&(n.clearColor(Le,Oe,je,me),Me.copy(re))},reset:function(){H=!1,ge=null,Me.set(-1,0,0,0)}}}function i(){let H=!1,re=!1,ge=null,Me=null,Le=null;return{setReversed:function(Oe){if(re!==Oe){const je=e.get("EXT_clip_control");Oe?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),re=Oe;const me=Le;Le=null,this.setClear(me)}},getReversed:function(){return re},setTest:function(Oe){Oe?Re(n.DEPTH_TEST):$e(n.DEPTH_TEST)},setMask:function(Oe){ge!==Oe&&!H&&(n.depthMask(Oe),ge=Oe)},setFunc:function(Oe){if(re&&(Oe=Ng[Oe]),Me!==Oe){switch(Oe){case ru:n.depthFunc(n.NEVER);break;case ou:n.depthFunc(n.ALWAYS);break;case cu:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case lu:n.depthFunc(n.EQUAL);break;case uu:n.depthFunc(n.GEQUAL);break;case hu:n.depthFunc(n.GREATER);break;case du:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Oe}},setLocked:function(Oe){H=Oe},setClear:function(Oe){Le!==Oe&&(Le=Oe,re&&(Oe=1-Oe),n.clearDepth(Oe))},reset:function(){H=!1,ge=null,Me=null,Le=null,re=!1}}}function s(){let H=!1,re=null,ge=null,Me=null,Le=null,Oe=null,je=null,me=null,dt=null;return{setTest:function(Xe){H||(Xe?Re(n.STENCIL_TEST):$e(n.STENCIL_TEST))},setMask:function(Xe){re!==Xe&&!H&&(n.stencilMask(Xe),re=Xe)},setFunc:function(Xe,Ne,mt){(ge!==Xe||Me!==Ne||Le!==mt)&&(n.stencilFunc(Xe,Ne,mt),ge=Xe,Me=Ne,Le=mt)},setOp:function(Xe,Ne,mt){(Oe!==Xe||je!==Ne||me!==mt)&&(n.stencilOp(Xe,Ne,mt),Oe=Xe,je=Ne,me=mt)},setLocked:function(Xe){H=Xe},setClear:function(Xe){dt!==Xe&&(n.clearStencil(Xe),dt=Xe)},reset:function(){H=!1,re=null,ge=null,Me=null,Le=null,Oe=null,je=null,me=null,dt=null}}}const a=new t,r=new i,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,y=null,M=null,w=null,E=null,_=null,b=new ke(0,0,0),C=0,A=!1,P=null,N=null,R=null,z=null,W=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,X=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=X>=2);let K=null,te={};const oe=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),J=new Ct().fromArray(oe),ve=new Ct().fromArray(_e);function De(H,re,ge,Me){const Le=new Uint8Array(4),Oe=n.createTexture();n.bindTexture(H,Oe),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ge;je++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(re+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Oe}const Ke={};Ke[n.TEXTURE_2D]=De(n.TEXTURE_2D,n.TEXTURE_2D,1),Ke[n.TEXTURE_CUBE_MAP]=De(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[n.TEXTURE_2D_ARRAY]=De(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ke[n.TEXTURE_3D]=De(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Re(n.DEPTH_TEST),r.setFunc(Dr),L(!1),G(od),Re(n.CULL_FACE),xe(Aa);function Re(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function $e(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function bt(H,re){return H===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===re&&d[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),d[n.DRAW_FRAMEBUFFER]=re,d[n.READ_FRAMEBUFFER]=re,!0):d[H]===re?!1:(n.bindFramebuffer(H,re),d[H]=re,!0)}function qe(H){return H===n.FRAMEBUFFER&&(H=n.DRAW_FRAMEBUFFER),d[H]||null}function lt(H,re){let ge=g,Me=!1;if(H){ge=f.get(re),ge===void 0&&(ge=[],f.set(re,ge));const Le=H.textures;if(ge.length!==Le.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Oe=0,je=Le.length;Oe<je;Oe++)ge[Oe]=n.COLOR_ATTACHMENT0+Oe;ge.length=Le.length,Me=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Me=!0);Me&&n.drawBuffers(ge)}function pt(H){return x!==H?(n.useProgram(H),x=H,!0):!1}const ae={[ga]:n.FUNC_ADD,[Q0]:n.FUNC_SUBTRACT,[eg]:n.FUNC_REVERSE_SUBTRACT};ae[tg]=n.MIN,ae[ng]=n.MAX;const be={[ig]:n.ZERO,[sg]:n.ONE,[ag]:n.SRC_COLOR,[zp]:n.SRC_ALPHA,[hg]:n.SRC_ALPHA_SATURATE,[lg]:n.DST_COLOR,[og]:n.DST_ALPHA,[rg]:n.ONE_MINUS_SRC_COLOR,[kp]:n.ONE_MINUS_SRC_ALPHA,[ug]:n.ONE_MINUS_DST_COLOR,[cg]:n.ONE_MINUS_DST_ALPHA,[dg]:n.CONSTANT_COLOR,[fg]:n.ONE_MINUS_CONSTANT_COLOR,[pg]:n.CONSTANT_ALPHA,[mg]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(H,re,ge,Me,Le,Oe,je,me,dt,Xe){if(H===Aa){m===!0&&($e(n.BLEND),m=!1);return}if(m===!1&&(Re(n.BLEND),m=!0),H!==j0){if(H!==p||Xe!==A){if((v!==ga||w!==ga)&&(n.blendEquation(n.FUNC_ADD),v=ga,w=ga),Xe)switch(H){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFunc(n.ONE,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:at("WebGLState: Invalid blending: ",H);break}else switch(H){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cd:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ld:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",H);break}y=null,M=null,E=null,_=null,b.set(0,0,0),C=0,p=H,A=Xe}return}Le=Le||re,Oe=Oe||ge,je=je||Me,(re!==v||Le!==w)&&(n.blendEquationSeparate(ae[re],ae[Le]),v=re,w=Le),(ge!==y||Me!==M||Oe!==E||je!==_)&&(n.blendFuncSeparate(be[ge],be[Me],be[Oe],be[je]),y=ge,M=Me,E=Oe,_=je),(me.equals(b)===!1||dt!==C)&&(n.blendColor(me.r,me.g,me.b,dt),b.copy(me),C=dt),p=H,A=!1}function we(H,re){H.side===$t?$e(n.CULL_FACE):Re(n.CULL_FACE);let ge=H.side===yn;re&&(ge=!ge),L(ge),H.blending===Vi&&H.transparent===!1?xe(Aa):xe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),a.setMask(H.colorWrite);const Me=H.stencilWrite;o.setTest(Me),Me&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ne(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Re(n.SAMPLE_ALPHA_TO_COVERAGE):$e(n.SAMPLE_ALPHA_TO_COVERAGE)}function L(H){P!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),P=H)}function G(H){H!==J0?(Re(n.CULL_FACE),H!==N&&(H===od?n.cullFace(n.BACK):H===Z0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$e(n.CULL_FACE),N=H}function k(H){H!==R&&(V&&n.lineWidth(H),R=H)}function ne(H,re,ge){H?(Re(n.POLYGON_OFFSET_FILL),(z!==re||W!==ge)&&(z=re,W=ge,r.getReversed()&&(re=-re,ge=-ge),n.polygonOffset(re,ge))):$e(n.POLYGON_OFFSET_FILL)}function ie(H){H?Re(n.SCISSOR_TEST):$e(n.SCISSOR_TEST)}function ce(H){H===void 0&&(H=n.TEXTURE0+q-1),K!==H&&(n.activeTexture(H),K=H)}function D(H,re,ge){ge===void 0&&(K===null?ge=n.TEXTURE0+q-1:ge=K);let Me=te[ge];Me===void 0&&(Me={type:void 0,texture:void 0},te[ge]=Me),(Me.type!==H||Me.texture!==re)&&(K!==ge&&(n.activeTexture(ge),K=ge),n.bindTexture(H,re||Ke[H]),Me.type=H,Me.texture=re)}function We(){const H=te[K];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ue(){try{n.compressedTexImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function Ee(){try{n.texSubImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function Vt(){try{n.texSubImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function I(){try{n.texStorage2D(...arguments)}catch(H){at("WebGLState:",H)}}function T(){try{n.texStorage3D(...arguments)}catch(H){at("WebGLState:",H)}}function ee(){try{n.texImage2D(...arguments)}catch(H){at("WebGLState:",H)}}function fe(){try{n.texImage3D(...arguments)}catch(H){at("WebGLState:",H)}}function he(H){return h[H]!==void 0?h[H]:n.getParameter(H)}function Te(H,re){h[H]!==re&&(n.pixelStorei(H,re),h[H]=re)}function Pe(H){J.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),J.copy(H))}function le(H){ve.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ve.copy(H))}function ue(H,re){let ge=c.get(re);ge===void 0&&(ge=new WeakMap,c.set(re,ge));let Me=ge.get(H);Me===void 0&&(Me=n.getUniformBlockIndex(re,H.name),n.uniformBlockBinding(re,Me,Me),ge.set(H,Me))}function Ae(H,re,ge){const Le=c.get(re).get(H);l[Le]!==ge&&(n.bindBufferBase(n.UNIFORM_BUFFER,Le,ge),l[Le]=ge)}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,te={},d={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,v=null,y=null,M=null,w=null,E=null,_=null,b=new ke(0,0,0),C=0,A=!1,P=null,N=null,R=null,z=null,W=null,J.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Re,disable:$e,bindFramebuffer:bt,getBoundFramebuffer:qe,drawBuffers:lt,useProgram:pt,setBlending:xe,setMaterial:we,setFlipSided:L,setCullFace:G,setLineWidth:k,setPolygonOffset:ne,setScissorTest:ie,activeTexture:ce,bindTexture:D,unbindTexture:We,compressedTexImage2D:Ue,compressedTexImage3D:ht,texImage2D:ee,texImage3D:fe,pixelStorei:Te,getParameter:he,updateUBOMapping:ue,uniformBlockBinding:Ae,texStorage2D:I,texStorage3D:T,texSubImage2D:Ee,texSubImage3D:Vt,compressedTexSubImage2D:nt,compressedTexSubImage3D:rt,scissor:Pe,viewport:le,reset:He}}function Rb(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap,h=new Set;let d;const f=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,T){return m?new OffscreenCanvas(I,T):zr("canvas")}function v(I,T,ee){let fe=1;const he=rt(I);if((he.width>ee||he.height>ee)&&(fe=ee/Math.max(he.width,he.height)),fe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Te=Math.floor(fe*he.width),Pe=Math.floor(fe*he.height);d===void 0&&(d=p(Te,Pe));const le=T?p(Te,Pe):d;return le.width=Te,le.height=Pe,le.getContext("2d").drawImage(I,0,0,Te,Pe),Ze("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Te+"x"+Pe+")."),le}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function y(I){return I.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,T,ee,fe,he,Te=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Pe;fe&&(Pe=e.get("EXT_texture_norm16"),Pe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=T;if(T===n.RED&&(ee===n.FLOAT&&(le=n.R32F),ee===n.HALF_FLOAT&&(le=n.R16F),ee===n.UNSIGNED_BYTE&&(le=n.R8),ee===n.UNSIGNED_SHORT&&Pe&&(le=Pe.R16_EXT),ee===n.SHORT&&Pe&&(le=Pe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(le=n.R8UI),ee===n.UNSIGNED_SHORT&&(le=n.R16UI),ee===n.UNSIGNED_INT&&(le=n.R32UI),ee===n.BYTE&&(le=n.R8I),ee===n.SHORT&&(le=n.R16I),ee===n.INT&&(le=n.R32I)),T===n.RG&&(ee===n.FLOAT&&(le=n.RG32F),ee===n.HALF_FLOAT&&(le=n.RG16F),ee===n.UNSIGNED_BYTE&&(le=n.RG8),ee===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RG16_EXT),ee===n.SHORT&&Pe&&(le=Pe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(le=n.RG8UI),ee===n.UNSIGNED_SHORT&&(le=n.RG16UI),ee===n.UNSIGNED_INT&&(le=n.RG32UI),ee===n.BYTE&&(le=n.RG8I),ee===n.SHORT&&(le=n.RG16I),ee===n.INT&&(le=n.RG32I)),T===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(le=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(le=n.RGB16UI),ee===n.UNSIGNED_INT&&(le=n.RGB32UI),ee===n.BYTE&&(le=n.RGB8I),ee===n.SHORT&&(le=n.RGB16I),ee===n.INT&&(le=n.RGB32I)),T===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),ee===n.UNSIGNED_INT&&(le=n.RGBA32UI),ee===n.BYTE&&(le=n.RGBA8I),ee===n.SHORT&&(le=n.RGBA16I),ee===n.INT&&(le=n.RGBA32I)),T===n.RGB&&(ee===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RGB16_EXT),ee===n.SHORT&&Pe&&(le=Pe.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),T===n.RGBA){const ue=Te?mc:Tt.getTransfer(he);ee===n.FLOAT&&(le=n.RGBA32F),ee===n.HALF_FLOAT&&(le=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(le=ue===Nt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RGBA16_EXT),ee===n.SHORT&&Pe&&(le=Pe.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(I,T){let ee;return I?T===null||T===xi||T===Ia?ee=n.DEPTH24_STENCIL8:T===Un?ee=n.DEPTH32F_STENCIL8:T===Or&&(ee=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xi||T===Ia?ee=n.DEPTH_COMPONENT24:T===Un?ee=n.DEPTH_COMPONENT32F:T===Or&&(ee=n.DEPTH_COMPONENT16),ee}function b(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ut&&I.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){const T=new WeakRef(I);i.get(I).__ref=T,g.add(T),x.register(I,T,T)}function A(I){const T=i.get(I).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function P(I){R(I.target)}function N(I){z(I.target)}function R(I){I.removeEventListener("dispose",P),A(I),q(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function z(I){I.removeEventListener("dispose",N),A(I),X(I)}function W(){for(const I of g){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):R(T))}g.clear(),h.clear()}function q(I){const T=i.get(I);if(T.__webglInit===void 0)return;const ee=I.source,fe=f.get(ee);if(fe){const he=fe[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&V(I),Object.keys(fe).length===0&&f.delete(ee)}i.remove(I)}function V(I){const T=i.get(I);n.deleteTexture(T.__webglTexture);const ee=I.source,fe=f.get(ee);delete fe[T.__cacheKey],r.memory.textures--}function X(I){const T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ee=I.depthTexture;if(ee&&ee.renderTarget===I&&R(ee),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let Te=0;Te<T.__webglFramebuffer[he].length;Te++)n.deleteFramebuffer(T.__webglFramebuffer[he][Te]);else n.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)n.deleteFramebuffer(T.__webglFramebuffer[he]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const fe=I.textures;for(let he=0,Te=fe.length;he<Te;he++){const Pe=i.get(fe[he]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),r.memory.textures--),i.remove(fe[he])}i.remove(I)}let B=0;function K(){B=0}function te(){return B}function oe(I){B=I}function _e(){const I=B;return I>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function J(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ve(I,T){const ee=i.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){const fe=I.image;if(fe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(ee,I,T);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+T)}function De(I,T){const ee=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){xe(ee,I,T);return}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+T)}function Ke(I,T){const ee=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){xe(ee,I,T);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+T)}function Re(I,T){const ee=i.get(I);if(I.version>0&&ee.__version!==I.version){we(ee,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+T)}const $e={[Pa]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[uc]:n.MIRRORED_REPEAT},bt={[Ut]:n.NEAREST,[jo]:n.NEAREST_MIPMAP_NEAREST,[fu]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Kp]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},qe={[Tg]:n.NEVER,[om]:n.ALWAYS,[Ag]:n.LESS,[am]:n.LEQUAL,[wg]:n.EQUAL,[rm]:n.GEQUAL,[Rg]:n.GREATER,[Cg]:n.NOTEQUAL};function lt(I,T){let ee=T.magFilter,fe=T.minFilter;if(T.type===Un&&T.format!==Yi&&T.format!==Oi&&e.has("OES_texture_float_linear")===!1&&((ee!==Ut||fe!==Ut&&fe!==jo)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=Ut,fe=fe!==Ut&&fe!==fn&&T.mipmaps.length>0?jo:Ut),n.texParameteri(I,n.TEXTURE_WRAP_S,$e[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,$e[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,$e[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,bt[ee]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,bt[fe]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,qe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ut||T.minFilter!==fu&&T.minFilter!==fs||T.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const he=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function pt(I,T){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P),C(T));const fe=T.source;let he=f.get(fe);he===void 0&&(he={},f.set(fe,he));const Te=J(T);if(Te!==I.__cacheKey){he[Te]===void 0&&(he[Te]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ee=!0),he[Te].usedTimes++;const Pe=he[I.__cacheKey];Pe!==void 0&&(he[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&V(T)),I.__cacheKey=Te,I.__webglTexture=he[Te].texture}return ee}function ae(I,T,ee){return Math.floor(Math.floor(I/ee)/T)}function be(I,T,ee,fe){const Te=I.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,ee,fe,T.data);else{Te.sort((He,H)=>He.start-H.start);let Pe=0;for(let He=1;He<Te.length;He++){const H=Te[Pe],re=Te[He],ge=H.start+H.count,Me=ae(re.start,T.width,4),Le=ae(H.start,T.width,4);re.start<=ge+1&&Me===Le&&ae(re.start+re.count-1,T.width,4)===Me?H.count=Math.max(H.count,re.start+re.count-H.start):(++Pe,Te[Pe]=re)}Te.length=Pe+1;const le=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let He=0,H=Te.length;He<H;He++){const re=Te[He],ge=Math.floor(re.start/4),Me=Math.ceil(re.count/4),Le=ge%T.width,Oe=Math.floor(ge/T.width),je=Me,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,Le,Oe,je,me,ee,fe,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function xe(I,T,ee){let fe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=n.TEXTURE_3D);const he=pt(I,T),Te=T.source;t.bindTexture(fe,I.__webglTexture,n.TEXTURE0+ee);const Pe=i.get(Te);if(Te.version!==Pe.__version||he===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const me=Tt.getPrimaries(Tt.workingColorSpace),dt=T.colorSpace===rs?null:Tt.getPrimaries(T.colorSpace),Xe=T.colorSpace===rs||me===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ue=v(T.image,!1,s.maxTextureSize);ue=nt(T,ue);const Ae=a.convert(T.format,T.colorSpace),He=a.convert(T.type);let H=E(T.internalFormat,Ae,He,T.normalized,T.colorSpace,T.isVideoTexture);lt(fe,T);let re;const ge=T.mipmaps,Me=T.isVideoTexture!==!0,Le=Pe.__version===void 0||he===!0,Oe=Te.dataReady,je=b(T,ue);if(T.isDepthTexture)H=_(T.format===Oi,T.type),Le&&(Me?t.texStorage2D(n.TEXTURE_2D,1,H,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,H,ue.width,ue.height,0,Ae,He,null));else if(T.isDataTexture)if(ge.length>0){Me&&Le&&t.texStorage2D(n.TEXTURE_2D,je,H,ge[0].width,ge[0].height);for(let me=0,dt=ge.length;me<dt;me++)re=ge[me],Me?Oe&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,re.width,re.height,Ae,He,re.data):t.texImage2D(n.TEXTURE_2D,me,H,re.width,re.height,0,Ae,He,re.data);T.generateMipmaps=!1}else Me?(Le&&t.texStorage2D(n.TEXTURE_2D,je,H,ue.width,ue.height),Oe&&be(T,ue,Ae,He)):t.texImage2D(n.TEXTURE_2D,0,H,ue.width,ue.height,0,Ae,He,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,H,ge[0].width,ge[0].height,ue.depth);for(let me=0,dt=ge.length;me<dt;me++)if(re=ge[me],T.format!==Zn)if(Ae!==null)if(Me){if(Oe)if(T.layerUpdates.size>0){const Xe=ff(re.width,re.height,T.format,T.type);for(const Ne of T.layerUpdates){const mt=re.data.subarray(Ne*Xe/re.data.BYTES_PER_ELEMENT,(Ne+1)*Xe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Ne,re.width,re.height,1,Ae,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,re.width,re.height,ue.depth,Ae,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,H,re.width,re.height,ue.depth,0,re.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,re.width,re.height,ue.depth,Ae,He,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,H,re.width,re.height,ue.depth,0,Ae,He,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&Le&&t.texStorage2D(n.TEXTURE_2D,je,H,ge[0].width,ge[0].height);for(let me=0,dt=ge.length;me<dt;me++)re=ge[me],T.format!==Zn?Ae!==null?Me?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,re.width,re.height,Ae,re.data):t.compressedTexImage2D(n.TEXTURE_2D,me,H,re.width,re.height,0,re.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Oe&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,re.width,re.height,Ae,He,re.data):t.texImage2D(n.TEXTURE_2D,me,H,re.width,re.height,0,Ae,He,re.data)}else if(T.isDataArrayTexture)if(Me){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,H,ue.width,ue.height,ue.depth),Oe)if(T.layerUpdates.size>0){const me=ff(ue.width,ue.height,T.format,T.type);for(const dt of T.layerUpdates){const Xe=ue.data.subarray(dt*me/ue.data.BYTES_PER_ELEMENT,(dt+1)*me/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,ue.width,ue.height,1,Ae,He,Xe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ae,He,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,H,ue.width,ue.height,ue.depth,0,Ae,He,ue.data);else if(T.isData3DTexture)Me?(Le&&t.texStorage3D(n.TEXTURE_3D,je,H,ue.width,ue.height,ue.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ae,He,ue.data)):t.texImage3D(n.TEXTURE_3D,0,H,ue.width,ue.height,ue.depth,0,Ae,He,ue.data);else if(T.isFramebufferTexture){if(Le)if(Me)t.texStorage2D(n.TEXTURE_2D,je,H,ue.width,ue.height);else{let me=ue.width,dt=ue.height;for(let Xe=0;Xe<je;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,H,me,dt,0,Ae,He,null),me>>=1,dt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const me=n.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==me){me.appendChild(ue),h.add(T),me.onpaint=mt=>{const kt=mt.changedElements;for(const ln of h)kt.includes(ln.image)&&(ln.needsUpdate=!0)},me.requestPaint();return}let dt;try{dt=me.getElementImageDefaultSize(ue)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;me.requestPaint();return}const Xe=Math.ceil(dt.width),Ne=Math.ceil(dt.height);if(Xe===0||Ne===0)return;(Le||I.__width!==Xe||I.__height!==Ne)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xe,Ne,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Xe,I.__height=Ne),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ue,{width:Xe,height:Ne}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Me&&Le){const me=rt(ge[0]);t.texStorage2D(n.TEXTURE_2D,je,H,me.width,me.height)}for(let me=0,dt=ge.length;me<dt;me++)re=ge[me],Me?Oe&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ae,He,re):t.texImage2D(n.TEXTURE_2D,me,H,Ae,He,re);T.generateMipmaps=!1}else if(Me){if(Le){const me=rt(ue);t.texStorage2D(n.TEXTURE_2D,je,H,me.width,me.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,He,ue)}else t.texImage2D(n.TEXTURE_2D,0,H,Ae,He,ue);y(T)&&T.mipmapsAutoUpdate===!0&&M(fe),Pe.__version=Te.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function we(I,T,ee){if(T.image.length!==6)return;const fe=pt(I,T),he=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+ee);const Te=i.get(he);if(he.version!==Te.__version||fe===!0){t.activeTexture(n.TEXTURE0+ee);const Pe=Tt.getPrimaries(Tt.workingColorSpace),le=T.colorSpace===rs?null:Tt.getPrimaries(T.colorSpace),ue=T.colorSpace===rs||Pe===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,He=T.image[0]&&T.image[0].isDataTexture,H=[];for(let Ne=0;Ne<6;Ne++)!Ae&&!He?H[Ne]=v(T.image[Ne],!0,s.maxCubemapSize):H[Ne]=He?T.image[Ne].image:T.image[Ne],H[Ne]=nt(T,H[Ne]);const re=H[0],ge=a.convert(T.format,T.colorSpace),Me=a.convert(T.type);let Le=E(T.internalFormat,ge,Me,T.normalized,T.colorSpace);const Oe=T.isVideoTexture!==!0,je=Te.__version===void 0||fe===!0,me=he.dataReady;let dt=b(T,re);lt(n.TEXTURE_CUBE_MAP,T);let Xe;if(T.isDepthTexture){if(Le=_(T.format===Oi,T.type),je)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Le,re.width,re.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Le,re.width,re.height,0,ge,Me,null)}else if(Ae){Oe&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Le,re.width,re.height);for(let Ne=0;Ne<6;Ne++){Xe=H[Ne].mipmaps;for(let mt=0;mt<Xe.length;mt++){const kt=Xe[mt];T.format!==Zn?ge!==null?Oe?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt,0,0,kt.width,kt.height,ge,kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt,Le,kt.width,kt.height,0,kt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt,0,0,kt.width,kt.height,ge,Me,kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt,Le,kt.width,kt.height,0,ge,Me,kt.data)}}}else{if(Xe=T.mipmaps,Oe&&je){Xe.length>0&&dt++;const Ne=rt(H[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Le,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(He){Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,H[Ne].width,H[Ne].height,ge,Me,H[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Le,H[Ne].width,H[Ne].height,0,ge,Me,H[Ne].data);for(let mt=0;mt<Xe.length;mt++){const ln=Xe[mt].image[Ne].image;Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt+1,0,0,ln.width,ln.height,ge,Me,ln.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt+1,Le,ln.width,ln.height,0,ge,Me,ln.data)}}else{Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ge,Me,H[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Le,ge,Me,H[Ne]);for(let mt=0;mt<Xe.length;mt++){const kt=Xe[mt];Oe?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt+1,0,0,ge,Me,kt.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,mt+1,Le,ge,Me,kt.image[Ne])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Te.__version=he.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function L(I,T,ee,fe,he,Te){const Pe=a.convert(ee.format,ee.colorSpace),le=a.convert(ee.type),ue=E(ee.internalFormat,Pe,le,ee.normalized,ee.colorSpace),Ae=i.get(T),He=i.get(ee);if(He.__renderTarget=T,!Ae.__hasExternalTextures){const H=Math.max(1,T.width>>Te),re=Math.max(1,T.height>>Te);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Te,ue,H,re,T.depth,0,Pe,le,null):t.texImage2D(he,Te,ue,H,re,0,Pe,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ee(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,he,He.__webglTexture,0,ht(T)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,he,He.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function G(I,T,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){const fe=T.depthTexture,he=fe&&fe.isDepthTexture?fe.type:null,Te=_(T.stencilBuffer,he),Pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(T),Te,T.width,T.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(T),Te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,I)}else{const fe=T.textures;for(let he=0;he<fe.length;he++){const Te=fe[he],Pe=a.convert(Te.format,Te.colorSpace),le=a.convert(Te.type),ue=E(Te.internalFormat,Pe,le,Te.normalized,Te.colorSpace);Ee(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(T),ue,T.width,T.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(T),ue,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ue,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function k(I,T,ee){const fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(T.depthTexture);he.__renderTarget=T;const Te=fe?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),fe?Re(T.depthTexture,0):ve(T.depthTexture,0);const Pe=he.__webglTexture,le=ht(T),ue=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,Ae=T.depthTexture.format===Oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yi)Ee(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,ue,Pe,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,ue,Pe,0);else if(T.depthTexture.format===Oi)Ee(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,ue,Pe,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,ue,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(I){const T=i.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const fe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){const he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",he)};fe.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=fe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(ee)for(let fe=0;fe<6;fe++)k(T.__webglFramebuffer[fe],I,fe);else I.texture.mipmaps.length>0?k(T.__webglFramebuffer[0],I,0):k(T.__webglFramebuffer,I,0);else if(ee){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=n.createRenderbuffer(),G(T.__webglDepthbuffer[fe],I,!1);else{const he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Te)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),G(T.__webglDepthbuffer,I,!1);else{const he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(I,T,ee){const fe=i.get(I);T!==void 0&&L(fe.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&ne(I)}function ce(I){const T=I.texture,ee=i.get(I),fe=i.get(T);I.addEventListener("dispose",N),C(I);const he=I.textures,Te=I.isWebGLCubeRenderTarget===!0,Pe=he.length>1;if(Pe||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=T.version,r.memory.textures++),Te){ee.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps.length>0){ee.__webglFramebuffer[le]=[];for(let ue=0;ue<T.mipmaps.length;ue++)ee.__webglFramebuffer[le][ue]=n.createFramebuffer()}else ee.__webglFramebuffer[le]=n.createFramebuffer()}else{if(T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)ee.__webglFramebuffer[le]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let le=0,ue=he.length;le<ue;le++){const Ae=i.get(he[le]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&Ee(I)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let le=0;le<he.length;le++){const ue=he[le];ee.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[le]);const Ae=a.convert(ue.format,ue.colorSpace),He=a.convert(ue.type),H=E(ue.internalFormat,Ae,He,ue.normalized,ue.colorSpace,I.isXRRenderTarget===!0),re=ht(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,H,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ee.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),G(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),lt(n.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)L(ee.__webglFramebuffer[le][ue],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ue);else L(ee.__webglFramebuffer[le],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);y(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let le=0,ue=he.length;le<ue;le++){const Ae=he[le],He=i.get(Ae);let H=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(H=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,He.__webglTexture),lt(H,Ae),L(ee.__webglFramebuffer,I,Ae,n.COLOR_ATTACHMENT0+le,H,0),y(Ae)&&M(H)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,fe.__webglTexture),lt(le,T),T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)L(ee.__webglFramebuffer[ue],I,T,n.COLOR_ATTACHMENT0,le,ue);else L(ee.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,le,0);y(T)?M(le):T.mipmaps.length>0&&n.texParameteri(le,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ne(I)}function D(I){const T=I.textures;for(let ee=0,fe=T.length;ee<fe;ee++){const he=T[ee];if(y(he)&&he.mipmapsAutoUpdate===!0){const Te=w(I),Pe=i.get(he).__webglTexture;t.bindTexture(Te,Pe),M(Te),t.unbindTexture()}}}const We=[];function Ue(I){if(I.samples>0){if(Ee(I)===!1){const T=I.textures,ee=I.width,fe=I.height;let he=n.COLOR_BUFFER_BIT;const Te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(I),le=T.length>1;if(le)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const He=i.get(T[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,He,0)}n.blitFramebuffer(0,0,ee,fe,0,0,ee,fe,he,n.NEAREST),l===!0&&(We.length=0,We.push(n.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&We.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const He=i.get(T[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ht(I){return Math.min(s.maxSamples,I.samples)}function Ee(I){const T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Vt(I){const T=r.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function nt(I,T){const ee=I.colorSpace,fe=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==Bn&&ee!==rs&&(Tt.getTransfer(ee)===Nt?(fe!==Zn||he!==On)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",ee)),T}function rt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=K,this.getTextureUnits=te,this.setTextureUnits=oe,this.setTexture2D=ve,this.setTexture2DArray=De,this.setTexture3D=Ke,this.setTextureCube=Re,this.rebindTextures=ie,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=L,this.useMultisampledRTT=Ee,this.dispose=W}function Cb(n,e){function t(i,s=rs){let a;const r=Tt.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===_h)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jp)return n.BYTE;if(i===Zp)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===gh)return n.INT;if(i===xi)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===em)return n.ALPHA;if(i===tm)return n.RGB;if(i===Zn)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===Oi)return n.DEPTH_STENCIL;if(i===ks)return n.RED;if(i===vh)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===Mh)return n.RG_INTEGER;if(i===yh)return n.RGBA_INTEGER;if(i===Qo||i===ec||i===tc||i===nc)if(r===Nt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Qo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Qo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ec)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pu||i===mu||i===gu||i===_u)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===pu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_u)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xu||i===vu||i===Mu||i===yu||i===Su||i===hc||i===bu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===xu||i===vu)return r===Nt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Mu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===yu)return a.COMPRESSED_R11_EAC;if(i===Su)return a.COMPRESSED_SIGNED_R11_EAC;if(i===hc)return a.COMPRESSED_RG11_EAC;if(i===bu)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eu||i===Tu||i===Au||i===wu||i===Ru||i===Cu||i===Pu||i===Iu||i===Lu||i===Nu||i===Du||i===Ou||i===Uu||i===Fu)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Eu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Au)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ru)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Iu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Du)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ou)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fu)return r===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bu||i===zu||i===ku)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Bu)return r===Nt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ku)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hu||i===Vu||i===dc||i===Gu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Hu)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Vu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ia?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ib=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Lb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Sm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yi({vertexShader:Pb,fragmentShader:Ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nb extends ms{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Lb,p={},v=t.getContextAttributes();let y=null,M=null;const w=[],E=[],_=new pe;let b=null,C=null;const A=new Dn;A.viewport=new Ct;const P=new Dn;P.viewport=new Ct;const N=[A,P],R=new Cx;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ve=w[J];return ve===void 0&&(ve=new ll,w[J]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(J){let ve=w[J];return ve===void 0&&(ve=new ll,w[J]=ve),ve.getGripSpace()},this.getHand=function(J){let ve=w[J];return ve===void 0&&(ve=new ll,w[J]=ve),ve.getHandSpace()};function q(J){const ve=E.indexOf(J.inputSource);if(ve===-1)return;const De=w[ve];De!==void 0&&(De.update(J.inputSource,J.frame,c||r),De.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let J=0;J<w.length;J++){const ve=E[J];ve!==null&&(E[J]=null,w[J].disconnect(ve))}z=null,W=null,m.reset();for(const J in p)delete p[J];if(e.setRenderTarget(y),f=null,d=null,h=null,s=null,M=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ke=null,Re=null;v.depth&&(Re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=v.stencil?Oi:Yi,Ke=v.stencil?Ia:xi);const $e={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new pi(d.textureWidth,d.textureHeight,{format:Zn,type:On,depthTexture:new Na(d.textureWidth,d.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const De={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new pi(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(J){for(let ve=0;ve<J.removed.length;ve++){const De=J.removed[ve],Ke=E.indexOf(De);Ke>=0&&(E[Ke]=null,w[Ke].disconnect(De))}for(let ve=0;ve<J.added.length;ve++){const De=J.added[ve];let Ke=E.indexOf(De);if(Ke===-1){for(let $e=0;$e<w.length;$e++)if($e>=E.length){E.push(De),Ke=$e;break}else if(E[$e]===null){E[$e]=De,Ke=$e;break}if(Ke===-1)break}const Re=w[Ke];Re&&Re.connect(De)}}function B(J,ve){ve===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ve.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ve=J.near,De=J.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(De=m.depthFar)),R.near=P.near=A.near=ve,R.far=P.far=A.far=De,(z!==R.near||W!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,W=R.far),R.layers.mask=J.layers.mask|6,A.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;const Ke=J.parent,Re=R.cameras;B(R,Ke);for(let $e=0;$e<Re.length;$e++)B(Re[$e],Ke);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),K(J,R,Ke)};function K(J,ve,De){De===null?J.matrix.copy(ve.matrixWorld):(J.matrix.copy(De.matrixWorld),J.matrix.invert(),J.matrix.multiply(ve.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ve.projectionMatrix),J.projectionMatrixInverse.copy(ve.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=La*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(J){return p[J]};let te=null;function oe(J,ve){if(u=ve.getViewerPose(c||r),g=ve,u!==null){const De=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ke=!1;De.length!==R.cameras.length&&(R.cameras.length=0,Ke=!0);for(let qe=0;qe<De.length;qe++){const lt=De[qe];let pt=null;if(f!==null)pt=f.getViewport(lt);else{const be=h.getViewSubImage(d,lt);pt=be.viewport,qe===0&&(e.setRenderTargetTextures(M,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(M))}let ae=N[qe];ae===void 0&&(ae=new Dn,ae.layers.enable(qe),ae.viewport=new Ct,N[qe]=ae),ae.matrix.fromArray(lt.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(lt.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(pt.x,pt.y,pt.width,pt.height),qe===0&&(R.matrix.copy(ae.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ke===!0&&R.cameras.push(ae)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const qe=h.getDepthInformation(De[0]);qe&&qe.isValid&&qe.texture&&m.init(qe,s.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let qe=0;qe<De.length;qe++){const lt=De[qe].camera;if(lt){let pt=p[lt];pt||(pt=new Sm,p[lt]=pt);const ae=h.getCameraImage(lt);pt.sourceTexture=ae}}}}for(let De=0;De<w.length;De++){const Ke=E[De],Re=w[De];Ke!==null&&Re!==void 0&&Re.update(Ke,ve,c||r)}te&&te(J,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),g=null}const _e=new Hm;_e.setAnimationLoop(oe),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}}const Db=new ft,jm=new ut;jm.set(-1,0,0,0,1,0,0,0,1);function Ob(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Lm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),x(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ub(n,e,t,i){let s={},a={};function r(v,y){const M=y.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const w=y.program;i.updateUBOMapping(v,w);const E=e.render.frame;a[v.id]!==E&&(c(v),a[v.id]=E)}function l(v){const y=n.createBuffer(),M=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,_=M.length;E<_;E++){const b=M[E];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)u(b[C],E,C,w);else u(b,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,M,w){if(d(v,y,M,w)===!0){const E=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){const A=_[C],P=x(A,!0);h(A,v.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function h(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function d(v,y,M,w){const E=v.value,_=y+"_"+M;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const b=w[_];let C=!1;for(let A=0;A<E.length;A++)f(E[A],b,A)===!0&&(C=!0);return C}return f(E,w,_)}function f(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const w=y[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){const y=v.uniforms;let M=0;const w=16;for(let _=0,b=y.length;_<b;_++){const C=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,P=C.length;A<P;A++){const N=C[A],R=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(y[_])||Array.isArray(N.value);let W=M;for(let V=0,X=R.length;V<X;V++){const B=R[V],K=x(B,z),te=M%w,oe=te%K.boundary,_e=te+oe;M+=oe,_e!==0&&w-_e<K.storage&&(M+=w-_e),V===0&&(W=M),M+=K.storage}const q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((M-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}const E=M%w;return E>0&&(M+=w-E),v.__size=M,v.__cache={},this}function x(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const y=v.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:p}}const Fb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ci=null;function Bb(){return ci===null&&(ci=new Hs(Fb,16,16,Us,vi),ci.name="DFG_LUT",ci.minFilter=fn,ci.magFilter=fn,ci.wrapS=fi,ci.wrapT=fi,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}class zb{constructor(e={}){const{canvas:t=Ig(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const x=f,m=new Set([yh,Mh,vh]),p=new Set([On,xi,Or,Ia,_h,xh]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,E=null;const _=[],b=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1,N=null,R=null,z=null,W=null;this._outputColorSpace=Bt;let q=0,V=0,X=null,B=-1,K=null;const te=new Ct,oe=new Ct;let _e=null;const J=new ke(0);let ve=0,De=t.width,Ke=t.height,Re=1,$e=null,bt=null;const qe=new Ct(0,0,De,Ke),lt=new Ct(0,0,De,Ke);let pt=!1;const ae=new Vr,be=new Rh;let xe=!1,we=!1;const L=new ft,G=new O,k=new Ct,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function ce(){return X===null?Re:1}let D=i;function We(S,U){return t.getContext(S,U)}let Ue,ht,Ee,Vt,nt,rt,I,T,ee,fe,he,Te,Pe,le,ue,Ae,He,H,re,ge,Me,Le,Oe;try{const S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ph}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),D===null){const U="webgl2";if(D=We(U,S),D===null)throw We(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(S){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),at("WebGLRenderer: "+S.message),S}function je(){Ue=new Vy(D),Ue.init(),Me=new Cb(D,Ue),ht=new Iy(D,Ue,e,Me),Ee=new wb(D,Ue),ht.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),R=D.createFramebuffer(),z=D.createFramebuffer(),W=D.createFramebuffer(),Vt=new Xy(D),nt=new fb,rt=new Rb(D,Ue,Ee,nt,ht,Me,Vt),I=new Hy(A),T=new Gx(D),Le=new Cy(D,T),ee=new Gy(D,T,Vt,Le),fe=new qy(D,ee,T,Le,Vt),H=new $y(D,ht,rt),ue=new Ly(nt),he=new db(A,I,Ue,ht,Le,ue),Te=new Ob(A,nt),Pe=new mb,le=new yb(Ue),He=new Ry(A,I,Ee,fe,g,l),Ae=new Ab(A,fe,ht),Oe=new Ub(D,Vt,ht,Ee),re=new Py(D,Ue,Vt),ge=new Wy(D,Ue,Vt),Vt.programs=he.programs,A.capabilities=ht,A.extensions=Ue,A.properties=nt,A.renderLists=Pe,A.shadowMap=Ae,A.state=Ee,A.info=Vt}x!==On&&(C=new Ky(x,t.width,t.height,o,s,a));const me=new Nb(A,D);this.xr=me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=Ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(S){S===void 0||S===Re||(Re=S,this.setSize(De,Ke,!1))},this.getSize=function(S){return S.set(De,Ke)},this.setSize=function(S,U,$=!0){if(me.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}De=S,Ke=U,t.width=Math.floor(S*Re),t.height=Math.floor(U*Re),$===!0&&(t.style.width=S+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(De*Re,Ke*Re).floor()},this.setDrawingBufferSize=function(S,U,$){De=S,Ke=U,Re=$,t.width=Math.floor(S*$),t.height=Math.floor(U*$),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===On){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(te)},this.getViewport=function(S){return S.copy(qe)},this.setViewport=function(S,U,$,Y){S.isVector4?qe.set(S.x,S.y,S.z,S.w):qe.set(S,U,$,Y),Ee.viewport(te.copy(qe).multiplyScalar(ce()).round())},this.getScissor=function(S){return S.copy(lt)},this.setScissor=function(S,U,$,Y){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,U,$,Y),Ee.scissor(oe.copy(lt).multiplyScalar(ce()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){Ee.setScissorTest(pt=S)},this.setOpaqueSort=function(S){$e=S},this.setTransparentSort=function(S){bt=S},this.getClearColor=function(S){return S.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,$=!0){let Y=0;if(S){let j=!1;if(X!==null){const Se=X.texture.format;j=m.has(Se)}if(j){const Se=X.texture.type,Be=p.has(Se),de=He.getClearColor(),Ie=He.getClearAlpha(),Ye=de.r,Qe=de.g,_t=de.b;Be?(v[0]=Ye,v[1]=Qe,v[2]=_t,v[3]=Ie,D.clearBufferuiv(D.COLOR,0,v)):(y[0]=Ye,y[1]=Qe,y[2]=_t,y[3]=Ie,D.clearBufferiv(D.COLOR,0,y))}else Y|=D.COLOR_BUFFER_BIT}U&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),C!==null&&C.dispose(),He.dispose(),Pe.dispose(),le.dispose(),rt.dispose(),nt.dispose(),I.dispose(),fe.dispose(),ee.dispose(),Le.dispose(),Oe.dispose(),he.dispose(),me.dispose(),me.removeEventListener("sessionstart",Gs),me.removeEventListener("sessionend",Ws),Pt.stop()};function dt(S){S.preventDefault(),gc("WebGLRenderer: Context Lost."),P=!0}function Xe(){gc("WebGLRenderer: Context Restored."),P=!1;const S=Vt.autoReset,U=Ae.enabled,$=Ae.autoUpdate,Y=Ae.needsUpdate,j=Ae.type;je(),Vt.autoReset=S,Ae.enabled=U,Ae.autoUpdate=$,Ae.needsUpdate=Y,Ae.type=j}function Ne(S){at("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function mt(S){const U=S.target;U.removeEventListener("dispose",mt),kt(U)}function kt(S){ln(S),nt.remove(S)}function ln(S){const U=nt.get(S).programs;U!==void 0&&(U.forEach(function($){he.releaseProgram($)}),(S.isShaderMaterial||S.isNodeMaterial)&&he.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,$,Y,j,Se){U===null&&(U=ne);const Be=j.isMesh&&j.matrixWorld.determinantAffine()<0,de=Kc(S,U,$,Y,j);Ee.setMaterial(Y,Be);let Ie=$.index,Ye=1;if(Y.wireframe===!0){if(Ie=ee.getWireframeAttribute($),Ie===void 0)return;Ye=2}const Qe=$.drawRange,_t=$.attributes.position;let Ve=Qe.start*Ye,ot=(Qe.start+Qe.count)*Ye;Se!==null&&(Ve=Math.max(Ve,Se.start*Ye),ot=Math.min(ot,(Se.start+Se.count)*Ye)),Ie!==null?(Ve=Math.max(Ve,0),ot=Math.min(ot,Ie.count)):_t!=null&&(Ve=Math.max(Ve,0),ot=Math.min(ot,_t.count));const Ft=ot-Ve;if(Ft<0||Ft===1/0)return;Le.setup(j,Y,de,$,Ie);let Rt,et=re;if(Ie!==null&&(Rt=T.get(Ie),et=ge,et.setIndex(Rt)),j.isMesh)Y.wireframe===!0?(Ee.setLineWidth(Y.wireframeLinewidth*ce()),et.setMode(D.LINES)):et.setMode(D.TRIANGLES);else if(j.isLine){let xt=Y.linewidth;xt===void 0&&(xt=1),Ee.setLineWidth(xt*ce()),j.isLineSegments?et.setMode(D.LINES):j.isLineLoop?et.setMode(D.LINE_LOOP):et.setMode(D.LINE_STRIP)}else j.isPoints?et.setMode(D.POINTS):j.isSprite&&et.setMode(D.TRIANGLES);if(j.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))et.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const xt=j._multiDrawStarts,ze=j._multiDrawCounts,Kt=j._multiDrawCount,st=Ie?T.get(Ie).bytesPerElement:1,tn=nt.get(Y).currentProgram.getUniforms();for(let ct=0;ct<Kt;ct++)tn.setValue(D,"_gl_DrawID",ct),et.render(xt[ct]/st,ze[ct])}else if(j.isInstancedMesh)et.renderInstances(Ve,Ft,j.count);else if($.isInstancedBufferGeometry){const xt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ze=Math.min($.instanceCount,xt);et.renderInstances(Ve,Ft,ze)}else et.render(Ve,Ft)};function $a(S,U,$,Y){N!==null&&S.isNodeMaterial&&N.setObject(Y,S),xe===!0&&ue.setState(S,$,!1),S.transparent===!0&&S.side===$t&&S.forceSinglePass===!1?(S.side=yn,S.needsUpdate=!0,Ei(S,U,Y),S.side=hs,S.needsUpdate=!0,Ei(S,U,Y),S.side=$t):Ei(S,U,Y)}this.compile=function(S,U,$=null){$===null&&($=S),N!==null&&N.renderStart(S,U,$),E=le.get($),E.init(U),b.push(E),$.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),S!==$&&S.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),we=this.localClippingEnabled,xe=ue.init(this.clippingPlanes,we),xe===!0&&ue.setGlobalState(this.clippingPlanes,U),N!==null&&Ae.render(E.state.shadowsArray,$,U);const Y=new Set;return S.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Se=j.material;if(Se)if(Array.isArray(Se))for(let Be=0;Be<Se.length;Be++){const de=Se[Be];$a(de,$,U,j),Y.add(de)}else $a(Se,$,U,j),Y.add(Se)}),E=b.pop(),N!==null&&N.renderEnd(),Y},this.compileAsync=function(S,U,$=null){const Y=this.compile(S,U,$);return new Promise(j=>{function Se(){if(Y.forEach(function(Be){const Ie=nt.get(Be).currentProgram;(Ie===void 0||Ie.isReady())&&Y.delete(Be)}),Y.size===0){j(S);return}setTimeout(Se,10)}Ue.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Vs=null;function qa(S){Vs&&Vs(S)}function Gs(){Pt.stop()}function Ws(){Pt.start()}const Pt=new Hm;Pt.setAnimationLoop(qa),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(S){Vs=S,me.setAnimationLoop(S),S===null?Pt.stop():Pt.start()},me.addEventListener("sessionstart",Gs),me.addEventListener("sessionend",Ws),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(S,U);const $=me.enabled===!0&&me.isPresenting===!0,Y=C!==null&&(X===null||$)&&C.begin(A,X);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(U),U=me.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,U,X),E=le.get(S,b.length),E.init(U),E.state.textureUnits=rt.getTextureUnits(),b.push(E),L.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?be.setFromArrayCamera(U):ae.setFromProjectionMatrix(L,jn,U.reversedDepth),we=this.localClippingEnabled,xe=ue.init(this.clippingPlanes,we),w=Pe.get(S,_.length),w.init(),_.push(w),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){const Be=A.xr.getDepthSensingMesh();Be!==null&&Ya(Be,U,-1/0,A.sortObjects)}Ya(S,U,0,A.sortObjects),w.finish(),N!==null&&N.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort($e,bt),ie=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ie&&He.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),xe===!0&&ue.beginShadows();const j=E.state.shadowsArray;if(Ae.render(j,S,U),xe===!0&&ue.endShadows(),(Y&&C.hasRenderPass())===!1){const Be=w.opaque,de=w.transmissive;if(E.setupLights(),U.isArrayCamera){const Ie=U.cameras;if(de.length>0)for(let Ye=0,Qe=Ie.length;Ye<Qe;Ye++){const _t=Ie[Ye];un(Be,de,S,_t)}ie&&He.render(S);for(let Ye=0,Qe=Ie.length;Ye<Qe;Ye++){const _t=Ie[Ye];_s(w,S,_t,_t.viewport)}}else de.length>0&&un(Be,de,S,U),ie&&He.render(S),_s(w,S,U)}X!==null&&V===0&&(rt.updateMultisampleRenderTarget(X),rt.updateRenderTargetMipmap(X)),Y&&C.end(A),S.isScene===!0&&S.onAfterRender(A,S,U),Le.resetDefaultState(),B=-1,K=null,b.pop(),b.length>0?(E=b[b.length-1],rt.setTextureUnits(E.state.textureUnits),xe===!0&&ue.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,N!==null&&N.renderEnd()};function Ya(S,U,$,Y){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){const Be=U.isArrayCamera?be:ae;if(!S.frustumCulled||S.intersectsFrustum(Be)){Y&&k.setFromMatrixPosition(S.matrixWorld).applyMatrix4(L);const de=fe.update(S),Ie=S.material;Ie.visible&&w.push(S,de,Ie,$,k.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){const Be=U.isArrayCamera?be:ae;if(!S.frustumCulled||S.intersectsFrustum(Be)){const de=fe.update(S),Ie=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),k.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),k.copy(de.boundingSphere.center)),k.applyMatrix4(S.matrixWorld).applyMatrix4(L)),Array.isArray(Ie)){const Ye=de.groups;for(let Qe=0,_t=Ye.length;Qe<_t;Qe++){const Ve=Ye[Qe],ot=Ie[Ve.materialIndex];ot&&ot.visible&&w.push(S,de,ot,$,k.z,Ve,U)}}else Ie.visible&&w.push(S,de,Ie,$,k.z,null,U)}}}const Se=S.children;for(let Be=0,de=Se.length;Be<de;Be++)Ya(Se[Be],U,$,Y)}function _s(S,U,$,Y){const{opaque:j,transmissive:Se,transparent:Be}=S;E.setupLightsView($),xe===!0&&ue.setGlobalState(A.clippingPlanes,$),Y&&Ee.viewport(te.copy(Y)),j.length>0&&ai(j,U,$),Se.length>0&&ai(Se,U,$),Be.length>0&&ai(Be,U,$),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function un(S,U,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){const Ve=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new pi(1,1,{generateMipmaps:!0,type:Ve?vi:On,minFilter:fs,samples:Math.max(4,ht.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}const Se=E.state.transmissionRenderTarget[Y.id],Be=Y.viewport||te;Se.setSize(Be.z*A.transmissionResolutionScale,Be.w*A.transmissionResolutionScale);const de=A.getRenderTarget(),Ie=A.getActiveCubeFace(),Ye=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor(J),ve=A.getClearAlpha(),ve<1&&A.setClearColor(16777215,.5),A.clear(),ie&&He.render($);const Qe=A.toneMapping;A.toneMapping=Gi;const _t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),xe===!0&&ue.setGlobalState(A.clippingPlanes,Y),ai(S,$,Y),rt.updateMultisampleRenderTarget(Se),rt.updateRenderTargetMipmap(Se),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ot=0,Ft=U.length;ot<Ft;ot++){const Rt=U[ot],{object:et,geometry:xt,material:ze,group:Kt}=Rt;if(ze.side===$t&&et.layers.test(Y.layers)){const st=ze.side;ze.side=yn,ze.needsUpdate=!0,Ka(et,$,Y,xt,ze,Kt),ze.side=st,ze.needsUpdate=!0,Ve=!0}}Ve===!0&&(rt.updateMultisampleRenderTarget(Se),rt.updateRenderTargetMipmap(Se))}A.setRenderTarget(de,Ie,Ye),A.setClearColor(J,ve),_t!==void 0&&(Y.viewport=_t),A.toneMapping=Qe}function ai(S,U,$){const Y=U.isScene===!0?U.overrideMaterial:null;for(let j=0,Se=S.length;j<Se;j++){const Be=S[j],{object:de,geometry:Ie,group:Ye}=Be;let Qe=Be.material;Qe.allowOverride===!0&&Y!==null&&(Qe=Y),de.layers.test($.layers)&&Ka(de,U,$,Ie,Qe,Ye)}}function Ka(S,U,$,Y,j,Se){N!==null&&j.isNodeMaterial&&N.setObject(S,j),S.onBeforeRender(A,U,$,Y,j,Se),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),j.onBeforeRender(A,U,$,Y,S,Se),j.transparent===!0&&j.side===$t&&j.forceSinglePass===!1?(j.side=yn,j.needsUpdate=!0,A.renderBufferDirect($,U,Y,j,S,Se),j.side=hs,j.needsUpdate=!0,A.renderBufferDirect($,U,Y,j,S,Se),j.side=$t):A.renderBufferDirect($,U,Y,j,S,Se),S.onAfterRender(A,U,$,Y,j,Se)}function Xs(S){let U=0;for(const $ of S)$.texture!==null&&U++;return U}function Ei(S,U,$){U.isScene!==!0&&(U=ne);const Y=nt.get(S),j=E.state.lights,Se=E.state.shadowsArray,Be=j.state.version,de=he.getParameters(S,j.state,Se,U,$,E.state.lightProbeGridArray),Ie=he.getProgramCacheKey(de);let Ye=Y.programs;Y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,Y.fog=U.fog;const Qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Y.envMap=I.get(S.envMap||Y.environment,Qe),Y.envMapRotation=Y.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ye===void 0&&(S.addEventListener("dispose",mt),Ye=new Map,Y.programs=Ye,Y.programVariants=new Map);let _t=Ye.get(Ie);if(_t!==void 0){if(Y.currentProgram===_t&&Y.lightsStateVersion===Be)return $s(S,de),_t}else de.uniforms=he.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,$,de),S.onBeforeCompile(de,A),_t=he.acquireProgram(de,Ie),Ye.set(Ie,_t),Y.uniforms=de.uniforms;const Ve=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ve.clippingPlanes=ue.uniform),$s(S,de),Y.needsLights=ye(S),Y.lightsStateVersion=Be,Y.needsLights&&(Ve.ambientLightColor.value=j.state.ambient,Ve.sunLights.value=j.state.sun,Ve.sunLightShadows.value=j.state.sunShadow,Ve.directionalLights.value=j.state.directional,Ve.directionalLightShadows.value=j.state.directionalShadow,Ve.spotLights.value=j.state.spot,Ve.spotLightShadows.value=j.state.spotShadow,Ve.rectAreaLights.value=j.state.rectArea,Ve.ltc_1.value=j.state.rectAreaLTC1,Ve.ltc_2.value=j.state.rectAreaLTC2,Ve.pointLights.value=j.state.point,Ve.pointLightShadows.value=j.state.pointShadow,Ve.hemisphereLights.value=j.state.hemi,Ve.sunShadowMatrix.value=j.state.sunShadowMatrix,Ve.sunShadowCascade.value=j.state.sunShadowCascade,Ve.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ve.spotLightMatrix.value=j.state.spotLightMatrix,Ve.spotLightMap.value=j.state.spotLightMap,Ve.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=Xs(E.state.lightProbeGridArray),Y.currentProgram=_t,Y.uniformsList=null,_t}function Yc(S,U,$,Y,j){const Se=nt.get(S),Be=Se.currentProgram.id+","+Y+","+j;let de=Se.programVariants.get(Be);return de===void 0?(de=Ei(S,U,$),Se.programVariants.set(Be,de)):(Se.currentProgram=de,Se.uniformsList=null,Se.outputColorSpace=Y,Se.toneMapping=j),de}function Ja(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=ic.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function $s(S,U){const $=nt.get(S);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function Kc(S,U,$,Y,j){U.isScene!==!0&&(U=ne),rt.resetTextureUnits();const Se=U.fog,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?U.environment:null,de=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Tt.workingColorSpace,Ie=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ye=I.get(Y.envMap||Be,Ie),Qe=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,_t=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ve=!!$.morphAttributes.position,ot=!!$.morphAttributes.normal,Ft=!!$.morphAttributes.color;let Rt=Gi;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Rt=A.toneMapping);const et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xt=et!==void 0?et.length:0,ze=nt.get(Y),Kt=E.state.lights;if(xe===!0&&(we===!0||S!==K)){const Dt=S===K&&Y.id===B;ue.setState(Y,S,Dt)}let st=!1,tn=!1;Y.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Kt.state.version||j.isBatchedMesh&&ze.batching===!1||!j.isBatchedMesh&&ze.batching===!0||j.isBatchedMesh&&ze.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ze.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||j.isInstancedMesh&&ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ze.instancingMorph===!1&&j.morphTexture!==null||ze.envMap!==Ye||Y.fog===!0&&ze.fog!==Se||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ue.numPlanes||ze.numIntersection!==ue.numIntersection)||ze.vertexAlphas!==Qe||ze.vertexTangents!==_t||ze.morphTargets!==Ve||ze.morphNormals!==ot||ze.morphColors!==Ft||ze.morphTargetsCount!==xt||ze.numLightProbeGrids!==Xs(E.state.lightProbeGridArray)?st=!0:(ze.outputColorSpace!==de||ze.toneMapping!==Rt)&&(tn=!0):(st=!0,ze.__version=Y.version);let ct=ze.currentProgram;(st===!0||tn===!0)&&(ct=tn===!0?Yc(Y,U,j,de,Rt):Ei(Y,U,j),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,ct,ze));let Ti=!1,xn=!1,Rn=!1;const vt=ct.getUniforms(),Ht=ze.uniforms;if(Ee.useProgram(ct.program)&&(Ti=!0,xn=!0,Rn=!0),Y.id!==B&&(B=Y.id,xn=!0),Ti||K!==S){Ee.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),vt.setValue(D,"projectionMatrix",S.projectionMatrix),vt.setValue(D,"viewMatrix",S.matrixWorldInverse);const F=vt.map.cameraPosition;F!==void 0&&F.setValue(D,G.setFromMatrixPosition(S.matrixWorld)),ht.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&vt.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,xn=!0,Rn=!0)}if(ze.needsLights&&(Kt.state.sunShadowMap.length>0&&vt.setValue(D,"sunShadowMap",Kt.state.sunShadowMap,rt),Kt.state.directionalShadowMap.length>0&&vt.setValue(D,"directionalShadowMap",Kt.state.directionalShadowMap,rt),Kt.state.spotShadowMap.length>0&&vt.setValue(D,"spotShadowMap",Kt.state.spotShadowMap,rt),Kt.state.pointShadowMap.length>0&&vt.setValue(D,"pointShadowMap",Kt.state.pointShadowMap,rt)),j.isSkinnedMesh){vt.setOptional(D,j,"bindMatrix"),vt.setOptional(D,j,"bindMatrixInverse");const Dt=j.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),vt.setValue(D,"boneTexture",Dt.boneTexture,rt))}j.isBatchedMesh&&(vt.setOptional(D,j,"batchingTexture"),vt.setValue(D,"batchingTexture",j._matricesTexture,rt),vt.setOptional(D,j,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",j._indirectTexture,rt),vt.setOptional(D,j,"batchingColorTexture"),j._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",j._colorsTexture,rt));const bn=$.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&H.update(j,$,ct),(xn||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,vt.setValue(D,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&U.environment!==null&&(Ht.envMapIntensity.value=U.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=Bb()),xn){if(vt.setValue(D,"toneMappingExposure",A.toneMappingExposure),ze.needsLights&&Q(Ht,Rn),Se&&Y.fog===!0&&Te.refreshFogUniforms(Ht,Se),Te.refreshMaterialUniforms(Ht,Y,Re,Ke,E.state.transmissionRenderTarget[S.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Dt=M;let F=0;for(const Z of E.state.lightProbeGridArray)Z.texture!==null&&(Dt.textures[F]=Z.texture,Dt.min[F]=Z.boundingBox.min,Dt.max[F]=Z.boundingBox.max,Dt.resolution[F]=Z.resolution,Dt.intensity[F]=Z.intensity,F++);for(const Z in Dt)Dt[Z].length=F;Ht.probesSH.value=Dt.textures,Ht.probesMin.value=Dt.min,Ht.probesMax.value=Dt.max,Ht.probesResolution.value=Dt.resolution,Ht.probesIntensity.value=Dt.intensity}ic.upload(D,Ja(ze),Ht,rt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ic.upload(D,Ja(ze),Ht,rt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&vt.setValue(D,"center",j.center),vt.setValue(D,"modelViewMatrix",j.modelViewMatrix),vt.setValue(D,"normalMatrix",j.normalMatrix),vt.setValue(D,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){const Dt=Y.uniformsGroups;for(let F=0,Z=Dt.length;F<Z;F++){const gt=Dt[F];Oe.update(gt,ct),Oe.bind(gt,ct)}}return ct}function Q(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function ye(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(S,U,$){const Y=nt.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),nt.get(S.texture).__webglTexture=U,nt.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){const $=nt.get(S);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,$=0){X=S,q=U,V=$;let Y=null,j=!1,Se=!1;if(S){const de=nt.get(S);if(de.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),te.copy(S.viewport),oe.copy(S.scissor),_e=S.scissorTest,Ee.viewport(te),Ee.scissor(oe),Ee.setScissorTest(_e),B=-1;return}else if(de.__webglFramebuffer===void 0)rt.setupRenderTarget(S);else if(de.__hasExternalTextures)rt.rebindTextures(S,nt.get(S.texture).__webglTexture,nt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Qe=S.depthTexture;if(de.__boundDepthTexture!==Qe){if(Qe!==null&&nt.has(Qe)&&(S.width!==Qe.image.width||S.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(S)}}const Ie=S.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Se=!0);const Ye=nt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ye[U])?Y=Ye[U][$]:Y=Ye[U],j=!0):S.samples>0&&rt.useMultisampledRTT(S)===!1?Y=nt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ye)?Y=Ye[$]:Y=Ye,te.copy(S.viewport),oe.copy(S.scissor),_e=S.scissorTest}else te.copy(qe).multiplyScalar(Re).round(),oe.copy(lt).multiplyScalar(Re).round(),_e=pt;if($!==0&&(Y=R),Ee.bindFramebuffer(D.FRAMEBUFFER,Y)&&Ee.drawBuffers(S,Y),Ee.viewport(te),Ee.scissor(oe),Ee.setScissorTest(_e),j){const de=nt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,$)}else if(Se){const de=U;for(let Ie=0;Ie<S.textures.length;Ie++){const Ye=nt.get(S.textures[Ie]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ie,Ye.__webglTexture,$,de)}}else if(S!==null&&$!==0){const de=nt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,$)}B=-1};function Ce(S){const U=nt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=ht.textureFormatReadable(S.format),U.__typeReadable=ht.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,$,Y,j,Se,Be,de=0){if(!(S&&S.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){const Ye=Ee.getBoundFramebuffer(D.READ_FRAMEBUFFER);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ie);try{const Qe=S.textures[de],_t=Qe.format,Ve=Qe.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);const ot=Ce(Qe);if(ot.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-Y&&$>=0&&$<=S.height-j&&D.readPixels(U,$,Y,j,Me.convert(_t),Me.convert(Ve),Se)}finally{Ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(S,U,$,Y,j,Se,Be,de=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(U>=0&&U<=S.width-Y&&$>=0&&$<=S.height-j){const Ye=Ee.getBoundFramebuffer(D.READ_FRAMEBUFFER);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ie);const Qe=S.textures[de],_t=Qe.format,Ve=Qe.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);const ot=Ce(Qe);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,Se.byteLength,D.STREAM_READ),D.readPixels(U,$,Y,j,Me.convert(_t),Me.convert(Ve),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(D.READ_FRAMEBUFFER,Ye);const Rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lg(D,Rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Se),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ft),D.deleteSync(Rt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,$=0){const Y=Math.pow(2,-$),j=Math.floor(S.image.width*Y),Se=Math.floor(S.image.height*Y),Be=U!==null?U.x:0,de=U!==null?U.y:0;rt.setTexture2D(S,0),Ee.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Be,de,j,Se),Ee.unbindTexture()},this.copyTextureToTexture=function(S,U,$=null,Y=null,j=0,Se=0){let Be,de,Ie,Ye,Qe,_t,Ve,ot,Ft;const Rt=S.isCompressedTexture?S.mipmaps[Se]:S.image;if($!==null)Be=$.max.x-$.min.x,de=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,Ye=$.min.x,Qe=$.min.y,_t=$.isBox3?$.min.z:0;else{const vt=Math.pow(2,-j);Be=Math.floor(S.width*vt),de=Math.floor(S.height*vt),S.isDataArrayTexture?Ie=Rt.depth:S.isData3DTexture?Ie=Math.floor(Rt.depth*vt):Ie=1,Ye=0,Qe=0,_t=0}Y!==null?(Ve=Y.x,ot=Y.y,Ft=Y.z):(Ve=0,ot=0,Ft=0);const et=Me.convert(U.format),xt=Me.convert(U.type);let ze;U.isData3DTexture?(rt.setTexture3D(U,0),ze=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(rt.setTexture2DArray(U,0),ze=D.TEXTURE_2D_ARRAY):(rt.setTexture2D(U,0),ze=D.TEXTURE_2D),Ee.activeTexture(D.TEXTURE0),Ee.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),Ee.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Ee.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const Kt=Ee.getParameter(D.UNPACK_ROW_LENGTH),st=Ee.getParameter(D.UNPACK_IMAGE_HEIGHT),tn=Ee.getParameter(D.UNPACK_SKIP_PIXELS),ct=Ee.getParameter(D.UNPACK_SKIP_ROWS),Ti=Ee.getParameter(D.UNPACK_SKIP_IMAGES);Ee.pixelStorei(D.UNPACK_ROW_LENGTH,Rt.width),Ee.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rt.height),Ee.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),Ee.pixelStorei(D.UNPACK_SKIP_ROWS,Qe),Ee.pixelStorei(D.UNPACK_SKIP_IMAGES,_t);const xn=S.isDataArrayTexture||S.isData3DTexture,Rn=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const vt=nt.get(S),Ht=nt.get(U),bn=nt.get(vt.__renderTarget),Dt=nt.get(Ht.__renderTarget);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let F=0;F<Ie;F++)xn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nt.get(S).__webglTexture,j,_t+F),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nt.get(U).__webglTexture,Se,Ft+F)),D.blitFramebuffer(Ye,Qe,Ye+Be,Qe+de,Ve,ot,Ve+Be,ot+de,D.DEPTH_BUFFER_BIT,D.NEAREST);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(j!==0||S.isRenderTargetTexture||nt.has(S)){const vt=nt.get(S),Ht=nt.get(U);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,z),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,W);for(let bn=0;bn<Ie;bn++)xn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,j,_t+bn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,j),Rn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,Se,Ft+bn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ht.__webglTexture,Se),j!==0?D.blitFramebuffer(Ye,Qe,Ye+Be,Qe+de,Ve,ot,Ve+Be,ot+de,D.COLOR_BUFFER_BIT,D.NEAREST):Rn?D.copyTexSubImage3D(ze,Se,Ve,ot,Ft+bn,Ye,Qe,Be,de):D.copyTexSubImage2D(ze,Se,Ve,ot,Ye,Qe,Be,de);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Rn?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(ze,Se,Ve,ot,Ft,Be,de,Ie,et,xt,Rt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(ze,Se,Ve,ot,Ft,Rt.width,Rt.height,Ie,et,Rt.data):D.texSubImage3D(ze,Se,Ve,ot,Ft,Be,de,Ie,et,xt,Rt):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Se,Ve,ot,Be,de,et,xt,Rt.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Se,Ve,ot,Rt.width,Rt.height,et,Rt.data):D.texSubImage2D(D.TEXTURE_2D,Se,Ve,ot,Be,de,et,xt,Rt);Ee.pixelStorei(D.UNPACK_ROW_LENGTH,Kt),Ee.pixelStorei(D.UNPACK_IMAGE_HEIGHT,st),Ee.pixelStorei(D.UNPACK_SKIP_PIXELS,tn),Ee.pixelStorei(D.UNPACK_SKIP_ROWS,ct),Ee.pixelStorei(D.UNPACK_SKIP_IMAGES,Ti),Se===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&D.generateMipmap(ze),Ee.unbindTexture()},this.initRenderTarget=function(S){nt.get(S).__webglFramebuffer===void 0&&rt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?rt.setTextureCube(S,0):S.isData3DTexture?rt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?rt.setTexture2DArray(S,0):rt.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){q=0,V=0,X=null,Ee.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}const kb=8,Li={corpo:"#f6f3ec",asa:"#c3ccd6",ponta:"#2f3237",bico:"#f2a12a",olho:"#1b1b1b",contorno:"#2b1d12"},Hb=(()=>{const n=new Uint8Array([150,255]),e=new Hs(n,2,1,ks);return e.minFilter=e.magFilter=Ut,e.needsUpdate=!0,e})(),Vb=n=>new Bh({color:n,gradientMap:Hb}),Qm=new At({color:Li.contorno,side:yn});Qm.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * 0.018;`)};function es(n,e,t,i=!0){const s=new Ge(n,Vb(e));if(s.castShadow=!0,t.add(s),i){const a=new Ge(n,Qm);s.add(a)}return s}function Bo(n,e=.025){const t=new Bc(n.map(([s,a])=>new pe(s,a))),i=new Oh(t,{depth:e,bevelEnabled:!1});return i.rotateX(Math.PI/2),i.translate(0,e/2,0),i}const ts={corpo:new gi(.5,18,12).scale(.22,.19,.48),cabeca:new gi(.13,16,12),bico:new Sn(.038,.16,10).rotateX(Math.PI/2),olho:new gi(.022,8,6),cauda:Bo([[-.11,0],[.11,0],[.07,-.24],[0,-.2],[-.07,-.24]]),asaDentro:Bo([[0,.12],[.44,.08],[.44,-.14],[0,-.12]]),asaFora:Bo([[0,.08],[.3,.02],[.5,-.06],[.2,-.14],[0,-.14]]),pontaAsa:Bo([[.3,.02],[.5,-.06],[.36,-.12],[.22,-.13]],.03)};function Gb(){const n=new Et,e=new Et;n.add(e),es(ts.corpo,Li.corpo,e);const t=es(ts.cabeca,Li.corpo,e);t.position.set(0,.07,.32),es(ts.bico,Li.bico,t).position.set(0,-.01,.17);for(const r of[-1,1])es(ts.olho,Li.olho,t,!1).position.set(.09*r,.035,.07);es(ts.cauda,Li.corpo,e).position.set(0,.02,-.3);const a=[-1,1].map(r=>{const o=new Et;o.position.set(.12*r,.06,.04),o.scale.x=r,e.add(o),es(ts.asaDentro,Li.asa,o);const l=new Et;return l.position.x=.43,o.add(l),es(ts.asaFora,Li.asa,l),es(ts.pontaAsa,Li.ponta,l,!1).position.y=.004,{ombro:o,cotovelo:l,l:r}});return n.userData={corpo:e,cabeca:t,asas:a},n}function Wb(n){const e=[];let t=3;function i(s){const a=Math.random()<.5,r=2+Math.floor(Math.random()*4),o=-5+Math.random()*24,l=(Math.random()-.5)*10,c=3.2+Math.random()*1.2,u=a?-26:26,h=-u;for(let d=0;d<r;d++){const f=d*(.9+Math.random()*.6),g=(d%2?1:-1)*Math.ceil(d/2)*(.8+Math.random()*.5),x=Gb(),m=new O(u-Math.sign(h-u)*f,kb+(Math.random()-.5)*1.2,o+g),p=new O(h-Math.sign(h-u)*f,m.y+(Math.random()-.5)*1,o+g+l);x.position.copy(m),x.renderOrder=40,x.scale.setScalar(.9+Math.random()*.25),n.add(x),e.push({p:x,ini:m,fim:p,dur:m.distanceTo(p)/c,nasce:s,fase:Math.random()*6.28,ritmo:7.5+Math.random()*1.5,curva:(Math.random()-.5)*3})}}return{atualizar(s){s>=t&&(i(s),t=s+9+Math.random()*14);for(let a=e.length-1;a>=0;a--){const r=e[a],o=(s-r.nasce)/r.dur;if(o>=1||o<0){n.remove(r.p),e.splice(a,1);continue}const{corpo:l,cabeca:c,asas:u}=r.p.userData,h=Math.sin(o*Math.PI)*r.curva;r.p.position.lerpVectors(r.ini,r.fim,o),r.p.position.z+=h,r.p.position.y+=Math.sin(s*.9+r.fase)*.25;const d=new O().subVectors(r.fim,r.ini);d.z+=Math.cos(o*Math.PI)*r.curva*Math.PI/r.dur*.3,r.p.rotation.y=Math.atan2(d.x,d.z),l.rotation.z=-Math.cos(o*Math.PI)*r.curva*.12;const f=(s+r.fase)%3.7,g=f<2.5,x=g?Math.sin((s+r.fase)*r.ritmo):0,m=g?x*.75+.1:.12+Math.sin(s*2+r.fase)*.04,p=g?Math.sin((s+r.fase)*r.ritmo-.9)*.55:-.08;for(const v of u)v.ombro.rotation.z=m*v.l,v.cotovelo.rotation.z=p;l.position.y=g?-x*.04:0,c.rotation.y=Math.sin(s*.7+r.fase)*.25}}}}const Xb=new Float64Array(1);new Int32Array(Xb.buffer);function Of(n,e){if(e===yg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Wu||e===sm){let t=n.getIndex();if(t===null){const a=[],r=n.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)a.push(o);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Wu)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}const Uf=11.5,e0=typeof document<"u";e0&&new Bs;function $b(n,{fachos:e=!0}={}){const i=new Float32Array(420),s=[];for(let l=0;l<140;l++){const c=Math.random()*Math.PI*2,u=Math.random()*16;s.push({x:Math.cos(c)*u,z:Math.sin(c)*u,f:Math.random(),v:.25+Math.random()*.4,o:Math.random()*6})}const a=new zt;a.setAttribute("position",new Zt(i,3));const r=new vm(a,new Ph({color:"#fff4c2",size:.07,transparent:!0,opacity:.75,depthWrite:!1}));n.add(r);const o=[];if(e0&&e){const l=document.createElement("canvas");l.width=4,l.height=128;const c=l.getContext("2d"),u=c.createLinearGradient(0,0,0,128);u.addColorStop(0,"rgba(255,214,160,0.55)"),u.addColorStop(1,"rgba(255,214,160,0)"),c.fillStyle=u,c.fillRect(0,0,4,128);const h=new Fa(l);for(const[d,f,g]of[[-9,-6,3.2],[-5.5,-9,2.2],[-12,-1,2.6]]){const x=new Ge(new wn(g,22),new At({map:h,transparent:!0,blending:dn,depthWrite:!1,side:$t,opacity:.35}));x.position.set(d,9,f),x.rotation.set(0,.6,-.55),n.add(x),o.push(x)}}return{atualizar(l){for(let c=0;c<140;c++){const u=s[c],h=(u.f*7+l*u.v)%7;i[c*3]=u.x+Math.sin(l*.6+u.o)*.5+(l*.35+u.f*9)%9-4.5,i[c*3+1]=.4+h*.5,i[c*3+2]=u.z+Math.cos(l*.5+u.o)*.5}a.attributes.position.needsUpdate=!0,o.forEach((c,u)=>{c.material.opacity=.28+Math.sin(l*.4+u*2)*.07})}}}function Wh(n){const e=new Map,t=new Map,i=n.clone();return t0(n,i,function(s,a){e.set(a,s),t.set(s,a)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const a=s,r=e.get(s),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function t0(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)t0(n.children[i],e.children[i],t)}class qb extends Ha{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jb(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new e1(t)}),this.register(function(t){return new l1(t)}),this.register(function(t){return new u1(t)}),this.register(function(t){return new h1(t)}),this.register(function(t){return new n1(t)}),this.register(function(t){return new i1(t)}),this.register(function(t){return new s1(t)}),this.register(function(t){return new a1(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new r1(t)}),this.register(function(t){return new t1(t)}),this.register(function(t){return new c1(t)}),this.register(function(t){return new o1(t)}),this.register(function(t){return new Kb(t)}),this.register(function(t){return new Ff(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ff(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new d1(t)})}load(e,t,i,s){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Cr.extractUrlBase(e);r=Cr.resolveURL(c,this.path)}else r=Cr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Bm(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a;const r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===n0){try{r[St.KHR_BINARY_GLTF]=new f1(e)}catch(h){s&&s(h);return}a=JSON.parse(r[St.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new A1(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){const h=a.extensionsUsed[u],d=a.extensionsRequired||[];switch(h){case St.KHR_MATERIALS_UNLIT:r[h]=new Jb;break;case St.KHR_DRACO_MESH_COMPRESSION:r[h]=new p1(a,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:r[h]=new m1;break;case St.KHR_MESH_QUANTIZATION:r[h]=new g1;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}}function Yb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Yt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Kb{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let c;const u=new ke(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Bn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ju(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ax(u),c.distance=h;break;case"spot":c=new Ex(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,a=i.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class Jb{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,i){const s=[];e.color=new ke(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Bn),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,Bt))}return Promise.all(s)}}class Zb{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class jb{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(s)}}class Qb{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class e1{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class t1{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class n1{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Bn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Bt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class i1{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class s1{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],Bn),Promise.all(s)}}class a1{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class r1{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],Bn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Bt)),Promise.all(s)}}class o1{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}}class c1{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ii:null}extendMaterialParams(e,t){const i=Yt(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class l1{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}}class u1{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class h1{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const r=a.extensions[t],o=s.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class Ff{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(u*h);return r.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class d1{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const g of h){const x=new ft,m=new O,p=new _n,v=new O(1,1,1),y=new Hr(g.geometry,g.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),y.setMatrixAt(w,x.compose(m,p,v));let M=null;for(const w in l)if(w==="_COLOR_0"){const E=l[w];y.instanceColor=new xc(E.array,E.itemSize,E.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){const _=y.geometry;M=new zt,M.name=_.name;for(const b in _.attributes)M.setAttribute(b,_.attributes[b]);for(const b in _.morphAttributes)M.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(const b of _.groups)M.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),y.geometry=M}const E=l[w];M.setAttribute(w,new xc(E.array,E.itemSize,E.normalized))}jt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const n0="glTF",ur=12,Bf={JSON:1313821514,BIN:5130562};class f1{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ur),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==n0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ur,a=new DataView(e,ur);let r=0;for(;r<s;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===Bf.JSON){const c=new Uint8Array(e,ur+r,o);this.content=i.decode(c)}else if(l===Bf.BIN){const c=ur+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class p1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(const u in r){const h=ju[u]||u.toLowerCase();o[h]=r[u]}for(const u in e.attributes){const h=ju[u]||u.toLowerCase();if(r[u]!==void 0){const d=i.accessors[e.attributes[u]],f=Ra[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},o,c,Bn,d)})})}}class m1{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class g1{constructor(){this.name=St.KHR_MESH_QUANTIZATION}}class i0 extends Ba{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=i[a+r];return t}interpolate_(e,t,i,s){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,v=1-m,y=p-d+h;for(let M=0;M!==o;M++){const w=r[x+M+o],E=r[x+M+l]*u,_=r[g+M+o],b=r[g+M]*u;a[M]=v*w+y*E+m*_+p*b}return a}}const _1=new _n;class x1 extends i0{interpolate_(e,t,i,s){const a=super.interpolate_(e,t,i,s);return _1.fromArray(a).normalize().toArray(a),a}}const Vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zf={9728:Ut,9729:fn,9984:jo,9985:Kp,9986:fu,9987:fs},kf={33071:fi,33648:uc,10497:Pa},Ol={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},v1={CUBICSPLINE:void 0,LINEAR:Fr,STEP:Ur},Ul={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M1(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hs})),n.DefaultMaterial}function bs(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function li(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function y1(n,e,t){let i=!1,s=!1,a=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(n);const r=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(i){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;r.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(a){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),a&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function S1(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function b1(n){let e;const t=n.extensions&&n.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fl(t.attributes):e=n.indices+":"+Fl(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Fl(n.targets[i]);return e}function Fl(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Qu(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function E1(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const T1=new ft;class A1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Yb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&r<98?(this.textureLoader=new Bs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Rx(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:i,userData:{}};return bs(a,o,s),li(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const r=t[s].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,u]of r.children.entries())a(u,o.children[c])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,r){i.load(Cr.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=Ol[s.type],o=Ra[s.componentType],l=s.normalized===!0,c=new o(s.count*r);return Promise.resolve(new Zt(c,r,l))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=Ol[s.type],c=Ra[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,m;if(f&&f!==h){const p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let y=t.cache.get(v);y||(x=new c(o,p*f,s.count*f/u),y=new gm(x,f/u),t.cache.add(v,y)),m=new kr(y,l,d%f/u,g)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),m=new Zt(x,l,g);if(s.sparse!==void 0){const p=Ol.SCALAR,v=Ra[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,w=new v(r[1],y,s.sparse.count*p),E=new c(r[2],M,s.sparse.count*l);o!==null&&(m=new Zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,b=w.length;_<b;_++){const C=w[_];if(m.setX(C,E[_*l]),l>=2&&m.setY(C,E[_*l+1]),l>=3&&m.setZ(C,E[_*l+2]),l>=4&&m.setW(C,E[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,i=this.options,a=t.textures[e].source,r=t.images[a];let o=this.textureLoader;if(r.uri){const l=i.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,i){const s=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=r.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(a.samplers||{})[r.sampler]||{};return u.magFilter=zf[d.magFilter]||fn,u.minFilter=zf[d.minFilter]||fs,u.wrapS=kf[d.wrapS]||Pa,u.wrapT=kf[d.wrapT]||Pa,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ut&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const r=s.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)u=i.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(r.bufferView!==void 0)l=i.getDependency("bufferView",r.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){const p=new an(m);p.needsUpdate=!0,f(p)}),t.load(Cr.resolveURL(d,a.path),x,void 0,g)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),li(d,r),d.userData.mimeType=r.mimeType||E1(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){const a=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),a.extensions[St.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Ph,Fn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Ch,Fn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||a||r){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Wt}loadMaterial(e){const t=this,i=this.json,s=this.extensions,a=i.materials[e];let r;const o={},l=a.extensions||{},c=[];if(l[St.KHR_MATERIALS_UNLIT]){const h=s[St.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{const h=a.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Bn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Bt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=$t);const u=a.alphaMode||Ul.OPAQUE;if(u===Ul.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ul.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==At&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new pe(1,1),a.normalTexture.scale!==void 0)){const h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&r!==At&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==At){const h=a.emissiveFactor;o.emissive=new ke().setRGB(h[0],h[1],h[2],Bn)}return a.emissiveTexture!==void 0&&r!==At&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,Bt)),Promise.all(c).then(function(){const h=new r(o);return a.name&&(h.name=a.name),li(h,a),t.associations.set(h,{materials:e}),a.extensions&&bs(s,h,a),h})}createUniqueName(e){const t=Lt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function a(o){return i[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Hf(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=b1(c),h=s[u];if(h)r.push(h.promise);else{let d;c.extensions&&c.extensions[St.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=Hf(new zt,c,t),c.mode===Vn.TRIANGLE_STRIP?d=d.then(f=>Of(f,sm)):c.mode===Vn.TRIANGLE_FAN&&(d=d.then(f=>Of(f,Wu))),s[u]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,s=this.extensions,a=i.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const u=r[l].material===void 0?M1(this.cache):this.getDependency("material",r[l].material);o.push(u)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const x=u[f],m=r[f];let p;const v=c[f];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0){const y=a.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&M?new g_(x,v):new Ge(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Vn.LINES)p=new M_(x,v);else if(m.mode===Vn.LINE_STRIP)p=new Fc(x,v);else if(m.mode===Vn.LINE_LOOP)p=new y_(x,v);else if(m.mode===Vn.POINTS)p=new vm(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&S1(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),li(p,a),m.extensions&&bs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&bs(s,h[0],a),h[0];const d=new Et;a.extensions&&bs(s,d,a),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Dn(Ds.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Yr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),li(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const a=s.pop(),r=s,o=[],l=[];for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h){o.push(h);const d=new ft;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wh(o,l)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(x))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let y=0,M=d.length;y<M;y++){const w=d[y],E=f[y],_=g[y],b=x[y],C=m[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const A=i._createAnimationTracks(w,E,_,b,C);if(A)for(let P=0;P<A.length;P++)p.push(A[P])}const v=new Ku(a,void 0,p);return li(v,s),v})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){const r=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),r=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)r.push(i.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,T1)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){const f=u.userData.pivot,g=h[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(s.getDependency("camera",a.camera).then(function(c){return s._getNodeRef(s.cameraCache,a.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new xm:c.length>1?u=new Et:c.length===1?u=c[0]:u=new jt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=r),li(u,a),a.extensions&&bs(i,u,a),a.matrix!==void 0){const h=new ft;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,a=new Et;i.name&&(a.name=s.createUniqueName(i.name)),li(a,i),i.extensions&&bs(t,a,i);const r=i.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(s.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?a.add(Wh(d)):a.add(d)}const c=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof Fn||d instanceof an)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(a),a})}_createAnimationTracks(e,t,i,s,a){const r=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ns[a.path]===ns.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ns[a.path]){case ns.weights:u=$r;break;case ns.rotation:u=qr;break;case ns.translation:case ns.scale:u=Sc;break;default:switch(i.itemSize){case 1:u=$r;break;case 2:case 3:default:u=Sc;break}break}const h=s.interpolation!==void 0?v1[s.interpolation]:Fr,d=this._getArrayFromAccessor(i);for(let f=0,g=l.length;f<g;f++){const x=new u(l[f]+"."+ns[a.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),r.push(x)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Qu(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof qr?x1:i0;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function w1(n,e,t){const i=e.attributes,s=new ni;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){const u=Qu(Ra[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const o=new O,l=new O;for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=Qu(Ra[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;const r=new Si;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=r}function Hf(n,e,t){const i=e.attributes,s=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){n.setAttribute(o,l)})}for(const r in i){const o=ju[r]||r.toLowerCase();o in n.attributes||s.push(a(i[r],o))}if(e.indices!==void 0&&!n.index){const r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(r)}return Tt.workingColorSpace!==Bn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),li(n,e),w1(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?y1(n,e.targets,t):n})}const Vf={claro:"#d9fbff",vivo:"#7fe3ff"},R1="#c8913a",C1="#3a2a20",P1="#3f6fa8",Bl={posicao:[0,.035,.03],giro:[0,0,0],escala:1.35},I1=new O(0,.255,0),L1=new O(0,-.02,0),Gf={osso:"mixamorigSpine1",posicao:[-.228,-.061,-.223]},Hn=(n,e,t,i,s=12)=>new ei(e,n,i-t,s,1).translate(0,(t+i)/2,0);function N1(){const n=new Et;n.name="lancaGelo";const e=new Wt({color:R1,metalness:.45,roughness:.45}),t=new Wt({color:C1,roughness:.9}),i=new Wt({color:P1,metalness:.3,roughness:.55}),s=new At({color:Vf.vivo,toneMapped:!1}),a=(o,l)=>{const c=new Ge(o,l);return c.castShadow=!0,n.add(c),c};a(Hn(.02,.02,-.02,.075),t),a(Hn(.027,.027,-.03,-.012),e),a(Hn(.03,.036,.075,.095),e),a(Hn(.034,.034,.095,.185),i),a(Hn(.037,.037,.115,.13),s),a(Hn(.037,.037,.15,.165),s),a(Hn(.036,.03,.185,.2),e),a(Hn(.018,.018,.2,.225),e),a(Hn(.02,.046,.225,.255),e);const r=a(new gs(.04,14).rotateX(-Math.PI/2).translate(0,.254,0),s);return r.castShadow=!1,a(Hn(.016,.016,.1,.17,10).translate(.045,0,0),new At({color:Vf.claro,toneMapped:!1})),a(Hn(.019,.019,.165,.178,10).translate(.045,0,0),e),a(Hn(.019,.019,.095,.105,10).translate(.045,0,0),e),n}function D1(){const n=new Ge(new zt,new Wt({color:"#2d3440",roughness:.7}));n.castShadow=!0,n.frustumCulled=!1,n.name="mangueira";const e=new Dh([new O,new O,new O,new O]),t=new O;return{malha:n,atualizar(i,s,a,r){const[o,l,c,u]=e.points;o.copy(i),u.copy(s),t.lerpVectors(i,s,.5);const h=i.distanceTo(s);l.lerpVectors(i,s,.3).y-=r*h,c.lerpVectors(i,s,.7).y-=r*h*.8,n.geometry.dispose(),n.geometry=new Hc(e,18,a,6,!1)}}}let Es=null;function Wf(){return Es||(Es=new Hs(new Uint8Array([105,190,255]),3,1,ks),Es.minFilter=Es.magFilter=Ut,Es.needsUpdate=!0,Es)}const Xf=["#cdeeff","#b3e3ff","#9fd8fb","#bde8ff"].map(n=>new ke(n)),$f=new O(0,1,0),zl=new ft,O1=new O,U1=new _n,F1=.45;function B1(n,e=140){const t=new Hr(new zc(1,2),new Bh({color:"#ffffff",gradientMap:Wf(),transparent:!0,opacity:F1,depthWrite:!1}),e);t.name="nuvemGelo",t.frustumCulled=!1,t.renderOrder=20;const i=new Hr(t.geometry,Object.assign(t.material.clone(),{gradientMap:Wf(),colorWrite:!1,depthWrite:!0}),e);i.instanceMatrix=t.instanceMatrix,i.frustumCulled=!1,i.renderOrder=19,t.add(i);const s=Array.from({length:e},(c,u)=>(t.setColorAt(u,Xf[u%Xf.length]),t.setMatrixAt(u,zl.makeScale(0,0,0)),{vida:0,dur:1,p0:new O,d:new O,lado:new O,L:1,o:0,oy:0,jato:!1,tam:1,fase:0,achata:1}));t.instanceColor.needsUpdate=!0,i.instanceColor=t.instanceColor;let a=0,r=0;const o=()=>{for(let c=0;c<e;c++){const u=(r+c)%e;if(s[u].vida<=0)return r=(u+1)%e,s[u]}return null},l=new O;return{grupo:t,atualizar(c,u,h,d,f,g,x){for(a+=c*(d?70:3);a>=1;){a--;const m=o();if(!m)break;m.p0.copy(u),m.jato=d,m.fase=Math.random()*6.28,m.achata=.8+Math.random()*.25,d?(m.L=f*(.85+Math.random()*.2),m.d.copy(h).multiplyScalar(m.L),m.d.y=g-u.y,m.lado.crossVectors(h,$f).normalize(),m.o=(Math.random()*2-1)*.6,m.oy=(Math.random()-.3)*.45,m.dur=m.vida=.9+f*.045+Math.random()*.3,m.tam=.75+Math.random()*.5):(m.L=0,m.d.set(Math.random()-.5,.8+Math.random()*.3,Math.random()-.5).multiplyScalar(.3*x),m.dur=m.vida=.9+Math.random()*.4,m.tam=.6)}s.forEach((m,p)=>{if(m.vida<=0){t.setMatrixAt(p,zl.makeScale(0,0,0));return}m.vida-=c;const v=Math.min(1,1-m.vida/m.dur),y=Math.min(1,v/.12),M=v>.65?Math.max(0,1-(v-.65)/.35):1,w=y*(.4+.6*Math.sqrt(M));let E;if(m.jato){const b=1-(1-v)**2.2,C=n[0]+n[1]*m.L*b,A=Math.sin(v*5+m.fase)*C*.2;l.copy(m.p0).addScaledVector(m.d,b).addScaledVector(m.lado,m.o*C+A).addScaledVector($f,m.oy*C+v*v*.5),E=(.05+C*.55*Math.min(1,b*5)+v*.18)*m.tam*w}else l.copy(m.p0).addScaledVector(m.d,v),E=(.025+v*.06)*m.tam*x*w;const _=1+Math.sin(v*9+m.fase)*.06;t.setMatrixAt(p,zl.compose(l,U1.identity(),O1.set(E*_,E*m.achata/_,E*_)))}),t.instanceMatrix.needsUpdate=!0}}}const Kr={roxo:{tipo:"arco",pasta:"herois3d/goblin/",glb:"goblin.glb",altura:1.9,haste:"#5a3b22",pena:"#b8322a",texturas:["pele","arco"]},verde:{tipo:"arco",pasta:"herois3d/camaleao/",glb:"camaleao.glb",altura:1.9,haste:"#5a3b22",pena:"#4f8a3c",texturas:["pele","arco"]},elmo:{tipo:"gelo",pasta:"herois3d/sentinela/",glb:"sentinela.glb",altura:1.8,texturas:["pele"]},chefe:{tipo:"monstro",pasta:"inimigos3d/chefe/",glb:"chefe.glb",altura:2.3,passada:.68,impacto:1.33,texturas:["pele"]},capanga:{tipo:"monstro",pasta:"inimigos3d/capanga/",glb:"capanga.glb",altura:1.1,passada:.63,impacto:1.7,golpeAte:72,texturas:["pele"]},elfa:{tipo:"cajado",pasta:"herois3d/elfa/",glb:"elfa.glb",altura:1.6,cor:"#b65cff",texturas:["pele"]},sombra:{tipo:"monstro",usa:"capanga",altura:.95,passada:.63,impacto:1.7,sombra:!0},bruxa:{tipo:"esqueleto",pasta:"herois3d/bruxa/",glb:"bruxa.glb",altura:1.65,cor:"#8fd61e",nucleo:"#e6ff9a",ergue:1.5,texturas:["pele"]},mago:{tipo:"esqueleto",pasta:"herois3d/esqueleto/",glb:"esqueleto.glb",altura:1.6,cor:"#ff3a14",texturas:["pele"]}},z1=n=>n in Kr,k1=.36,qf=[.5,.64],H1=.1,V1=1.75,G1={preparar:[0,30],segurar:[30,35],encerrar:[80,99]},Yf=.3,W1=2,kl=new Map;function s0(n){if(n=Kr[n].usa??n,kl.has(n))return kl.get(n);const e=Kr[n],t="/bastiao/"+e.pasta,i=a=>{const r=new Bs().load(`${t}${a}.webp`);return r.colorSpace=Bt,r.anisotropy=4,r},s=new qb().loadAsync(t+e.glb).then(a=>{const r=Object.fromEntries(e.texturas.map(o=>[o,i(o)]));if(a.scene.traverse(o=>{o.isMesh&&(o.material.map=r[o.material.name]??null,o.material.needsUpdate=!0,o.frustumCulled=!1)}),e.golpeAte){const o=a.animations.findIndex(l=>l.name==="golpe");a.animations[o]=af.subclip(a.animations[o],"golpe",0,e.golpeAte,30)}if(e.tipo==="magia"){const o=a.animations.find(l=>l.name==="ataque");for(const[l,[c,u]]of Object.entries(G1))a.animations.push(af.subclip(o,l,c,u,30))}return a});return kl.set(n,s),s}function X1(n){const e=new Et,t=.82,i=new Ge(new ei(.008,.008,t,5).rotateX(Math.PI/2).translate(0,0,t/2),new Wt({color:n.haste,roughness:.8})),s=new Ge(new Sn(.02,.07,5).rotateX(Math.PI/2).translate(0,0,t+.03),new Wt({color:"#b9b9b9",metalness:.6,roughness:.4})),a=new Wt({color:n.pena,roughness:.9,side:$t});for(let r=0;r<3;r++){const o=new Ge(new wn(.035,.12).translate(.02,0,.09),a);o.rotation.z=r/3*Math.PI*2,e.add(o)}return e.add(i,s),e}let ha=null;function $1(){if(ha)return ha;if(typeof document>"u")return ha=new an;const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.7)"),t.addColorStop(.6,"rgba(255,255,255,0.18)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),ha=new Fa(n),ha.colorSpace=Bt,ha}const Kn=(n,e=1)=>new mi(new Mi({map:$1(),color:n,blending:dn,transparent:!0,depthWrite:!1,opacity:e})),_i=new O,Xc=new O,$c=new O,Tc=new O,q1=new O(0,0,1);function Kf(n){const e=Kr[n],t=new Et,i={pronto:!1,m:e};return t.userData=i,s0(n).then(s=>{const a=Wh(s.scene),r=new ni().setFromObject(a,!0);a.scale.setScalar(e.altura/(r.max.y-r.min.y||1)),a.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.frustumCulled=!1,c.renderOrder=4)}),e.sombra&&Y1(a),t.add(a);const o=new km(a),l=Object.fromEntries(s.animations.map(c=>[c.name,o.clipAction(c)]));l.andar.play(),l.andar.time=Math.random()*l.andar.getClip().duration,Object.assign(i,{pronto:!0,mixer:o,acoes:l,atual:"andar"})}),t}let zo=null;function Y1(n){zo||(zo=new Wt({color:"#0b0712",roughness:1,transparent:!0,opacity:.93}),zo.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float contorno = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.2);
        totalEmissiveRadiance += vec3(0.36, 0.12, 0.72) * contorno;`)}),n.traverse(t=>{t.isMesh&&(t.material=zo)});const e=n.getObjectByName("mixamorigHead");for(const t of[-1,1]){const i=Kn("#d9a6ff",1);i.position.set(t*.024,.042,.045),i.scale.setScalar(.05),i.renderOrder=6,e==null||e.add(i)}}function Hl(n,e,t,i,s){const a=n.userData;if(!a.pronto)return;const r=t?"andar":"golpe";if(r!==a.atual&&(a.acoes[r].reset().setEffectiveWeight(1).play(),a.acoes[a.atual].crossFadeTo(a.acoes[r],.25,!1),a.atual=r),t)a.acoes.andar.setEffectiveTimeScale(i/(a.m.passada*a.m.altura));else{const o=a.acoes.golpe,l=o.getClip().duration;o.setEffectiveTimeScale(0),o.time=((s*l+a.m.impacto)%l+l)%l}a.mixer.update(e)}function K1(n,e){const t=Kr[n],i=new Et,s={tresD:!0,tipo:t.tipo,heroi:e,pronto:!1,guia:0,querGuia:0,estado:"parado",disparo:null,semAlvo:0,k:1,ponta:new O,relogio:0};return i.userData=s,s0(n).then(a=>{const r=Wh(a.scene),o=new ni().setFromObject(r,!0);r.scale.setScalar(t.altura/(o.max.y-o.min.y||1.7)),i.add(r);const l=new km(r),c=Object.fromEntries(a.animations.map(u=>{const h=l.clipAction(u);return(["puxar","soltar","preparar","segurar","encerrar","onda"].includes(u.name)||(t.tipo==="esqueleto"||t.tipo==="cajado")&&u.name==="ataque")&&(h.setLoop(nm,1),h.clampWhenFinished=!0),[u.name,h]}));if(Object.assign(s,{mixer:l,acoes:c,atual:c.parado,maoE:r.getObjectByName("mixamorigLeftHand"),maoD:r.getObjectByName("mixamorigRightHand")}),t.tipo==="arco"){const u=r.getObjectByName("arco"),h=new Fc(new zt().setAttribute("position",new Zt(new Float32Array(9),3)),new Ch({color:"#e6dcc0"}));h.frustumCulled=!1;const d=X1(t);d.visible=!1,d.scale.setScalar(r.scale.x),i.add(h,d),Object.assign(s,{arco:u,corda:h,flecha:d,topo:new O(...u.userData.cordaTopo),baseCorda:new O(...u.userData.cordaBase)})}else if(t.tipo==="gelo"){const u=N1();u.position.set(...Bl.posicao),u.rotation.set(...Bl.giro),u.scale.setScalar(Bl.escala),s.maoD.add(u);const h=new jt;h.position.set(...Gf.posicao),r.getObjectByName(Gf.osso).add(h);const d=D1();i.add(d.malha),c.parado.setEffectiveTimeScale(0),Object.assign(s,{lanca:u,saida:h,mangueira:d,nevoa:B1(eu.map((f,g)=>g?f:f/20)),escala:r.scale.x,rumo:new O(0,0,1),jatoLigado:!1,comprimento:6.5})}else if(t.tipo==="cajado"){const u=eE(t.cor),h=Kn(t.cor,.7),d=Kn("#f1dcff",.8);c.parado.play(),l.update(0),r.updateMatrixWorld(!0);const f=v=>s.maoD.worldToLocal(r.getObjectByName(v).getWorldPosition(new O)),g=f("mixamorigRightHandMiddle1"),x=f("mixamorigRightHandThumb1"),m=f("mixamorigRightHandIndex1").sub(f("mixamorigRightHandPinky1")).normalize(),p=g.multiplyScalar(.5).addScaledVector(x,.3);i.add(u,h,d),Object.assign(s,{cajado:u,brilhoCristal:h,nucleo:d,forca:0,pega:p,eixo:m,rumoCajado:new O(0,1,0)})}else if(t.tipo==="esqueleto"){const u=[Kn(t.cor,.9),Kn(t.cor,.9)],h=[0,1].map(()=>Kn(t.nucleo??"#ffd9b0"));i.add(...u,...h),Object.assign(s,{maos:u,nucleos:h,forca:0,bate:t.ergue??r0.bate})}else{const u=Kn("#f3e2ff"),h=Kn(t.cor,.85),d=Array.from({length:6},()=>Kn(t.cor,.9)),f=[Kn(t.cor,.7),Kn(t.cor,.7)];i.add(h,u,...d,...f),Object.assign(s,{nucleo:u,aura:h,fagulhas:d,fiapos:f,forca:0,pulso:0})}s.pronto=!0,c.parado.play()}),i}function sn(n,e,{de:t=0,fade:i=.14,escala:s=1}={}){const a=n.acoes[e];a.reset(),a.time=t,a.setEffectiveTimeScale(s),a.setEffectiveWeight(1),a.play(),n.atual&&n.atual!==a&&n.atual.crossFadeTo(a,i,!1),n.atual=a,n.estado=e}const Fi=n=>n.atual.time>=n.atual.getClip().duration-.02;function J1(n,e,t,i,s,a,r=null){const o=n.userData;s?(_i.setFromMatrixPosition(n.matrixWorld),o.querGuia=Math.atan2(s.x-_i.x,s.z-_i.z)-(o.desvio??0),o.semAlvo=0):(o.semAlvo+=e)>2.5&&(o.querGuia=0);let l=o.querGuia-o.guia;if(l=Math.atan2(Math.sin(l),Math.cos(l)),o.vGuia=(o.vGuia??0)+(l*90-(o.vGuia??0)*17)*e,o.guia+=o.vGuia*e,n.rotation.y=o.guia,!o.pronto)return;const c=t!==o.disparo&&o.disparo!=null;o.disparo=t,o.ociosa=a?0:(o.ociosa??0)+e,o.tipo==="arco"?Z1(o,n,e,c,i,a):o.tipo==="gelo"?j1(o,n,e,a):o.tipo==="esqueleto"?Q1(o,n,e,r):o.tipo==="cajado"?tE(o,n,e):oE(o,n,e,c,i,a,r)}function Z1(n,e,t,i,s,a){n.k=Math.min(4,Math.max(1,V1/Math.max(.2,s))),i?sn(n,"soltar",{de:H1,fade:.06,escala:n.k}):n.estado==="soltar"&&Fi(n)?sn(n,a?"puxar":"parado",{escala:a?n.k:1,fade:.12}):n.estado==="puxar"&&Fi(n)?sn(n,"mirar",{fade:.2}):n.estado==="parado"&&a?sn(n,"puxar",{escala:n.k,fade:.2}):(n.estado==="mirar"||n.estado==="puxar")&&n.ociosa>1.2&&sn(n,"parado",{fade:.35}),n.mixer.update(t),e.updateMatrixWorld(!0);const r=n.atual.time,o=n.estado==="mirar"||n.estado==="puxar"&&r>=k1,l=n.estado==="mirar"?1:n.estado==="puxar"?Ds.smoothstep(r,qf[0],qf[1]):0,c=e.worldToLocal(n.arco.localToWorld(_i.copy(n.topo))),u=e.worldToLocal(n.arco.localToWorld(Xc.copy(n.baseCorda))),h=e.worldToLocal(n.maoD.getWorldPosition($c)),d=e.worldToLocal(n.arco.getWorldPosition(Tc)),g=c.clone().lerp(u,.5).lerp(h,l),x=n.corda.geometry.attributes.position;if(x.setXYZ(0,c.x,c.y,c.z),x.setXYZ(1,g.x,g.y,g.z),x.setXYZ(2,u.x,u.y,u.z),x.needsUpdate=!0,n.flecha.visible=o,o){const m=l>.5?g:h;n.flecha.position.copy(m),n.flecha.quaternion.setFromUnitVectors(q1,_i.copy(d).sub(m).normalize())}n.arco.getWorldPosition(n.ponta)}const a0=new O,ko={tempo:1.8,balanco:.09,ritmo:1.7};function j1(n,e,t,i){i&&n.estado!=="regar"?sn(n,"regar",{de:ko.tempo,escala:0,fade:.3}):!i&&n.estado==="regar"&&n.ociosa>.6&&sn(n,"parado",{escala:0,fade:.45}),n.relogio+=t,n.estado==="regar"&&(n.acoes.regar.time=ko.tempo+Math.sin(n.relogio*ko.ritmo)*ko.balanco),n.mixer.update(t),e.updateMatrixWorld(!0),n.mangueira.atualizar(e.worldToLocal(n.saida.getWorldPosition(_i)),e.worldToLocal(n.lanca.localToWorld(Xc.copy(L1))),.016*n.escala,.25),n.lanca.localToWorld(n.ponta.copy(I1));const s=$c.copy(n.ponta).sub(n.lanca.getWorldPosition(Tc));if(s.y=0,s.lengthSq()>1e-8&&n.rumo.copy(s.normalize()),n.jatoLigado=i&&n.estado==="regar",n.jatoLigado){let a=Math.atan2(n.rumo.x,n.rumo.z)-e.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a)),n.desvio=(n.desvio??a)+(a-(n.desvio??a))*Math.min(1,t*1.5)}!n.nevoa.grupo.parent&&e.parent&&e.parent.add(n.nevoa.grupo),n.nevoa.atualizar(t,a0.copy(n.ponta),n.rumo,n.jatoLigado,n.comprimento,1,1.8)}const An={de:.15,solta:.8},r0={pose:2,bate:1.4};function Q1(n,e,t,i){i!=null&&i!==n.especial?(n.especial=i,sn(n,"onda",{escala:n.acoes.onda.getClip().duration/r0.pose,fade:.15})):n.lancar&&n.estado!=="onda"&&sn(n,"ataque",{de:An.de,escala:(An.solta-An.de)/Math.max(.1,n.lancar.preparo),fade:.12}),n.lancar=null,n.estado==="ataque"&&n.atual.time>=An.solta&&n.atual.getEffectiveTimeScale()>1.3&&n.atual.setEffectiveTimeScale(1.3),(n.estado==="ataque"||n.estado==="onda")&&Fi(n)&&sn(n,"parado",{fade:.3}),n.mixer.update(t),e.updateMatrixWorld(!0),n.relogio+=t;const s=n.atual.time,a=n.estado==="ataque"?s<An.solta?.35+.65*Ds.smoothstep(s,An.de,An.solta-.1):0:n.estado==="onda"?Ds.smoothstep(s,.2,n.bate)*(1-Ds.smoothstep(s,n.bate+.2,n.atual.getClip().duration))*1.6:0;n.forca+=(a-n.forca)*Math.min(1,t*(a>n.forca?14:30)),[n.maoE,n.maoD].forEach((r,o)=>{const l=e.worldToLocal(r.getWorldPosition(_i)),c=1+Math.sin(n.relogio*19+o*2)*.1+Math.sin(n.relogio*31+o)*.06,u=o===1||n.estado==="onda"?n.forca:0,h=(.08+u*.32)*c;n.maos[o].visible=n.nucleos[o].visible=u>.02,n.maos[o].position.copy(l),n.maos[o].scale.setScalar(h*2),n.maos[o].material.opacity=Math.min(1,u*1.2),n.nucleos[o].position.copy(l),n.nucleos[o].scale.setScalar(h*.7),n.nucleos[o].material.opacity=Math.min(1,u*1.1)}),n.maoD.getWorldPosition(n.ponta)}const ui={comp:1.4,pega:.85,cristal:.075,escala:.5,inclina:.35};function eE(n){const e=new Et,t=new Wt({color:"#6b4426",roughness:.85}),i=ui.comp-ui.pega,s=new Ge(new ei(.034,.042,ui.comp,7).translate(0,ui.comp/2-ui.pega,0),t),a=new Ge(new kc(.045,.014,5,10).rotateX(Math.PI/2).translate(0,i-.02,0),t);e.add(s,a);for(let o=0;o<3;o++){const l=new Ge(new Sn(.022,.16,5).translate(0,.08,0),t),c=o/3*Math.PI*2;l.position.set(Math.cos(c)*.038,i-.02,Math.sin(c)*.038),l.rotation.set(Math.sin(c)*-.45,0,Math.cos(c)*.45),e.add(l)}const r=new Ge(new Uh(ui.cristal,0).scale(.75,1.35,.75),new Wt({color:n,emissive:n,emissiveIntensity:.55,roughness:.25,metalness:.1,flatShading:!0}));return r.position.y=i+.08,e.add(r),e.userData.cristal=r,e.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),e.scale.setScalar(ui.escala),e}function tE(n,e,t){n.lancar&&sn(n,"ataque",{de:An.de,escala:(An.solta-An.de)/Math.max(.1,n.lancar.preparo),fade:.12}),n.lancar=null,n.estado==="ataque"&&n.atual.time>=An.solta&&n.atual.getEffectiveTimeScale()>1.3&&n.atual.setEffectiveTimeScale(1.3),n.estado==="ataque"&&Fi(n)&&sn(n,"parado",{fade:.3}),n.mixer.update(t),e.updateMatrixWorld(!0),n.relogio+=t,n.cajado.position.copy(e.worldToLocal(n.maoD.localToWorld(_i.copy(n.pega))));const s=e.worldToLocal(n.maoD.localToWorld(Xc.copy(n.pega).add(n.eixo))).sub(n.cajado.position).normalize();s.y<0&&s.negate();const a=Math.acos(Math.min(1,s.y)),r=ui.inclina;if(a>r){const d=$c.set(s.x,0,s.z).normalize();s.copy(d.multiplyScalar(Math.sin(r))).setY(Math.cos(r))}n.rumoCajado.lerp(s,Math.min(1,t*10)).normalize(),n.cajado.quaternion.setFromUnitVectors(a0.set(0,1,0),n.rumoCajado);const o=n.atual.time,l=n.estado==="ataque"&&o<An.solta+.15?.3+.7*Ds.smoothstep(o,An.de,An.solta):0;n.forca+=(l-n.forca)*Math.min(1,t*(l>n.forca?12:4));const c=n.cajado.userData.cristal;c.rotation.y+=t*(.8+n.forca*4),c.material.emissiveIntensity=.55+n.forca*1.6,c.getWorldPosition(n.ponta);const u=e.worldToLocal(_i.copy(n.ponta)),h=1+Math.sin(n.relogio*6)*.08;n.brilhoCristal.position.copy(u),n.brilhoCristal.scale.setScalar((.22+n.forca*.45)*h*ui.escala),n.brilhoCristal.material.opacity=.35+n.forca*.6,n.nucleo.position.copy(u),n.nucleo.scale.setScalar((.06+n.forca*.12)*ui.escala),n.nucleo.material.opacity=.3+n.forca*.7}const nE=new ke("#a8e6ff"),iE=new ke("#1d5a86"),sE=new ke("#6f8f2a"),aE=new ke("#1c3004");function rE(n,e,t){const i=n.userData;if(!(!i.pronto||!e&&!t&&!i.tingido)){i.mats||(i.mats=[],n.traverse(s=>{var a;s.isMesh&&(s.material=s.material.clone(),i.mats.push({m:s.material,cor:s.material.color.clone(),brilho:(a=s.material.emissive)==null?void 0:a.clone()}))}));for(const{m:s,cor:a,brilho:r}of i.mats)s.color.copy(a).lerp(sE,t*.7).lerp(nE,e*.75),r&&s.emissive.copy(r).lerp(aE,t).lerp(iE,e);i.tingido=e>0||t>0}}function oE(n,e,t,i,s,a,r){if(r!=null&&r!==n.especial&&(n.especial=r,n.acoes.onda&&(sn(n,"onda",{escala:n.acoes.onda.getClip().duration/W1,fade:.15}),n.vaiSegurar=!1)),n.estado==="onda")Fi(n)&&sn(n,"parado",{fade:.25});else{n.desde=i?0:(n.desde??9)+t;const g=s-n.desde,x=n.acoes.preparar.getClip().duration;i?(n.estado==="preparar"&&!Fi(n)?n.atual.setEffectiveTimeScale(4):n.estado!=="preparar"&&sn(n,"preparar",{de:x*.55,escala:4,fade:.06}),n.vaiSegurar=!0):a&&g<=Yf&&g>-.2&&(n.estado==="parado"||n.estado==="encerrar")&&(sn(n,"preparar",{escala:x/Yf,fade:.08}),n.vaiSegurar=!1),n.estado==="preparar"&&Fi(n)?n.vaiSegurar?sn(n,"segurar",{fade:.05}):(!a||n.desde>s+1.5)&&sn(n,"encerrar",{escala:2.2,fade:.12}):n.estado==="segurar"&&Fi(n)?sn(n,"encerrar",{escala:2.2,fade:.1}):n.estado==="encerrar"&&Fi(n)&&sn(n,"parado",{fade:.2})}n.mixer.update(t),e.updateMatrixWorld(!0),n.relogio+=t;const o=e.worldToLocal(n.maoE.getWorldPosition(_i)),l=e.worldToLocal(n.maoD.getWorldPosition(Xc)),c=$c.copy(o).lerp(l,.5).add(Tc.set(0,0,.16)),u=n.estado==="onda"?n.atual.time/n.atual.getClip().duration:-1,h=u>=0?u<.5?.4+u*2.4:Math.max(0,1.6-u*2):n.estado==="segurar"?1:n.estado==="preparar"?.3+.7*Math.min(1,n.atual.time/n.atual.getClip().duration):0;n.forca+=(h-n.forca)*Math.min(1,t*10),(i||u>=.5&&!n.soltouOnda)&&(n.pulso=u>=.5?2.5:1),n.soltouOnda=u>=.5?!0:u<0?!1:n.soltouOnda,n.pulso=Math.max(0,n.pulso-t*5);const d=1+Math.sin(n.relogio*23)*.06+Math.sin(n.relogio*37)*.04,f=(.1+n.forca*.22+n.pulso*.2)*d;n.aura.position.copy(c),n.aura.scale.setScalar(f*2.2),n.nucleo.position.copy(c),n.nucleo.scale.setScalar(f*.9),n.aura.material.opacity=.25+n.forca*.6,n.nucleo.material.opacity=.2+n.forca*.8,n.fagulhas.forEach((g,x)=>{const m=n.relogio*(3+x*.4)+x*1.05,p=.1+n.forca*.12+n.pulso*.1;g.position.copy(c).add(Tc.set(Math.cos(m)*p,Math.sin(m*1.3+x)*p*.7,Math.sin(m)*p)),g.scale.setScalar(.035+n.forca*.03),g.material.opacity=n.forca*.9}),[o,l].forEach((g,x)=>{const m=n.fiapos[x];m.position.copy(g),m.scale.setScalar(.12+Math.sin(n.relogio*4+x*2)*.03),m.material.opacity=.65*(1-n.forca)}),e.localToWorld(n.ponta.copy(c))}const it=1/20;let Jf=7;const Ho=()=>(Jf=Jf*16807%2147483647)/2147483647;function cE(n){const e=new zb({antialias:!0});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.shadowMap.enabled=!0,e.shadowMap.type=Bp,e.outputColorSpace=Bt,e.toneMapping=mh,e.toneMappingExposure=1.05,n.prepend(e.domElement);const t=new Td,i={w:1125,h:2e3,cx:564,cy:853,raioPx:501,inclinacao:Math.asin(300/501)},s=new Map,a=(Q,ye)=>{if(s.has(Q)){const S=s.get(Q);return S.image?ye==null||ye(S):S.userData.esperando.push(ye),S}const Ce=new Bs().load(`/bastiao/cenario/${Q}`,()=>{for(const S of Ce.userData.esperando)S==null||S(Ce);Ce.userData.esperando=[]});return Ce.colorSpace=Bt,Ce.userData.esperando=[ye],s.set(Q,Ce),Ce},r=new yi({uniforms:{mapa:{value:null},antes:{value:null},mistura:{value:1},rep:{value:new pe(1,1)},off:{value:new pe},tempo:{value:0},px:{value:new pe(1/i.w,1/i.h)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      uniform sampler2D mapa, antes; uniform vec2 rep, off, px; uniform float tempo, mistura; varying vec2 vUv;
      float verde(vec3 c) { return smoothstep(0.015, 0.09, c.g - max(c.r, c.b)); }
      vec3 pintura(sampler2D m, vec2 uv, vec2 d, float faixa) {
        vec3 c0 = texture2D(m, uv).rgb;
        float g = verde(c0);
        vec3 c1 = texture2D(m, uv + d * g).rgb;
        return mix(c0, c1, g * verde(c1)) * (1.0 + 0.1 * faixa * g);
      }
      void main() {
        vec2 uv = vUv * rep + off;
        vec2 q = uv * vec2(${i.w}.0, ${i.h}.0); // em px da pintura
        float rajada = 0.8 + 0.2 * sin(tempo * 0.6 + q.x * 0.004 - q.y * 0.002); // vento o tempo todo, com rajadas
        float onda = sin(q.x * 0.045 + q.y * 0.03 - tempo * 2.6) * 0.5 + sin(q.x * 0.11 - q.y * 0.05 - tempo * 4.2) * 0.3 + sin(q.x * 0.27 + q.y * 0.19 - tempo * 7.0) * 0.2;
        vec2 d = vec2(onda * 3.6, onda * 1.0) * rajada * px; // até ~4 px da pintura
        float faixa = smoothstep(0.6, 1.0, sin(q.x * 0.012 + q.y * 0.006 - tempo * 1.4)) * rajada; // brilho do vento na grama
        vec3 c = pintura(mapa, uv, d, faixa);
        if (mistura < 1.0) c = mix(pintura(antes, uv, d, faixa), c, mistura);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1}),o=new Td,l=new Yr(-1,1,1,-1,0,1),c=new Ge(new wn(2,2),r);c.frustumCulled=!1,o.add(c),e.autoClear=!1;const u=new Yr(-1,1,1,-1,.1,400),h=new O(0,Math.sin(i.inclinacao),Math.cos(i.inclinacao));t.add(new Sx("#c9d2de","#4b4438",1.9));const d=new Ju("#ffdcae",2.4);d.position.set(-12,16,1),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:50}),d.shadow.bias=-8e-4,t.add(d);const f=new Ju("#9fb0c8",.9);f.position.set(8,6,14),t.add(f);const g=new Ge(new wn(60,60).rotateX(-Math.PI/2),new ex({opacity:.32,depthWrite:!1}));g.position.y=.31,g.receiveShadow=!0,g.renderOrder=-1,t.add(g);const x=$b(t,{fachos:!1}),m=Wb(t),p={w:1024,h:848,ancora:[510,612],larguraMundo:8.72},v=p.larguraMundo/p.w,y=new O(0,Math.cos(i.inclinacao),-Math.sin(i.inclinacao)),M=new O(1,0,0),w=.31,E=(Q,ye,Ce=0)=>new O(0,w,0).addScaledVector(M,(Q-p.ancora[0])*v).addScaledVector(y,(p.ancora[1]-ye)*v).addScaledVector(h,Ce),_=[["castelo-nivel1","castelo-frente-nivel1"],["castelo-cartoon","castelo-frente-cartoon"],["castelo-nivel3","castelo-frente-nivel3"],["castelo-nivel4","castelo-frente-nivel4"]],b=Q=>{const ye=new Bs().load(`/bastiao/cenario/${Q}.webp`);return ye.colorSpace=Bt,ye.anisotropy=4,ye},C=Object.fromEntries(_.map(([Q,ye],Ce)=>[Ce,[b(Q),b(ye)]])),A=Q=>C[Q]??(C[Q]=[b(`castelo-${Q}`),b(`castelo-frente-${Q}`)]),P=C[0][0],N=new Ge(new wn(p.w*v,p.h*v),new At({map:P,alphaTest:.08,transparent:!0,toneMapped:!1}));N.position.copy(E(p.w/2,p.h/2)),N.lookAt(N.position.clone().add(h)),t.add(N);const R=C[0][1],z=new Ge(N.geometry,new At({map:R,alphaTest:.5,depthWrite:!1,toneMapped:!1}));z.position.copy(N.position).addScaledVector(h,3.5),z.quaternion.copy(N.quaternion),z.renderOrder=3,t.add(z);const W=[.47,.32],q={x0:-7,z0:-9,lado:20,n:320},V=document.createElement("canvas");V.width=V.height=q.n;const X=new Fa(V),B=new Ge(new wn(q.lado,q.lado).rotateX(-Math.PI/2),new At({color:"#1e1a2e",alphaMap:X,transparent:!0,opacity:.5,depthWrite:!1}));B.position.set(q.x0+q.lado/2,w+.01,q.z0+q.lado/2),B.renderOrder=-1.5,B.visible=!1,t.add(B);let K=null;function te(Q,ye){const[Ce,S]=W,U=256,$=Math.round(U*p.h/p.w),Y=document.createElement("canvas");Y.width=U,Y.height=$;const j=Y.getContext("2d",{willReadFrequently:!0});j.drawImage(Q,0,0,U,$);const Se=j.getImageData(0,0,U,$).data,Be=p.w/U,de=q.n,Ie=new Float32Array(de*de),Ye=de/q.lado,Qe=Math.cos(i.inclinacao),_t=Math.sin(i.inclinacao);for(let et=0;et<U;et++){let xt=-1;for(let ct=$-1;ct>=0;ct--)if(Se[(ct*U+et)*4+3]>120){xt=ct;break}if(xt<0)continue;const ze=(et+.5)*Be,Kt=(xt+.5)*Be,st=(ze-p.ancora[0])*v,tn=(Kt-p.ancora[1])*v/_t;for(let ct=0;ct<=xt;ct++){if(Se[(ct*U+et)*4+3]<=120)continue;const Ti=(Kt-(ct+.5)*Be)*v/Qe;for(let xn=0;xn<3;xn++){const Rn=Ti+xn/3*Be*v/Qe,vt=Math.floor((st+Rn*Ce-q.x0)*Ye),Ht=Math.floor((tn+Rn*S-q.z0)*Ye);vt>=0&&Ht>=0&&vt<de&&Ht<de&&(Ie[Ht*de+vt]=1)}}}const Ve=(et,xt)=>{const ze=new Float32Array(de*de);for(let st=0;st<de;st++){let tn=0;for(let ct=-xt;ct<de+xt;ct++)ct+xt<de&&(tn+=et[st*de+ct+xt]??0),ct-xt-1>=0&&(tn-=et[st*de+ct-xt-1]),ct>=0&&ct<de&&(ze[st*de+ct]=tn/(2*xt+1))}const Kt=new Float32Array(de*de);for(let st=0;st<de;st++){let tn=0;for(let ct=-xt;ct<de+xt;ct++)ct+xt<de&&(tn+=ze[(ct+xt)*de+st]),ct-xt-1>=0&&(tn-=ze[(ct-xt-1)*de+st]),ct>=0&&ct<de&&(Kt[ct*de+st]=tn/(2*xt+1))}return Kt};let ot=Ve(Ie,2);for(let et=0;et<ot.length;et++)ot[et]=Math.min(1,ot[et]*2.2);ot=Ve(ot,3);const Ft=V.getContext("2d"),Rt=Ft.createImageData(de,de);for(let et=0;et<de*de;et++){const xt=Math.round(Math.min(1,ot[et])*255);Rt.data[et*4]=Rt.data[et*4+1]=Rt.data[et*4+2]=xt,Rt.data[et*4+3]=255}Ft.putImageData(Rt,0,0),X.needsUpdate=!0,B.visible=!0,K=ye}let oe=0,_e=null;const J=N.position.clone(),ve=z.position.clone();function De(Q){oe=Q,N.material.map=A(Q)[0],z.material.map=A(Q)[1],N.material.needsUpdate=!0,z.material.needsUpdate=!0}function Ke(Q,ye){if(!ye){_e=null,De(Q);return}A(Q),_e={de:performance.now(),para:Q}}const Re=[{x:99,y:371,w:102,h:270,ax:0,pe:[150,590]},{x:704,y:258,w:107,h:253,ax:102,pe:[757,485]},{x:70,y:1052,w:171,h:251,ax:209,pe:[145,1250]},{x:753,y:994,w:147,h:317,ax:380,pe:[828,1250]}],$e={w:527,h:317},bt=Uf/i.raioPx,qe=(Q,ye,Ce)=>new O(0,w,0).addScaledVector(M,(Q-i.cx)*bt).addScaledVector(y,(i.cy-ye)*bt).addScaledVector(h,Ce),lt=new yi({uniforms:{mapa:{value:null},antes:{value:null},mistura:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform sampler2D mapa, antes; uniform float mistura; varying vec2 vUv;
      void main() {
        vec4 c = texture2D(mapa, vUv);
        if (mistura < 1.0) c = mix(texture2D(antes, vUv), c, mistura);
        if (c.a < 0.5) discard;
        gl_FragColor = vec4(c.rgb, 1.0);
        #include <colorspace_fragment>
      }`,transparent:!0});for(const Q of Re){const ye=new wn(Q.w*bt,Q.h*bt),Ce=ye.attributes.uv;for(let $=0;$<Ce.count;$++)Ce.setXY($,(Q.ax+Ce.getX($)*Q.w)/$e.w,1-(1-Ce.getY($))*Q.h/$e.h);const S=-((i.cy-Q.pe[1])*bt*y.y)/h.y,U=new Ge(ye,lt);U.position.copy(qe(Q.x+Q.w/2,Q.y+Q.h/2,S)),U.lookAt(U.position.clone().add(h)),t.add(U)}let pt=null,ae=null;function be(Q,ye){if(Q===pt)return;pt=Q;let Ce=2;const S=()=>{if(--Ce||pt!==Q)return;const U=[a(`arena-${Q}.jpg`),a(`estatuas-${Q}.webp`)];[r,lt].forEach(($,Y)=>{const j=$.uniforms;j.antes.value=j.mapa.value,j.mapa.value=U[Y],j.mistura.value=ye&&j.antes.value?0:1}),ae=ye&&r.uniforms.antes.value?performance.now():null};a(`arena-${Q}.jpg`,S),a(`estatuas-${Q}.webp`,S)}const xe=[[866,300],[157,300],[512,462],[522,115]];as.length=xe.length;const we=(xe[0][0]-p.ancora[0])*v*20;[[we,0],[-we,0],[0,we],[0,0]].forEach((Q,ye)=>{vr[ye]=Q});const L=xe.map(([Q,ye],Ce)=>{const S=E(Q,ye,.6);return as[Ce]=[S.x*20,S.z*20],{malha:null,id:null,pes:S,alvo:null,disparo:-9,intervalo:1.2,altura:S.y+1,fase:Ce*1.37}});function G(Q){Q.forEach((ye,Ce)=>{const S=L[Ce];if(S.id===ye)return;if(S.malha){t.remove(S.malha);const Y=S.malha.userData.nevoa;Y&&t.remove(Y.grupo)}tu[Ce]=null,S.id=ye,S.malha=null,S.alvo=null,S.disparo=-9;const U=KE.find(Y=>Y.nome===ye);if(!U)return;const $=z1(ye)?K1(ye,U):iT(U);$.userData.tresD?$.position.copy(S.pes).addScaledVector(h,1.4):($.position.copy(S.pes),$.lookAt(S.pes.clone().add(h))),t.add($),S.malha=$,ne(S,Ce)})}function k(Q){if(!Q.malha||!Q.alvo||Q.alvo.vida<=0||Q.malha.userData.tresD)return;const ye=Q.malha.userData,Ce=Q.alvo.x*it-Q.pes.x,S=performance.now(),U=ye.virado?Ce<.6:Ce<-.6;U!==ye.virado&&S-(ye.trocou??0)>700&&(ye.virado=U,ye.trocou=S)}function ne(Q,ye){if(!Q.malha)return;if(Q.malha.userData.tresD){const $=Q.malha.userData.pronto?Q.malha.userData.ponta:Q.malha.position;as[ye]=[$.x*20,$.z*20],Q.altura=$.y+(Q.malha.userData.pronto?0:.9);return}const{ponta:Ce,virado:S}=Q.malha.userData,U=Q.pes.clone().addScaledVector(M,S?-Ce.x:Ce.x).addScaledVector(y,Ce.y);as[ye]=[U.x*20,U.z*20],Q.altura=U.y}const ie=new Map,ce=new Map,D=new Map,We=new Map,Ue=new Map,ht=new Gn(.09,.09,.09),Ee=new At({color:"#ffe3a0",transparent:!0}),Vt=new At({color:"#ff9a3c",transparent:!0}),nt=new At({color:"#8fd61e",transparent:!0}),rt=new At({color:"#8a4fd6",transparent:!0}),I=new At({color:"#ff5a1e",transparent:!0}),T=Array.from({length:8},(Q,ye)=>{const Ce=ye/8*Math.PI*2;return new O(Math.cos(Ce),.6+ye%3*.35,Math.sin(Ce))}),ee=en.oleo.raio*it,fe=new Et;fe.visible=!1,t.add(fe);const he=new At({color:"#ff9a3c",transparent:!0,opacity:.8,side:$t}),Te=new Ge(new zi(ee-.12,ee,48),he);Te.rotation.x=-Math.PI/2,Te.position.y=.34,fe.add(Te);const Pe=new Wt({color:"#f0b04a",emissive:"#c8641e",emissiveIntensity:.6,roughness:.3,transparent:!0}),le=Array.from({length:36},()=>{const Q=Ho()*Math.PI*2,ye=4.6+Ho()*(ee-4.8),Ce=new Ge(new gi(.07+Ho()*.07,6,4),Pe);return Ce.position.set(Math.cos(Q)*ye,.34,Math.sin(Q)*ye),Ce.userData.f=Ho(),fe.add(Ce),Ce}),ue=vr.map(([Q,ye])=>{const Ce=new Et;return Ce.position.set(Q*it,.335,ye*it),t.add(Ce),Ce}),Ae=new Et,He=new At({color:"#e8c76a",transparent:!0,opacity:.32,depthWrite:!1,side:$t});let H=0,re=0;function ge(Q){for(const S of Ae.children)S.geometry.dispose();Ae.clear();const ye=72,Ce=.07;for(let S=0;S<ye;S++){const U=new Ge(new zi(Q-Ce,Q,3,1,S/ye*Math.PI*2,Math.PI*2/ye*.55),He);U.rotation.x=-Math.PI/2,U.renderOrder=1,Ae.add(U)}for(const S of ue){S.clear();for(const U of Ae.children)S.add(U.clone())}}const Me=new Ge(new kc(5.6,.1,6,56),new Wt({color:"#e2b13c",emissive:"#e2b13c",emissiveIntensity:1.2}));Me.rotation.x=Math.PI/2,Me.position.y=.5,Me.visible=!1,t.add(Me);const Le=_E(t),Oe=TE(t),je=new Map,me=new Map,dt=new Map,Xe=new Set,Ne=new Map,mt=new O,kt=document.createElement("div");kt.className="camada-3d",n.append(kt);const ln=document.createElement("div");ln.className="torre-vida",ln.innerHTML="<i></i><span></span>",kt.append(ln);const $a=ln.firstChild,Vs=ln.lastChild;let qa=1;const Gs=new O,Ws=(Q,ye,Ce,S,U)=>(Gs.set(Q,ye,Ce).project(u),[(Gs.x*.5+.5)*S,(-Gs.y*.5+.5)*U]),Pt={zoom:1,px:0,py:0},Ya=2.6;function _s(){const{clientWidth:Q,clientHeight:ye}=n;if(!Q||!ye)return;e.setSize(Q,ye,!1);const Ce=.6,S=1.12*Pt.zoom,U=Math.max(Q/i.w,Ce*ye/i.cy,(1-Ce)*ye/(i.h-i.cy))*S;Pt.zoom===1?(Pt.px=0,Pt.py=0):(Pt.px=Math.min(i.cx*U-Q/2,Math.max(Q-(i.w-i.cx)*U-Q/2,Pt.px)),Pt.py=Math.min(i.cy*U-Ce*ye,Math.max(ye-(i.h-i.cy)*U-Ce*ye,Pt.py)));const $=Q/2+Pt.px,Y=Ce*ye+Pt.py,j=$-i.cx*U,Se=Y-i.cy*U,Be=i.w*U,de=i.h*U;r.uniforms.rep.value.set(Q/Be,ye/de),r.uniforms.off.value.set(-j/Be,1-(ye-Se)/de);const Ie=i.raioPx*U/Uf;Object.assign(u,{left:-$/Ie,right:(Q-$)/Ie,top:Y/Ie,bottom:-(ye-Y)/Ie}),u.position.copy(h).multiplyScalar(60).add(new O(0,.31,0)),u.lookAt(0,.31,0),u.updateProjectionMatrix()}new ResizeObserver(_s).observe(n),_s(),n.style.touchAction="none";const un=new Map;let ai=null,Ka=0;const Xs=Q=>{const ye=n.getBoundingClientRect();return[Q.clientX-ye.left,Q.clientY-ye.top]};function Ei(Q,ye,Ce){Q=Math.min(Ya,Math.max(1,Q));const{clientWidth:S,clientHeight:U}=n,$=Q/Pt.zoom,Y=S/2+Pt.px,j=.6*U+Pt.py;Pt.px=ye-(ye-Y)*$-S/2,Pt.py=Ce-(Ce-j)*$-.6*U,Pt.zoom=Q,Q===1&&(Pt.px=0,Pt.py=0),_s()}const Yc=Q=>Q.target.closest("button, a, .habilidades");n.addEventListener("touchstart",Q=>{if(!Yc(Q)){for(const ye of Q.changedTouches)un.set(ye.identifier,Xs(ye));if(un.size===2){const[ye,Ce]=[...un.values()];ai={d:Math.hypot(ye[0]-Ce[0],ye[1]-Ce[1])||1,zoom:Pt.zoom}}un.size===1&&Q.timeStamp-Ka<300&&Ei(1,0,0),un.size===1&&(Ka=Q.timeStamp)}},{passive:!0}),n.addEventListener("touchmove",Q=>{if(!un.size)return;Q.preventDefault();const ye=new Map(un);for(const Ce of Q.changedTouches)un.has(Ce.identifier)&&un.set(Ce.identifier,Xs(Ce));if(un.size>=2&&ai){const[Ce,S]=[...un.values()];Ei(ai.zoom*(Math.hypot(Ce[0]-S[0],Ce[1]-S[1])/ai.d),(Ce[0]+S[0])/2,(Ce[1]+S[1])/2)}else if(un.size===1&&Pt.zoom>1){const[Ce,S]=[...un.entries()][0],U=ye.get(Ce);Pt.px+=S[0]-U[0],Pt.py+=S[1]-U[1],_s()}},{passive:!1});const Ja=Q=>{for(const ye of Q.changedTouches)un.delete(ye.identifier);un.size<2&&(ai=null)};n.addEventListener("touchend",Ja),n.addEventListener("touchcancel",Ja),n.addEventListener("wheel",Q=>{if(!Q.ctrlKey)return;Q.preventDefault();const[ye,Ce]=Xs(Q);Ei(Pt.zoom*Math.exp(-Q.deltaY*.01),ye,Ce)},{passive:!1});let $s=null;function Kc(Q,ye,Ce=0){var Ti,xn,Rn,vt,Ht,bn,Dt;const S=n.clientWidth,U=n.clientHeight,$=Q.tempo+Ce/60,Y=$s==null?1/60:Math.min(1/20,Math.max(0,$-$s));$s=$;const j=F=>F.px==null?F.x:F.px+(F.x-F.px)*Ce,Se=F=>F.py==null?F.y:F.py+(F.y-F.py)*Ce,Be=new Set(Q.inimigos);for(const[F,Z]of je)Be.has(F)||(t.remove(Z),je.delete(F),Z.userData.barra.remove(),(Ti=Z.userData.labaredas)==null||Ti.remover(),(xn=Z.userData.podridao)==null||xn.remover());for(const F of Q.inimigos){let Z=je.get(F);if(!Z){Z=Kf(F.chefe?"chefe":"capanga"),t.add(Z),je.set(F,Z);const It=document.createElement("div");It.className=F.chefe?"inimigo-vida is-chefe":"inimigo-vida",It.innerHTML="<span></span>",kt.append(It),Z.userData.barra=It}const gt=Math.hypot(F.x,F.y)>rc(F)+1;if(Z.rotation.y=Math.atan2(-F.x,-F.y),Z.userData.m){Z.position.set(j(F)*it,.31,Se(F)*it);const It=F.gelo&&F.gelo.ate>Q.tempo?F.gelo:null,Qt=F.podre&&F.podre.ate>Q.tempo?F.podre:null;rE(Z,It?Math.max(0,Math.min(1,(It.ate-$)*2)):0,Qt?Math.max(0,Math.min(1,(Qt.ate-$)*2)):0),Qt&&!Z.userData.podridao&&(Z.userData.podridao=Xl(F.chefe?.5:.26,5),Z.add(Z.userData.podridao.grupo)),Z.userData.podridao&&(Z.userData.podridao.grupo.visible=!!Qt,Qt&&Z.userData.podridao.atualizar($,Math.max(0,Math.min(1,(Qt.ate-$)*2))));const hn=F.fogo&&F.fogo.ate>Q.tempo;hn&&!Z.userData.labaredas&&(Z.userData.labaredas=jf(F.chefe?.55:.32,!0),Z.add(Z.userData.labaredas.grupo)),Z.userData.labaredas&&(Z.userData.labaredas.grupo.visible=!!hn,hn&&Z.userData.labaredas.atualizar($,1,Math.min(1,F.fogo.ate-Q.tempo)));const Jt=F.preso&&F.preso.ate>Q.tempo,Cn=F.luta&&F.luta.ate>Q.tempo&&!Jt?F.luta:null;if(Cn&&!F.chefe){Z.rotation.y=Math.atan2(Cn.com.x-F.x,Cn.com.y-F.y),Hl(Z,Y,!1,0,$/1.2%1);continue}Hl(Z,Y,gt,Jt?0:F.velocidade*it*(It?It.lento:1),1-F.golpe/(F.chefe?1.6:1.2));continue}Z.position.set(j(F)*it,.3+(gt?Math.abs(Math.sin($*9+Z.userData.fase))*.08:0),Se(F)*it);const Ot=Z.userData.corpo;Ot.rotation.x=gt?0:Math.max(0,Math.sin(Q.tempo*8+Z.userData.fase))*-.35}const de=()=>{for(const[F,Z]of je){const gt=Z.userData.barra,[Ot,It]=Ws(Z.position.x,Z.position.y+(F.chefe?2.6:1.35),Z.position.z,S,U);gt.style.transform=`translate(${Ot}px, ${It}px) translate(-50%, -100%)`,gt.firstChild.style.width=`${Math.max(0,F.vida/F.vidaMax)*100}%`}},Ie=new Set(Q.flechas);for(const[F,Z]of me)Ie.has(F)||(me.delete(F),Xe.add(Z));for(const F of Xe)F.atualizar(null,$,!1)||(F.remover(),Xe.delete(F));for(const F of Q.flechas){let Z=me.get(F);if(!Z){const hn=F.arqueiro??0,Jt=(Rn=L[hn])!=null&&Rn.malha?L[hn]:null;Jt&&(Jt.disparo>0&&(Jt.intervalo=Math.min(3,Math.max(.25,Q.tempo-Jt.disparo))),Jt.alvo=F.alvo,Jt.disparo=Q.tempo,k(Jt),ne(Jt,hn),[F.x,F.y]=as[hn],F.px=F.x,F.py=F.y),F.inicio=Math.hypot(F.alvo.x-F.x,F.alvo.y-F.y)||1,F.alturaInicio=Jt?Jt.altura:2;const Cn=Jt==null?void 0:Jt.malha.userData.heroi;F.arco=(Cn==null?void 0:Cn.arco)??1.2,Z=YE(t,(Cn==null?void 0:Cn.projetil)??"flecha",(Cn==null?void 0:Cn.cor)??"#ffd27a",F.critico,h,y),me.set(F,Z)}const gt=j(F),Ot=Se(F),It=Math.min(1,Math.hypot(F.alvo.x-gt,F.alvo.y-Ot)/F.inicio),Qt=1-It;mt.set(gt*it,F.alturaInicio+(.9-F.alturaInicio)*Qt+Math.sin(Math.PI*Qt)*F.arco,Ot*it),Z.atualizar(mt,$,!0)}for(const[F,Z]of L.entries()){if(!Z.malha)continue;const gt=(vt=Q.feitico)==null?void 0:vt[F];gt&&gt.inicio!==Z.feiticoVisto&&(Z.feiticoVisto=gt.inicio,Z.alvo=gt.alvo,Z.malha.userData.lancar={preparo:gt.solta-gt.inicio});const Ot=Z.malha.userData,It=Ot.tipo==="gelo",Qt=It?(Ht=Q.jatos)==null?void 0:Ht[F]:null;Qt!=null&&Qt.ativo&&(Z.alvo=Qt.alvo),It&&(Ot.comprimento=oc(Q.save.niveis)*it);const hn=It?!!(Qt!=null&&Qt.ativo):Z.alvo&&Z.alvo.vida>0||Q.inimigos.length>0;if(k(Z),ne(Z,F),Z.malha.userData.tresD){const Jt=Z.alvo&&Z.alvo.vida>0?Z.alvo:null;J1(Z.malha,Y,Z.disparo,Z.intervalo,Jt?{x:j(Jt)*it,z:Se(Jt)*it}:null,hn,((Dt=(bn=Q.especiais)==null?void 0:bn[F])==null?void 0:Dt.inicio)!=null&&$-Q.especiais[F].inicio<1.5?Q.especiais[F].inicio:null),It&&(tu[F]=Ot.pronto&&Ot.jatoLigado?{x:Ot.ponta.x*20,y:Ot.ponta.z*20,dx:Ot.rumo.x,dy:Ot.rumo.z}:null)}else aT(Z.malha,$+Z.fase,Y,$-Z.disparo,Z.intervalo,hn)}const Ye=new Set(Q.chamas??[]);for(const[F,Z]of Ne)Ye.has(F)||(t.remove(Z.grupo),Z.remover(),Ne.delete(F));for(const F of Ye){let Z=Ne.get(F);Z||(Z=jf(F.raio*it),Z.grupo.position.set(F.x*it,.31,F.y*it),t.add(Z.grupo),Ne.set(F,Z)),Z.atualizar($,F.total-F.vida,F.vida)}const Qe=new Set(Q.sombras??[]);for(const[F,Z]of D)Qe.has(F)||(t.remove(Z.malha,Z.poca,Z.fumo.grupo),Z.poca.material.dispose(),Z.fumo.remover(),D.delete(F));for(const F of Qe){let Z=D.get(F);Z||(Z={malha:Kf("sombra"),poca:new Ge(qE,new At({color:"#12081f",transparent:!0,depthWrite:!1})),fumo:Xl(.3,5,$E)},t.add(Z.malha,Z.poca,Z.fumo.grupo),D.set(F,Z));const gt=j(F)*it,Ot=Se(F)*it,It=Math.min(1,Math.max(0,$-F.inicio)/F.w.surge),Qt=Math.min(1,Math.max(0,F.ate-$)/.5),hn=It*It*(3-2*It)*Qt;Z.malha.position.set(gt,.31,Ot),Z.malha.scale.set(.6+.4*hn,Math.max(.01,hn),.6+.4*hn),F.alvo?Z.guia=Math.atan2(F.alvo.x-F.x,F.alvo.y-F.y):Z.guia??(Z.guia=Math.atan2(F.x,F.y)),Z.malha.rotation.y=Z.guia;const Jt=!F.lutando&&F.alvo&&F.alvo.vida>0&&It===1;Hl(Z.malha,Y,!F.lutando,Jt?F.w.vel*it:0,1-F.golpe/F.w.golpe),Z.poca.position.set(gt,.325,Ot),Z.poca.scale.setScalar(.35+.3*(1-hn)),Z.poca.material.opacity=.45+.35*(1-hn),Z.fumo.grupo.position.set(gt,.31,Ot),Z.fumo.atualizar($,.45+.55*(1-hn))}const _t=new Set(Q.podres??[]);for(const[F,Z]of We)_t.has(F)||(t.remove(Z.grupo),Z.remover(),We.delete(F));for(const F of _t){let Z=We.get(F);Z||(Z=Xl(F.raio*it*.55,9),Z.grupo.position.set(F.x*it,.31,F.y*it),t.add(Z.grupo),We.set(F,Z));const gt=Math.min(1,Math.max(0,$-F.inicio)/1.2);Z.grupo.scale.setScalar(.35+.65*Math.sqrt(gt)),Z.atualizar($,(1-gt)*.9)}const Ve=new Set(Q.raizes??[]);for(const[F,Z]of ce)Ve.has(F)||(t.remove(Z.grupo),Z.remover(),ce.delete(F));for(const F of Ve){let Z=ce.get(F);Z||(Z=WE(F.chefe),t.add(Z.grupo),ce.set(F,Z)),F.alvo.vida>0&&(F.x=F.alvo.x,F.y=F.alvo.y),Z.grupo.position.set(F.x*it,.31,F.y*it);const gt=F.alvo.vida>0?F.ate:Math.min(F.ate,F.morte??(F.morte=$));Z.atualizar($-F.inicio,Math.max(0,$-gt))}const ot=new Set(Q.ondasEnergia??[]);for(const F of ot)if(!ie.has(F)){const Z=fE();t.add(Z.grupo),ie.set(F,{v:Z,r:F.raio*it,vel:F.vel*it})}for(const[F,Z]of ie)Z.r=ot.has(F)?(F.raio+F.vel*Ce/60)*it:Z.r+Z.vel*Y,Z.v.atualizar(Z.r)||(t.remove(Z.v.grupo),Z.v.remover(),ie.delete(F));const Ft=new Set(Q.faiscas);for(const[F,Z]of Ue)Ft.has(F)||(t.remove(Z),Ue.delete(F));for(const F of Q.faiscas){let Z=Ue.get(F);if(!Z){Z=new Et;for(let It=0;It<8;It++)Z.add(new Ge(ht,F.fogo?I:F.podre?nt:F.sombra?rt:F.critico?Vt:Ee));Z.position.set(F.x*it,1.1,F.y*it),t.add(Z),Ue.set(F,Z)}const gt=1-F.vida/.35,Ot=(F.critico?1.1:.6)*gt;Z.children.forEach((It,Qt)=>{It.position.copy(T[Qt]).multiplyScalar(Ot),It.position.y-=gt*gt*.5,It.scale.setScalar((F.critico?1.6:1)*(1-gt*.7))})}if(fe.visible=Q.efeitos.oleo>0,fe.visible){const F=Math.min(1,Q.efeitos.oleo*2);he.opacity=(.55+.25*Math.sin(Q.tempo*6))*F,Pe.opacity=F;for(const Z of le){const gt=(Q.tempo*1.4+Z.userData.f)%1;Z.scale.setScalar(Math.sin(gt*Math.PI)),Z.position.y=.34+gt*.25}}Me.visible=Q.efeitos.bencao>0;const Rt=oc(Q.save.niveis)*it;if(Math.abs(Rt-H)>1e-4&&(H&&(re=1),H=Rt,ge(Rt)),re=Math.max(0,re-Y*.8),ue.forEach((F,Z)=>{F.position.set(vr[Z][0]*it,.335,vr[Z][1]*it),F.rotation.y=$*.03,F.visible=!!Q.save.guarnicao[Z]}),He.opacity=.32+re*.5,Me.visible&&(Me.position.y=.5+Math.sin(Q.tempo*3)*.15),Le.atualizar(Q),Oe.atualizar(Q,$,Y),x.atualizar(Q.tempo),m.atualizar($),r.uniforms.tempo.value=$,ae!=null){const F=Math.min(1,(performance.now()-ae)/1500),Z=F*F*(3-2*F);r.uniforms.mistura.value=Z,lt.uniforms.mistura.value=Z,F>=1&&(ae=null)}if(e.clear(),e.render(o,l),e.render(t,u),de(),K!==oe){const F=A(oe)[0].image;F!=null&&F.width&&te(F,oe)}const et=Q.torre.acerto!=null?Math.max(0,1-(Q.tempo-Q.torre.acerto)/.35):0;if(_e){const F=(performance.now()-_e.de)/1400;F>=.5&&oe!==_e.para&&De(_e.para);const Z=F<.5?Math.sin(F*Math.PI):Math.max(0,1-(F-.5)*2),gt=F>.5&&F<1?1+Math.sin((F-.5)*2*Math.PI)*.06:1;N.material.color.setScalar(1+Z*1.6),z.material.color.copy(N.material.color);const Ot=E(...p.ancora);N.scale.setScalar(gt),z.scale.setScalar(gt),N.position.copy(Ot).addScaledVector(J.clone().sub(Ot),gt),z.position.copy(Ot).addScaledVector(ve.clone().sub(Ot),gt),N.userData.tinto=!0,F>=1&&(_e=null,N.scale.setScalar(1),z.scale.setScalar(1),N.position.copy(J),z.position.copy(ve))}else if(et>0||N.userData.tinto){const F=et*et;N.material.color.setRGB(1+F*.5,1-F*.55,1-F*.55),z.material.color.copy(N.material.color),N.userData.tinto=et>0}const[xt,ze]=Ws(0,.2,3.8,S,U);ln.style.transform=`translate(${xt}px, ${ze}px) translate(-50%, 0)`;const st=Q.torre.queda!=null&&Q.tempo-Q.torre.queda<1.3?0:Math.max(0,Math.min(1,Q.torre.vida/ye)),tn=st>qa+.2?"width .5s ease-out":null;Vs.style.transition=tn??"",Vs.style.width=`${st*100}%`,$a.style.transition=tn??(st>qa?"none":""),$a.style.width=`${st*100}%`,qa=st;const ct=new Set(Q.textos);for(const[F,Z]of dt)ct.has(F)||(Z.remove(),dt.delete(F));for(const F of Q.textos){let Z=dt.get(F);Z||(Z=document.createElement("span"),Z.className=F.onix?"flutua is-onix":F.ouro?"flutua is-ouro":F.torre?"flutua is-torre":F.gelo?"flutua is-gelo":F.fogo?"flutua is-fogo":F.raizes?"flutua is-raizes":F.podre?"flutua is-podre":F.raio?"flutua is-raio":F.critico?"flutua is-critico":"flutua",Z.textContent=F.texto,kt.append(Z),dt.set(F,Z));const[gt,Ot]=Ws(F.x*it,(F.torre?3.4:1.2)+(1-F.vida)*1.6,F.y*it,S,U);Z.style.transform=`translate(${gt}px, ${Ot}px) translate(-50%, -50%)`,Z.style.opacity=Math.min(1,F.vida*2)}}return{desenhar:Kc,definirGuarnicao:G,definirCastelo:Ke,definirFundo:be}}const lE=new Sn(.085,1,6).translate(0,.5,0),uE=new gi(.11,8,6),hE=(()=>{const n=new Hs(new Uint8Array([120,200,255]),3,1,ks);return n.minFilter=n.magFilter=Ut,n.needsUpdate=!0,n})(),Zf=new Bh({color:"#efe4c8",gradientMap:hE}),sc={fica:1.4,afunda:3};let Vl=null;function dE(){if(Vl)return Vl;let n=9;const e=()=>(n=n*16807%2147483647)/2147483647,t=[],i=Ns*it,s=Pr+.3,a=Math.round(Math.PI*(i*i-s*s)/(.55*.6)),r=[e()*6.28,e()*6.28,e()*6.28],o=l=>.45*Math.sin(3*l+r[0])+.3*Math.sin(5*l+r[1])+.2*Math.sin(11*l+r[2]);for(let l=0;l<a;l++){const c=e()*Math.PI*2,u=Math.sqrt(s*s+e()*(i*i-s*s)),h=Math.cos(c)*u,d=Math.sin(c)*u;if(d<-1.5)continue;const f=e()<.08;t.push({x:h,z:d,r:u,h:f?1.05+e()*.4:.35+e()*.65,incl:.1+e()*.5,giro:Math.atan2(h,d)+(e()-.5)*1.2,atraso:Math.max(Pr-u,o(c)+e()*e()*1.6),brota:.25+e()*.5,dura:.6+e()*.9})}return t.fim=Math.max(...t.map(l=>l.r+l.atraso+sc.afunda*l.dura)),Vl=t}function fE(){const n=dE(),e=n.length,t=new Et;t.position.y=.31;const i=new Hr(lE,Zf,e),s=new Hr(uE,Zf,e);for(const h of[i,s])h.frustumCulled=!1,h.castShadow=!0,t.add(h);const a=new ft,r=new O,o=new O,l=new _n,c=new Ki(0,0,0,"YXZ"),u=new ft().makeScale(0,0,0);return{grupo:t,atualizar(h){return n.forEach((d,f)=>{const g=h-d.r-d.atraso;if(g<=0||g>=sc.afunda*d.dura){i.setMatrixAt(f,u),s.setMatrixAt(f,u);return}let x;if(g<d.brota){const p=g/d.brota-1;x=1+2.7*p**3+1.7*p**2}else x=1-Ds.smoothstep(g,Math.max(d.brota,sc.fica*d.dura),sc.afunda*d.dura);const m=Math.min(1,x*3);c.set(Math.cos(d.giro)*d.incl,d.giro*0,-Math.sin(d.giro)*d.incl),l.setFromEuler(c),r.set(d.x,0,d.z),i.setMatrixAt(f,a.compose(r,l,o.set(m,Math.max(.001,d.h*x),m))),s.setMatrixAt(f,a.compose(r,l,o.set(d.h*.9*m,d.h*.9*Math.max(.001,x),d.h*.9*m)))}),i.instanceMatrix.needsUpdate=!0,s.instanceMatrix.needsUpdate=!0,h<n.fim+.2},remover(){i.dispose(),s.dispose()}}}const Pr=3.8;(()=>{const n=new Hs(new Uint8Array([85,165,255]),3,1,ks);return n.minFilter=n.magFilter=Ut,n.needsUpdate=!0,n})();["#ff5a4a","#e8403a","#c92f32","#ff7a5c","#d8383a"].map(n=>new ke(n));const Gl=new Map,Wl=(n,e={})=>{const t=n+JSON.stringify(e);return Gl.has(t)||Gl.set(t,new Wt({color:n,flatShading:!0,roughness:1,metalness:0,...e})),Gl.get(t)},pE=`
uniform vec2 centro; varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vec2 escala = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
  mv.xy += (position.xy - (centro - vec2(0.5))) * escala;
  gl_Position = projectionMatrix * mv;
}`,mE=`
uniform float uTempo, uSemente, uForca; varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ruido(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * ruido(p); p *= 2.03; a *= 0.5; } return v; }
void main() {
  vec2 uv = vUv; float t = uTempo * 1.7 + uSemente * 13.0;
  float n = fbm(vec2(uv.x * 3.0 + uSemente, uv.y * 2.4 - t));
  float n2 = fbm(vec2(uv.x * 6.0 - uSemente, uv.y * 4.5 - t * 1.6));
  // Língua de fogo: larga embaixo, fina em cima, torta pelo ruído; a ponta se quebra em pedaços
  float largura = mix(0.40, 0.03, pow(uv.y, 0.8));
  float dx = abs(uv.x - 0.5 + (n - 0.5) * 0.35 * uv.y);
  float corpo = 1.0 - smoothstep(largura * 0.35, largura, dx);
  float topo = 1.0 - smoothstep(0.35, 0.95, uv.y * (1.25 - uForca * 0.35) + (n2 - 0.5) * 0.55);
  float chama = corpo * topo * smoothstep(0.0, 0.05, uv.y) * uForca;
  float calor = chama * (1.35 - uv.y) * (0.75 + n2 * 0.5);
  vec3 c = mix(vec3(0.55, 0.04, 0.0), vec3(1.0, 0.38, 0.04), smoothstep(0.05, 0.45, calor));
  c = mix(c, vec3(1.0, 0.82, 0.38), smoothstep(0.45, 0.8, calor));
  c = mix(c, vec3(1.0, 0.97, 0.85), smoothstep(0.85, 1.1, calor));
  gl_FragColor = vec4(c * chama * 1.5, chama);
}`;let hr=null;function gE(){if(hr)return hr;const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(18,10,6,0.85)"),t.addColorStop(.5,"rgba(30,18,10,0.5)"),t.addColorStop(1,"rgba(30,18,10,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),hr=new Fa(n),hr.colorSpace=Bt,hr}function _E(n){const s=(P,N)=>new At({color:P,transparent:!0,opacity:N,blending:dn,depthWrite:!1,side:$t}),a=s("#ff6a1a",.85),r=s("#ffd27a",.95),o=new ei(.035,.035,1.3,5),l=new Sn(.08,.22,4),c=new Gn(.02,.22,.14),u=new Sn(.16,1.4,6,1,!0);u.translate(0,.7,0);const h=new Sn(.08,.8,6,1,!0);h.translate(0,.4,0);const d=new wn(1,1).rotateX(-Math.PI/2),f=new wn(1,1),g=Wl("#7a5536"),x=Wl("#cfd6de"),m=Wl("#d94a3a"),p=new O(-.28,1,-.42).normalize(),v=new O(0,1,0),y=P=>{const N=new Ge(f,new yi({vertexShader:pE,fragmentShader:mE,transparent:!0,depthWrite:!1,blending:dn,uniforms:{centro:{value:new pe(.5,.04)},uTempo:{value:0},uSemente:{value:P},uForca:{value:0}}}));return N.frustumCulled=!1,N.renderOrder=6,N.visible=!1,n.add(N),N},M=(P,N,R,z)=>{const W=new mi(new Mi({map:P,color:N,transparent:!0,depthWrite:!1,blending:R?dn:Vi,toneMapped:!1}));return W.renderOrder=z,W.visible=!1,n.add(W),W},w=(P,N,R,z)=>{const W=new Ge(d,new At({map:P,color:N,transparent:!0,depthWrite:!1,blending:R?dn:Vi,toneMapped:!1}));return W.renderOrder=z,W.visible=!1,n.add(W),W},E=Array.from({length:26},(P,N)=>{const R=new Et,z=new Et;z.add(new Ge(o,g));const W=new Ge(l,x);W.position.y=-.75,W.rotation.x=Math.PI,z.add(W);for(let J=0;J<3;J++){const ve=new Ge(c,m);ve.position.y=.55,ve.rotation.y=J/3*Math.PI*2,ve.position.x=Math.cos(ve.rotation.y)*.05,z.add(ve)}const q=new Et;q.position.y=-.55;const V=new Ge(u,a);q.add(V);const X=new Ge(h,r);q.add(X),z.add(q),R.add(z),R.visible=!1,n.add(R);const B=w(gE(),"#ffffff",!1,1),K=w(Xi(),"#ff7a22",!0,2),te=[0,1,2].map(J=>y(N*3.7+J*1.3)),oe=Array.from({length:9},()=>M(Xi(),"#ffb347",!0,7)),_e=Array.from({length:3},()=>M(Xi(),"#2a221c",!1,5));return{grupo:R,corpo:z,fogo:q,fi:X,marca:B,brilho:K,chamas:te,brasas:oe,fumaca:_e,alvo:new O,atraso:0,giro:0,lados:[[0,0,1],[-.22,.08,.7],[.2,-.06,.62]].map(([J,ve,De])=>({x:J+(Math.random()-.5)*.08,z:ve,s:De})),faiscas:oe.map(()=>({nasce:Math.random(),x:0,z:0,vx:0,vz:0,sobe:0}))}});let _=0,b=-99;const C=new O,A=P=>{P.grupo.visible=P.marca.visible=P.brilho.visible=!1;for(const N of[...P.chamas,...P.brasas,...P.fumaca])N.visible=!1};return{atualizar(P){P.efeitos.chuva>_+.5&&(b=P.tempo,E.forEach((R,z)=>{const W=P.inimigos.length&&z%2===0?P.inimigos[z/2%P.inimigos.length|0]:null;if(W)R.alvo.set(W.x*it+(Math.random()-.5)*.8,.32,W.y*it+(Math.random()-.5)*.8);else{const q=Math.random()*Math.PI*2,V=3+Math.random()*7.5;R.alvo.set(Math.cos(q)*V,.32,Math.sin(q)*V)}R.atraso=z<4?Math.random()*.15:Math.random()*1.1,R.altura=9+Math.random()*3,R.giro=Math.random()*Math.PI*2,R.forca=.8+Math.random()*.4})),_=P.efeitos.chuva;const N=P.tempo-b;for(const R of E){const z=N-R.atraso;if(z<0||z>.55+2.4){A(R);continue}R.grupo.visible=!0;const W=.85+Math.sin(P.tempo*40+R.giro*7)*.15;if(R.grupo.quaternion.setFromUnitVectors(v,p),z<.55){const te=z/.55,oe=1-te*te*.35-te*.65;C.copy(R.alvo).addScaledVector(p,R.altura*oe),R.grupo.position.copy(C),R.corpo.position.y=0,R.fogo.visible=!0,R.fogo.scale.set(W,1+te*.6,W),R.marca.visible=R.brilho.visible=!1;for(const _e of[...R.chamas,...R.brasas,...R.fumaca])_e.visible=!1;continue}const q=z-.55,V=q/2.4;R.grupo.position.copy(R.alvo),R.corpo.position.y=.45,R.fogo.visible=!1;const X=Math.exp(-q*6)*.6,B=Math.min(1,q*8)*(1-ya((V-.55)/.45)),K=(B+X)*R.forca;R.chamas.forEach((te,oe)=>{const _e=R.lados[oe];te.visible=K>.02,te.position.set(R.alvo.x+_e.x,.33,R.alvo.z+_e.z);const J=(.9+X*1.2)*_e.s*(.92+Math.sin(P.tempo*9+oe*2+R.giro)*.08);te.scale.set(J*.62,J,1),te.material.uniforms.uTempo.value=P.tempo,te.material.uniforms.uForca.value=Math.min(1,K*(oe?.85:1))}),R.brilho.visible=!0,R.brilho.position.set(R.alvo.x,.335,R.alvo.z),R.brilho.scale.setScalar(1.6+X*2.5+Math.sin(P.tempo*13+R.giro)*.08),R.brilho.material.opacity=Math.min(1,K)*.75,R.marca.visible=!0,R.marca.position.set(R.alvo.x,.333,R.alvo.z),R.marca.scale.setScalar(1.1),R.marca.rotation.y=R.giro,R.marca.material.opacity=Math.min(1,q*6)*(1-ya((V-.7)/.3))*.8,R.brasas.forEach((te,oe)=>{const _e=R.faiscas[oe],J=(q*.9+_e.nasce)%1;(J<_e.ultima||_e.ultima==null)&&(_e.x=(Math.random()-.5)*.4,_e.z=(Math.random()-.5)*.3,_e.vx=(Math.random()-.5)*.5,_e.sobe=1.1+Math.random()*1.2),_e.ultima=J,te.visible=K>.1,te.position.set(R.alvo.x+_e.x+_e.vx*J+Math.sin(P.tempo*5+oe)*.06*J,.4+_e.sobe*J,R.alvo.z+_e.z),te.scale.setScalar(.09*(1-J)+.02),te.material.opacity=(1-J)*Math.min(1,K*1.5)}),R.fumaca.forEach((te,oe)=>{const _e=(q*.45+oe/3)%1;te.visible=!0,te.position.set(R.alvo.x+Math.sin(oe*2.1+R.giro)*.15+_e*.25,.9+_e*1.8,R.alvo.z),te.scale.setScalar(.4+_e*1.1),te.material.opacity=Math.sin(Math.PI*_e)*.35*Math.min(1,B+.2)*(1-V*.5)})}}}}const xE=.24,Ma=24;let dr=null,fr=null;function Xi(){if(dr)return dr;const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.65)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),dr=new Fa(n),dr.colorSpace=Bt,dr}function vE(){return fr||(fr=new Bs().load("/bastiao/arqueiros/caveira.webp"),fr.colorSpace=Bt,fr)}const Vo={proporcao:450/476,centro:[.55,.38],frente:Math.atan2(-.66,.75)},ME=new ei(.018,.018,.62,5).rotateX(Math.PI/2).translate(0,0,-.31),yE=new Sn(.05,.14,5).rotateX(Math.PI/2).translate(0,0,.05),SE=new Gn(.09,.012,.13).translate(0,0,-.56),bE=new At({color:"#8a6440",toneMapped:!1}),EE=new At({color:"#e9e2d2",toneMapped:!1});function pr(n,e,t,i,s=1){const a=new Float32Array(Ma*6),r=new Float32Array(Ma*8),o=[];for(let d=0;d<Ma-1;d++){const f=d*2;o.push(f,f+1,f+2,f+1,f+3,f+2)}const l=new zt;l.setAttribute("position",new Zt(a,3)),l.setAttribute("color",new Zt(r,4)),l.setIndex(o);const c=new Ge(l,new At({vertexColors:!0,transparent:!0,blending:t?dn:Vi,depthWrite:!1,side:$t,toneMapped:!1}));c.frustumCulled=!1;const u=new O,h=new O;return{malha:c,desenhar(d,f,g,x){const m=d.length;for(let p=0;p<Ma;p++){const v=d[Math.min(m-1,p)],y=m>1?Math.min(p,m-1)/(m-1):0,M=d[Math.min(m-1,p+1)],w=d[Math.min(m-1,Math.max(0,p-1))];u.subVectors(M.p,w.p),u.lengthSq()<1e-8&&u.set(1,0,0);const E=t?1:1+.35*Math.sin(x*18-p*.9);h.crossVectors(u,f).normalize().multiplyScalar((.015+e*y*y)*E),a.set([v.p.x+h.x,v.p.y+h.y,v.p.z+h.z,v.p.x-h.x,v.p.y-h.y,v.p.z-h.z],p*6);const _=p<m?Math.pow(y,1.6)*g*s:0,b=i*y*y,C=n.r+(1-n.r)*b,A=n.g+(1-n.g)*b,P=n.b+(1-n.b)*b;r.set([C,A,P,_,C,A,P,_],p*8)}l.attributes.position.needsUpdate=!0,l.attributes.color.needsUpdate=!0},remover(){l.dispose(),c.material.dispose()}}}function TE(n){const e=new O(0,1,0),t=new ei(1,1,1,5,1,!0),i=C=>new At({color:C,transparent:!0,blending:dn,depthWrite:!1,toneMapped:!1}),s=C=>{const A=new mi(new Mi({map:Xi(),color:C,blending:dn,transparent:!0,depthWrite:!1,toneMapped:!1}));return A.renderOrder=9,A},a=new Map,r=new Map,o=new Map,l=new Map;function c(C){const A=new Et,P=new Ge(new zi(.86,1,64).rotateX(-Math.PI/2),new At({color:"#ffe2b0",transparent:!0,depthWrite:!1,toneMapped:!1,side:$t})),N=new Ge(new zi(.55,.9,64).rotateX(-Math.PI/2),new At({color:"#b8875a",transparent:!0,depthWrite:!1,side:$t}));return P.position.y=.37,N.position.y=.35,P.renderOrder=N.renderOrder=8,A.add(N,P),A.position.set(C.x*it,0,C.y*it),n.add(A),{grupo:A,frente:P,poeira:N,remover(){n.remove(A);for(const R of[P,N])R.geometry.dispose(),R.material.dispose()}}}function u(C,A,P,N,R){const z=new O().subVectors(P,A),W=z.length(),q=new Ge(t,R);q.scale.set(N,W,N),q.position.copy(A).addScaledVector(z,.5),q.quaternion.setFromUnitVectors(e,z.normalize()),q.renderOrder=9,C.add(q)}const h=new zi(.82,1,40).rotateX(-Math.PI/2),d=new gs(1,24).rotateX(-Math.PI/2);function f(C,A,P,N,R,z){const q=[A.clone()];for(let V=1;V<12;V++){const X=A.clone().lerp(P,V/12);X.x+=(Math.random()-.5)*.42,X.z+=(Math.random()-.5)*.42,q.push(X)}q.push(P.clone());for(let V=0;V<q.length-1;V++)N.forEach(([X,B])=>u(C,q[V],q[V+1],B*R*(.75+.25*(V/12)),X));for(let V=0;V<z;V++){let X=q[2+Math.floor(Math.random()*7)].clone();const B=Math.random()*Math.PI*2,K=3+Math.floor(Math.random()*3);for(let te=0;te<K;te++){const oe=X.clone().add(new O(Math.cos(B)*(.35+Math.random()*.3),-.45-Math.random()*.5,Math.sin(B)*(.35+Math.random()*.3)));oe.y=Math.max(.5,oe.y),N.forEach(([_e,J])=>u(C,X,oe,J*R*.45*(1-te/(K+1)),_e)),X=oe}}}function g(C){const A=new Et,P=i("#ff9a1a"),N=i("#ffe066"),R=i("#fffbe6"),z=[[P,.22],[N,.1],[R,.04]],W=new O(C.x*it,.36,C.y*it),q=new O(W.x+(Math.random()-.5)*.6,17,W.z+(Math.random()-.5)*.6),V=new Et,X=new Et;f(V,q,W,z,1,3),f(X,q,W,z,.85,2),A.add(V,X);const B=s("#ffc94a");B.position.copy(q).lerp(W,.5),B.scale.set(2.2,17,1),A.add(B);const K=s("#fff0b8");K.position.copy(W),K.position.y=.6,A.add(K);const te=new Ge(h,new At({color:"#ffe39a",transparent:!0,depthWrite:!1,toneMapped:!1,side:$t}));te.position.copy(W),te.position.y=.37,te.renderOrder=8,A.add(te);const oe=new Ge(d,new At({color:"#141a2a",transparent:!0,depthWrite:!1}));oe.position.copy(W),oe.position.y=.345,oe.scale.setScalar(C.raio*it*.8),A.add(oe);const _e=Array.from({length:12},()=>{const J=s(Math.random()<.5?"#fffbe6":"#ffd24a");A.add(J);const ve=Math.random()*Math.PI*2,De=2+Math.random()*3;return{sp:J,vx:Math.cos(ve)*De,vz:Math.sin(ve)*De,vy:2+Math.random()*3}});return A.visible=!1,n.add(A),{grupo:A,a:V,b:X,coluna:B,clarao:K,anel:te,marca:oe,faiscas:_e,chao:W,mats:[P,N,R],remover(){n.remove(A);for(const J of[P,N,R])J.dispose();te.material.dispose(),oe.material.dispose(),A.traverse(J=>J.isSprite&&J.material.dispose())}}}const x=Ns*it,m=new Wt({color:"#dff4ff",emissive:"#4aa8ff",emissiveIntensity:.45,roughness:.1,metalness:.15,flatShading:!0,transparent:!0,opacity:.94}),p=new Sn(.32,1,6).translate(0,.5,0),v=[{altura:1.9,largura:1,ang:0,inclina:.08,d:0},{altura:.8,largura:.55,ang:2.1,inclina:.5,d:.32},{altura:.6,largura:.45,ang:4.2,inclina:.55,d:.3}],y=Array.from({length:3},()=>{const C=new Et;for(const A of v){const P=new Ge(p,m);P.position.set(Math.cos(A.ang)*A.d,0,Math.sin(A.ang)*A.d),P.rotation.set(Math.sin(A.ang)*A.inclina,0,-Math.cos(A.ang)*A.inclina),P.userData=A,P.castShadow=!0,C.add(P)}return C.visible=!1,n.add(C),{grupo:C,atraso:0}});let M=!1;function w(C){const A=C.inimigos.filter(N=>N.vida>0),P=[];y.forEach((N,R)=>{let z=0,W=0;for(let q=0;q<40;q++){if(A.length){const X=A[Math.floor(Math.random()*A.length)],B=Math.random()*Math.PI*2,K=Math.random()*1.6;z=X.x*it+Math.cos(B)*K,W=X.y*it+Math.sin(B)*K}else{const X=Math.random()*Math.PI*2,B=Pr+1+Math.sqrt(Math.random())*(x*.85-Pr-1);z=Math.cos(X)*B,W=Math.sin(X)*B}const V=Math.hypot(z,W);if(!(V<Pr+.6||V>x*.95)&&P.every(([X,B])=>Math.hypot(X-z,B-W)>(q<25?2.2:1.2)))break}P.push([z,W]),N.grupo.position.set(z,.3,W),N.grupo.rotation.y=Math.random()*Math.PI*2,N.atraso=R*.18})}function E(){const C=new Et,A=new Ge(new zc(.5,0),new Wt({color:"#4a2416",emissive:"#ff4a12",emissiveIntensity:.7,flatShading:!0})),P=s("#ff6a1e"),N=s("#ffe2a0");P.scale.setScalar(3),N.scale.setScalar(1.3);const R=Array.from({length:8},(z,W)=>{const q=s(W%2?"#ff3a12":"#ffa03a");return C.add(q),q});return C.add(A,P,N),n.add(C),{grupo:C,pedra:A,rastro:R,hist:[],remover(){n.remove(C),A.geometry.dispose(),A.material.dispose(),C.traverse(z=>z.isSprite&&z.material.dispose())}}}function _(C){const A=new Et,P=s("#ffb04a"),N=s("#ff3a12"),R=new Ge(new zi(.8,1,40).rotateX(-Math.PI/2),new At({color:"#ffd08a",transparent:!0,depthWrite:!1,toneMapped:!1,side:$t}));return R.position.y=.36,A.add(P,N,R),A.position.set(C.x*it,.4,C.y*it),n.add(A),{clarao:P,fogo:N,onda:R,remover(){n.remove(A),R.geometry.dispose(),R.material.dispose(),P.material.dispose(),N.material.dispose()}}}const b=new O;return{atualizar(C,A,P){const N=new Set(C.raios??[]);for(const[X,B]of a)N.has(X)||(B.remover(),a.delete(X));for(const X of N){let B=a.get(X);if(B||(B=g(X),a.set(X,B)),B.grupo.visible=X.bateu,!X.bateu)continue;const K=X.total-X.vida,te=Math.min(1,K/X.total),oe=K<.07?1:K<.13?.3:K<.2?1:Math.max(0,1-(K-.2)/.3)*(.7+.3*Math.sin(A*90));B.a.visible=K<.13,B.b.visible=K>=.13;for(const J of B.mats)J.opacity=.6*oe;B.coluna.material.opacity=.25*oe,B.clarao.scale.setScalar(4.5*(.6+oe*.6)),B.clarao.material.opacity=.7*Math.max(oe,1-te*1.6);const _e=X.raio*it;B.anel.scale.setScalar(Math.max(.01,_e*(.3+te*1.6))),B.anel.material.opacity=.9*(1-te),B.marca.material.opacity=.5*Math.min(1,K*10)*(1-te);for(const J of B.faiscas)J.sp.position.set(B.chao.x+J.vx*K,Math.max(.4,.5+J.vy*K-9*K*K),B.chao.z+J.vz*K),J.sp.scale.setScalar(.35*(1-te)),J.sp.material.opacity=1-te}const R=C.efeitos.nevasca??0,z=en.nevasca.duracao;R>0&&!M&&w(C),M=R>0;for(const X of y){const B=(z-R-X.atraso)/.25,K=B<=0?0:B<1?1-(1-B)**3*Math.cos(B*4):1,te=R>0?K*Math.min(1,R/.4):0;X.grupo.visible=te>.01;for(const oe of X.grupo.children)oe.scale.set(oe.userData.largura*Math.min(1,te*1.5),oe.userData.altura*te,oe.userData.largura*Math.min(1,te*1.5))}const W=new Set(C.meteoros??[]);for(const[X,B]of r)W.has(X)||(B.remover(),r.delete(X));for(const X of W){let B=r.get(X);B||(B=E(),r.set(X,B));const K=Math.min(1,1-X.cai/X.total),te=K*K;b.set(X.x*it+4*(1-te),.4+13*(1-te),X.y*it-7*(1-te)),B.pedra.position.copy(b),B.pedra.rotation.x+=P*6,B.pedra.rotation.y+=P*4,B.grupo.children.forEach(oe=>{oe.isSprite&&!B.rastro.includes(oe)&&oe.position.copy(b)}),B.hist.unshift(b.clone()),B.hist.length=Math.min(B.hist.length,16),B.rastro.forEach((oe,_e)=>{const J=B.hist[Math.min(B.hist.length-1,_e*2)];oe.position.copy(J),oe.scale.setScalar(2.2*(1-_e/9)),oe.material.opacity=.8*(1-_e/8)})}const q=new Set(C.ondasMeteoro??[]);for(const[X,B]of l)q.has(X)||(B.remover(),l.delete(X));for(const X of q){let B=l.get(X);B||(B=c(X),l.set(X,B));const K=Math.max(.01,X.r*it),te=Math.min(1,X.r/X.max),oe=1-te*te;B.frente.scale.setScalar(K),B.poeira.scale.setScalar(K),B.frente.material.opacity=.85*oe,B.poeira.material.opacity=.45*oe}const V=new Set(C.explosoes??[]);for(const[X,B]of o)V.has(X)||(B.remover(),o.delete(X));for(const X of V){let B=o.get(X);B||(B=_(X),o.set(X,B));const K=1-X.vida/.6,te=X.raio*it;B.clarao.scale.setScalar(te*2.6*(.5+K)),B.clarao.material.opacity=1-K,B.fogo.scale.setScalar(te*1.8*(.6+K*.6)),B.fogo.material.opacity=(1-K)*.9,B.onda.scale.setScalar(Math.max(.01,te*(.3+K*1.1))),B.onda.material.opacity=(1-K)*.8}}}}const AE=new Wt({vertexColors:!0,roughness:.85,flatShading:!0}),wE=new Wt({color:"#2e1c0e",roughness:.7,flatShading:!0}),RE=new Wt({color:"#5a9a3e",roughness:.7,side:$t,flatShading:!0}),CE=new Wt({color:"#3f7a32",roughness:.7,side:$t,flatShading:!0}),PE=new Wt({color:"#9a6bff",emissive:"#5a2aa8",emissiveIntensity:.35,roughness:.6,side:$t}),IE=new At({color:"#ffe08a"}),LE=new Wt({color:"#4a2f18",roughness:1,flatShading:!0}),NE=(()=>{const n=new Bc;return n.moveTo(0,0),n.quadraticCurveTo(.5,.42,1,0),n.quadraticCurveTo(.5,-.42,0,0),new Fh(n,3).scale(.11,.11,.11)})(),DE=(()=>{const n=Array.from({length:5},(a,r)=>new gs(.065,8).translate(.06,0,0).rotateZ(r/5*Math.PI*2).toNonIndexed()),e=n.reduce((a,r)=>a+r.attributes.position.count,0),t=new Float32Array(e*3),i=new Float32Array(e*3);let s=0;for(const a of n)t.set(a.attributes.position.array,s*3),i.set(a.attributes.normal.array,s*3),s+=a.attributes.position.count;return new zt().setAttribute("position",new Zt(t,3)).setAttribute("normal",new Zt(i,3))})(),OE=new gs(.035,8).translate(0,0,.004),UE=new Sn(.014,.06,4).translate(0,.03,0),FE=new Ih(.04,0),BE=new zi(.18,.5,20,1).rotateX(-Math.PI/2),zE=new ke("#3a2312"),kE=new ke("#6b4426"),HE=new ke("#6f8f36"),da=new O,fa=new O,Go=new ke,VE=n=>1+(1.9+1)*Math.pow(n-1,3)+1.9*Math.pow(n-1,2);function GE(){const n=new Et;return n.add(new Ge(DE,PE),new Ge(OE,IE)),n}function WE(n){const e=new Et,t=new Et,i=n?1.9:1,s=n?7:5,a=Math.random()*10;e.add(t);const r=[],o=[],l=6,c=28;for(let x=0;x<s;x++){const m=x/s*Math.PI*2+a+(Math.random()-.5)*.4,p=(x%2?-1:1)*(1.4+Math.random()*.9),v=(.85+Math.random()*.35)*i,y=(.34+Math.random()*.08)*i,M=Array.from({length:9},(N,R)=>{const z=R/8,W=m+p*z,q=y*(1.15-.6*z)+Math.sin(z*11+x*3)*.025*i,V=v*Math.sin(z*Math.PI*.62)/Math.sin(Math.PI*.62)-.1*i;return new O(Math.cos(W)*q,V,Math.sin(W)*q)}),w=new Dh(M,!1,"catmullrom",.6),E=(.055+Math.random()*.015)*i,_=new Hc(w,c,E,l),b=_.attributes.position,C=new Float32Array(b.count*3);for(let N=0;N<=c;N++){const R=N/c,z=w.getPointAt(R),W=Math.max(.08,1-Math.pow(R,.8)*.95);Go.copy(zE).lerp(kE,Math.min(1,R*1.8)).lerp(HE,Math.max(0,R-.6)/.4);for(let q=0;q<=l;q++){const V=N*(l+1)+q,X=1+.18*Math.max(0,Math.sin(R*40+q*2.1))*(1-R);da.fromBufferAttribute(b,V).sub(z).multiplyScalar(W*X).add(z),b.setXYZ(V,da.x,da.y,da.z);const B=.82+.18*(q%2?1:.6);C[V*3]=Go.r*B,C[V*3+1]=Go.g*B,C[V*3+2]=Go.b*B}}_.setAttribute("color",new Zt(C,3)),_.computeVertexNormals();const A=new Ge(_,AE);A.castShadow=!0,t.add(A);const P=(N,R,z)=>{N.userData={t:R,tam:z},N.scale.setScalar(.001),t.add(N),o.push({o:N,galho:r.length})};for(const N of[.25,.5]){const R=new Ge(UE,wE),z=w.getPointAt(N);fa.set(z.x,0,z.z).normalize().add(w.getTangentAt(N).multiplyScalar(-.3)).normalize(),R.position.copy(z).addScaledVector(fa,E*(1-N*.9)*.8),R.quaternion.setFromUnitVectors(da.set(0,1,0),fa),P(R,N,i*(1.2-N))}for(const[N,R]of[[.55,1],[.82,-1]]){const z=new Ge(NE,Math.random()<.5?RE:CE),W=w.getPointAt(N);z.position.copy(W),z.rotation.set(Math.random()*.8-.4,Math.atan2(W.x,W.z)+R*1.3,R*.5+(Math.random()-.5)*.6),P(z,N,i*(.8+Math.random()*.4))}{const N=.6+Math.random()*.22,R=GE(),z=w.getPointAt(N);fa.set(z.x,0,z.z).normalize(),R.position.copy(z).addScaledVector(fa,E*.8).setY(z.y+E*.6),R.lookAt(da.copy(R.position).addScaledVector(fa,.6).setY(R.position.y+1)),P(R,N,i*(.9+Math.random()*.25))}r.push({geo:_,total:_.index.count,porSeg:l*6,atraso:x*.035+Math.random()*.05})}const u=new Ge(BE,new At({color:"#22140a",transparent:!0,opacity:0,depthWrite:!1}));u.position.y=.015,u.scale.setScalar(i),e.add(u);const h=Array.from({length:n?7:4},(x,m)=>{const p=new Ge(FE,LE),v=m/(n?7:4)*Math.PI*2+Math.random();return p.userData={vx:Math.cos(v)*(.6+Math.random()*.6)*i,vz:Math.sin(v)*(.6+Math.random()*.6)*i,vy:(1.6+Math.random())*Math.sqrt(i),giro:Math.random()*8,x0:Math.cos(v)*.3*i,z0:Math.sin(v)*.3*i},p.scale.setScalar((.6+Math.random()*.7)*i),p.castShadow=!0,e.add(p),p}),d=(x,m=0)=>{const p=new mi(new Mi({map:Xi(),color:x,blending:dn,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:m}));return p.renderOrder=7,p},f=d("#b65cff");f.position.y=.12,f.scale.setScalar(1.5*i),e.add(f);const g=Array.from({length:n?7:5},(x,m)=>{const p=d(m%2?"#d9a6ff":"#b65cff");return p.userData={fase:Math.random(),a:Math.random()*6.28,r:(.15+Math.random()*.25)*i},e.add(p),p});return{grupo:e,atualizar(x,m){const p=Math.min(1,m/.45),v=r.map(M=>{const w=Math.min(1,Math.max(0,(x-M.atraso)/.3)),E=Math.max(0,(w<1?1-Math.pow(1-w,3):1)*(1-p));return M.geo.setDrawRange(0,Math.ceil(M.total*E/M.porSeg)*M.porSeg),E});for(const{o:M,galho:w}of o){const E=(v[w]-M.userData.t)/.15,_=E<=0?.001:E>=1?1:VE(E);M.scale.setScalar(Math.max(.001,_*M.userData.tam))}const y=x<.55?1+.07*Math.sin(Math.min(1,x/.55)*Math.PI):1-.035*(.5+.5*Math.sin(x*5));t.scale.set(y,1+(1-y)*.6,y),t.position.y=-p*.25*i,u.material.opacity=.6*Math.min(1,x*8)*(1-p),u.scale.setScalar(i*(.7+.3*Math.min(1,x*5)));for(const M of h){const w=M.userData,E=Math.min(x,.6),_=w.vy*E-4.9*E*E;M.visible=x<.6&&_>-.05,M.position.set(w.x0+w.vx*E,Math.max(0,_)+.03,w.z0+w.vz*E),M.rotation.set(w.giro*E,w.giro*E*.7,0)}f.material.opacity=(Math.max(0,1-x*2.2)*1+.18+.06*Math.sin(x*6))*(1-p);for(const M of g){const w=M.userData,E=(x/1.2+w.fase)%1,_=w.a+x*2.2;M.position.set(Math.cos(_)*w.r,(.1+E*1)*i,Math.sin(_)*w.r),M.scale.setScalar((.08+.06*Math.sin(E*Math.PI))*i),M.material.opacity=x>.3?Math.sin(E*Math.PI)*.85*(1-p):0}},remover(){for(const x of r)x.geo.dispose();u.material.dispose(),f.material.dispose();for(const x of g)x.material.dispose()}}}function jf(n,e=!1){const t=new Et,i=e?4:9,s=[],a=e?null:new Ge(new gs(n*1.1,18).rotateX(-Math.PI/2),new At({color:"#1e0a04",transparent:!0,opacity:0,depthWrite:!1}));a&&(a.position.y=.02,t.add(a));const r=e?null:new mi(new Mi({map:Xi(),color:"#ff3a12",blending:dn,transparent:!0,depthWrite:!1,toneMapped:!1}));r&&(r.position.y=.25,r.renderOrder=7,t.add(r));const o=["#ff3a14","#ff6a1e","#ffb43a","#ff4a1a"];for(let l=0;l<i;l++){const c=new mi(new Mi({map:Xi(),color:o[l%o.length],blending:dn,transparent:!0,depthWrite:!1,toneMapped:!1}));c.center.set(.5,.15),c.renderOrder=8,t.add(c);const u=Math.random()*Math.PI*2,h=Math.sqrt(Math.random())*n*(e?.6:.85);s.push({sp:c,x:Math.cos(u)*h,z:Math.sin(u)*h,fase:Math.random()*6.28,tam:(.5+Math.random()*.5)*n*(e?1.4:1.1),y:e?.35+Math.random()*.5:0})}return{grupo:t,atualizar(l,c,u){const h=Math.min(1,c*8)*Math.min(1,u/.4);a&&(a.material.opacity=.45*Math.min(1,c*8)*Math.min(1,u/.6)),r&&(r.scale.setScalar(n*3.2*(.9+Math.sin(l*13)*.08)),r.material.opacity=.45*h);for(const d of s){const f=.8+.25*Math.sin(l*17+d.fase)+.15*Math.sin(l*29+d.fase*2);d.sp.position.set(d.x+Math.sin(l*7+d.fase)*.03,d.y,d.z),d.sp.scale.set(Math.max(.001,d.tam*.7*f*h),Math.max(.001,d.tam*1.9*f*h),1),d.sp.material.opacity=.85*h}},remover(){t.traverse(l=>{l.material&&l.material.dispose(),l.isMesh&&l.geometry.dispose()})}}}const XE={escura:"#33450f",luz:"#8fd61e"},$E={escura:"#150a24",luz:"#6d35c4"},qE=new gs(1,20).rotateX(-Math.PI/2);function Xl(n,e,t=XE){const i=new Et,s=[];for(let a=0;a<e;a++){const r=a%3===2,o=new mi(new Mi({map:Xi(),color:r?t.luz:t.escura,blending:r?dn:Vi,transparent:!0,depthWrite:!1,toneMapped:!1}));o.renderOrder=8,i.add(o);const l=a/e*Math.PI*2+Math.random(),c=n*(.3+Math.random()*.7);s.push({sp:o,x:Math.cos(l)*c,z:Math.sin(l)*c,fase:Math.random(),ritmo:.7+Math.random()*.5,tam:n*(1.3+Math.random()*.7),clara:r})}return{grupo:i,atualizar(a,r){for(const o of s){const l=(a*o.ritmo+o.fase)%1;o.sp.position.set(o.x+Math.sin(a*3+o.fase*6)*n*.2,n*(.4+l*3),o.z),o.sp.scale.setScalar(o.tam*(.6+l*.7)),o.sp.material.opacity=Math.sin(l*Math.PI)*(o.clara?.4:.75)*r}},remover(){for(const a of s)a.sp.material.dispose()}}}function YE(n,e,t,i,s,a){const r=new ke(t),o=i?1.5:1,l=e==="caveira",c=e==="podridao",u=e==="fogo"||c,h=[];let d=null,f=null;l?(f=new mi(new Mi({map:vE(),transparent:!0,alphaTest:.05,toneMapped:!1})),f.center.set(...Vo.centro),f.renderOrder=5,h.push(f)):u||(d=new Et,d.add(new Ge(ME,bE),new Ge(SE,EE)),d.add(new Ge(yE,new At({color:r.clone().lerp(new ke("#ffffff"),.45),toneMapped:!1}))),h.push(d));const g=new mi(new Mi({map:Xi(),color:r,blending:dn,depthWrite:!1,transparent:!0,toneMapped:!1})),x=(l?1.5:u?1.1:.75)*o,m=(l?.3:u?.34:.22)*o;g.scale.setScalar(x),g.renderOrder=l?4:3;const p=new mi(g.material.clone());p.material.color=new ke(l?"#f0d4ff":c?"#e6ff9a":u?"#ffe6a8":"#ffffff"),p.scale.setScalar(m),p.renderOrder=4,h.push(g,p);const v=l?[pr(new ke("#1c0b2e"),.26*o,!1,0,.9),pr(r,.16*o,!0,.3)]:u?[pr(new ke(c?"#1c2a08":"#2a0d06"),(c?.3:.2)*o,!1,0,c?.85:.7),pr(r,.2*o,!0,.55)]:[pr(r,.11*o,!0,.35)];v.forEach((E,_)=>{E.malha.renderOrder=1+_,h.push(E.malha)}),n.add(...h);const y=[],M=new O,w=new O;return{atualizar(E,_,b){if(b){if(y.length&&(M.subVectors(E,y[y.length-1].p),M.lengthSq()>1e-6&&(d&&d.lookAt(w.copy(E).add(M)),f))){const A=M.x,P=M.dot(a),N=A<0,R=.82*o*(1+.08*Math.sin(_*22));f.scale.set(N?-R:R,R*Vo.proporcao,1);const z=N?Math.PI-Vo.frente:Vo.frente;f.material.rotation=Math.atan2(P,A)-z}for(const A of h)(A.isSprite||A===d)&&A.position.copy(E);if(u){const A=1+Math.sin(_*41)*.12+Math.sin(_*23)*.08;g.scale.setScalar(x*A),p.scale.setScalar(m*(2-A))}y.push({p:E.clone(),t:_})}for(;y.length>Ma||y.length&&_-y[0].t>xE;)y.shift();if(d&&(d.visible=b),f&&(f.visible=b),g.visible=p.visible=b,!y.length){for(const A of v)A.malha.visible=!1;return!1}const C=b?1:y.length/Ma;for(const A of v)A.desenhar(y,s,C,_);return b||y.length>1},remover(){n.remove(...h),v.forEach(E=>E.remover()),g.material.dispose(),p.material.dispose(),f&&f.material.dispose(),d&&d.children[2].material.dispose()}}}const KE=[{nome:"verde",corte:[149,124,1788,1877],pecas:{braco:[445,488,566,302]},pinca:[948,702],cordaCima:[1610,245],cordaBaixo:[1102,1502],ponta:[1900,1022],apoio:[1650,935],aljava:[750,355],capa:[350,1113,350],pluma:null,ritmo:1,cor:"#ffc23d",pena:"#efe7d2",brilho:120},{nome:"elmo",corte:[309,142,1467,1752],pecas:{braco:[625,696,394,400]},pinca:[995,1050],cordaCima:[1725,775],cordaBaixo:[610,1385],ponta:[1650,1512],apoio:[1340,1294],aljava:[735,475],alcance:.5,giroAljava:-.35,capa:[424,1166,310],pluma:[848,95,175],ritmo:.8,cor:"#7fe3ff",pena:"#d9dde2",brilho:150},{nome:"roxo",corte:[313,164,1454,1742],pecas:{braco:[505,494,446,242]},pinca:[912,685],cordaCima:[1417,258],cordaBaixo:[1140,1420],ponta:[1740,966],apoio:[1500,885],aljava:[795,393],capa:[456,1060,330],pluma:null,ritmo:1.15,cor:"#ff6a4d",pena:"#c8352b",brilho:110},{nome:"bruxa",ritmo:1,cor:"#8fd61e",projetil:"podridao",arco:1.5},{nome:"elfa",ritmo:1,cor:"#b65cff",projetil:"raizes"},{nome:"mago",corte:[118,0,1883,1910],pecas:{cajado:[1330,0,672,1254],mao:[524,864,280,250]},pivoCajado:[1528,785],pivoMao:[585,942],empurra:[-.47,.88],ponta:[1696,1557],oculto:[1706,1569,276],cristal:[1654,317,307],capa:[265,529,330],pluma:[1150,1380,330],ritmo:.85,topo:277,pes:1791,escala:1.3,cor:"#ff4a1a",projetil:"fogo",arco:1.6}],JE=1.2,ZE=`
uniform vec4 uCorte; uniform mat3 uPeca; uniform vec2 uMao, uCima, uBaixo; uniform vec3 uCapa, uPluma;
uniform float uTempo, uPuxada, uEscala, uArco, uInclina, uEstica, uPesY, uTopoY, uCentroX, uCapaPeso, uZ;
uniform vec2 uCabeca, uCapaExtra;
varying vec2 vArte;
float queda(vec2 p, vec2 c, float r) { float d = min(1.0, length(p - c) / r); float k = 1.0 - d * d; return k * k; }
`,jE=`
vec3 transformed;
{
#ifdef ARTE_DIRETA
  vec2 a0 = position.xy; // a geometria já vem em px da arte (corda, flecha, brilho)
#else
  vec2 a0 = uCorte.xy + vec2(uv.x * uCorte.z, (1.0 - uv.y) * uCorte.w);
#endif
  vArte = a0;
  vec2 a = (uPeca * vec3(a0, 1.0)).xy; // movimento próprio da peça (gira e anda na articulação)
  vec2 d = vec2(0.0);
  // Pontas do arco dobram em direção à mão quando a corda estica
  d += normalize(uMao - uCima) * uPuxada * 30.0 * uArco * queda(a, uCima, 300.0);
  d += normalize(uMao - uBaixo) * uPuxada * 30.0 * uArco * queda(a, uBaixo, 300.0);
  // Capa ao vento e contra o movimento
  float wc = queda(a, uCapa.xy, uCapa.z) * uCapaPeso;
  d += vec2(sin(uTempo * 2.6 + a.y * 0.012) * 24.0, cos(uTempo * 2.1 + a.x * 0.01) * 9.0) * wc + uCapaExtra * wc * 45.0;
  // Penacho do elmo / fumaça da magia
  if (uPluma.z > 0.0) { float wp = queda(a, uPluma.xy, uPluma.z) * uCapaPeso; d += vec2(sin(uTempo * 4.4 + a.y * 0.03 + a.x * 0.01) * 26.0, cos(uTempo * 3.6 + a.x * 0.02) * 10.0) * wp; }
  // Respiração, e o corpo inteiro com os pés presos: inclina, estica; cabeça e ombros chegam atrasados
  float alt = clamp((uPesY - a.y) / (uPesY - uTopoY), 0.0, 1.25);
  d.y -= sin(uTempo * 2.0) * 9.0 * smoothstep(0.25, 0.7, alt);
  d.x += uInclina * alt * alt * 130.0;
  d.y -= uEstica * alt * 70.0;
  d += uCabeca * smoothstep(0.55, 0.95, alt) * 45.0;
  a += d;
  transformed = vec3((a.x - uCentroX) * uEscala, (uPesY - a.y) * uEscala, uZ);
}
`,QE=`
uniform float uEscondido, uPulso; uniform vec3 uOculto, uCristal;
varying vec2 vArte;
`,eT=`
  if (uOculto.z > 0.0) diffuseColor.a *= 1.0 - uEscondido * (1.0 - smoothstep(uOculto.z * 0.8, uOculto.z, length(vArte - uOculto.xy)));
  if (uCristal.z > 0.0) { float c = 1.0 - smoothstep(0.0, uCristal.z, length(vArte - uCristal.xy)); diffuseColor.rgb *= 1.0 + uPulso * c * c * 1.6; }
`;function Qf(n,e,t={}){const i=new At({transparent:!0,alphaTest:t.alphaTest??.06,toneMapped:!1,depthWrite:!t.aditiva,...t.material});t.aditiva&&(i.blending=dn);const s={...n,...e};return i.onBeforeCompile=a=>{Object.assign(a.uniforms,s),a.vertexShader=(t.arteDireta?`#define ARTE_DIRETA
`:"")+ZE+a.vertexShader.replace("#include <begin_vertex>",jE),a.fragmentShader=QE+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+eT)},i.customProgramCacheKey=()=>t.arteDireta?"heroi-direta":"heroi",i}const ep=new Map,tT=n=>ep.get(n)??ep.set(n,nT(n)).get(n),nT=n=>{const e=new Bs().load(`/bastiao/arqueiros/${n}`);return e.colorSpace=Bt,e.anisotropy=4,e};function Ts(n,e,t,i,s){const a=i[0]-t[0],r=i[1]-t[1],o=Math.hypot(a,r)||1,l=-r/o*s/2,c=a/o*s/2;n.set([t[0]+l,t[1]+c,0,t[0]-l,t[1]-c,0,i[0]+l,i[1]+c,0,i[0]-l,i[1]-c,0],e*3)}function $l(n,e){const t=new zt,i=[];for(let s=0;s<n;s++){const a=s*4;i.push(a,a+1,a+2,a+1,a+3,a+2)}if(t.setAttribute("position",new Zt(new Float32Array(n*12),3)),e){const s=new Float32Array(n*12);e.forEach((a,r)=>{const o=new ke(a);for(let l=0;l<4;l++)s.set([o.r,o.g,o.b],(r*4+l)*3)}),t.setAttribute("color",new Zt(s,3))}return t.setIndex(i),t}function iT(n){const[e,t,i,s]=n.corte,a=n.projetil==="caveira",r=JE*(n.escala??1)/s,o=n.pes??t+s,l=e+i/2,c=([v,y])=>new pe(v,y),u=v=>new O(...v||[0,0,0]),h=n.pinca||n.pivoMao,d={uMao:{value:c(h)},uCima:{value:c(n.cordaCima||[0,0])},uBaixo:{value:c(n.cordaBaixo||[0,1])},uArco:{value:n.cordaCima?1:0},uCapa:{value:u(n.capa)},uPluma:{value:u(n.pluma)},uTempo:{value:0},uPuxada:{value:0},uEscala:{value:r},uInclina:{value:0},uEstica:{value:0},uPesY:{value:o},uTopoY:{value:n.topo??t},uCentroX:{value:l},uCabeca:{value:new pe},uCapaExtra:{value:new pe},uEscondido:{value:0},uPulso:{value:0},uOculto:{value:u(n.oculto)},uCristal:{value:new O}},f=new Et,g={},x=(v,y,M,w,E={})=>{const _={uCorte:{value:new Ct(...y)},uPeca:{value:new ut},uCapaPeso:{value:E.capa??1},uZ:{value:w*.004},...E.uniformes},b=Qf(d,_);b.map=tT(M);const C=new Ge(new wn(1,1,E.malha??24,E.malha??26),b);C.frustumCulled=!1,C.renderOrder=10+w,f.add(C),g[v]={malha:C,peca:_.uPeca.value}};x("corpo",[e,t,i,s],`${n.nome}-corpo.webp`,0,{malha:36});const m={};if(a)x("cajado",n.pecas.cajado,`${n.nome}-cajado.webp`,2,{capa:0,malha:8,uniformes:{uCristal:{value:u(n.cristal)}}}),x("mao",n.pecas.mao,`${n.nome}-mao.webp`,3,{capa:0,malha:6});else{x("braco",n.pecas.braco,`${n.nome}-braco.webp`,2,{capa:0,malha:8});const v=(_,b)=>Qf(d,{uCorte:{value:new Ct},uPeca:{value:new ut},uCapaPeso:{value:0},uZ:{value:_*.004}},{arteDireta:!0,alphaTest:0,...b}),y=new Ge($l(2),v(1,{material:{color:"#ddd0b0"}})),M=new Ge($l(4,["#6e4a2c",n.pena,n.pena,new ke(n.cor).lerp(new ke("#ffffff"),.5)]),v(4,{material:{vertexColors:!0}})),w=v(5,{aditiva:!0,material:{color:n.cor,depthWrite:!1}});w.map=sT();const E=new Ge($l(1),w);E.geometry.setAttribute("uv",new Zt(new Float32Array([0,1,0,0,1,1,1,0]),2));for(const[_,b]of[[y,1],[M,4],[E,5]])_.frustumCulled=!1,_.renderOrder=10+b,f.add(_);Object.assign(m,{corda:y,flecha:M,brilho:E})}const p=new pe((n.ponta[0]-l)*r,(o-n.ponta[1])*r);return f.userData={u:d,camadas:g,desenhos:m,ponta:p,heroi:n,virado:!1},f}let mr=null;function sT(){if(mr)return mr;const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),mr=new Fa(n),mr.colorSpace=Bt,mr}function Ln(n,e,t,i,s){const a=Math.max(1,Math.ceil(s/.008333333333333333)),r=s/a;for(let o=0;o<a;o++)n[1]+=((e-n[0])*t-n[1]*i)*r,n[0]+=n[1]*r;return n[0]}function ql(n,e,t,i){const s=Math.cos(i),a=Math.sin(i);n.set(s,-a,t[0]-(s*e[0]-a*e[1]),a,s,t[1]-(a*e[0]+s*e[1]),0,0,1)}const tp=(n,e,t)=>n+(e-n)*t,ya=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n)),Wo=(n,e,t)=>[tp(n[0],e[0],t),tp(n[1],e[1],t)];function aT(n,e,t,i,s,a){var b;const{u:r,heroi:o,camadas:l,desenhos:c}=n.userData,u=o.projetil==="caveira",h=(b=n.userData).molas??(b.molas={mx:[0,0],my:[0,0],ang:[0,0],nx:[0,0],ny:[0,0],inc:[0,0],est:[0,0],cab:[0,0],capa:[0,0],caj:[0,0],desde:99,iniciado:!1});r.uTempo.value=e*o.ritmo;const d=a&&i>=0&&i<s*3,f=d&&i<h.desde;h.desde=i;const g=Math.min(1.2,i/Math.max(.35,s)),x=Math.sin(e*.7)*.05+Math.sin(e*1.9+1)*.02,m=n.userData.virado?-1:1;n.scale.x!==m&&(n.scale.x=m,h.est[1]+=1.8,h.inc[1]+=1.5,h.capa[1]-=2.5);let p=x*(a?.6:1.6),v=0,y=0;if(u){f&&(h.caj[1]+=5.5,h.inc[1]+=2.6,h.est[1]-=1.2,h.capa[1]-=2,h.mx[1]+=1400,h.my[1]+=1200),d&&(v=1-ya((g-.5)/.25),y=ya((g-.15)/.75)),p+=-.12*y;const C=Ln(h.caj,-.2*y+Math.sin(e*1.3)*.07,60,7,t);ql(l.cajado.peca,o.pivoCajado,o.pivoCajado,C);const A=o.pivoMao,P=o.empurra,N=[Math.cos(e*6)*48*y,Math.sin(e*6)*48*y],R=[A[0]-P[0]*120*y+N[0],A[1]-P[1]*120*y+N[1]],z=Ln(h.mx,R[0]-A[0],90,11,t),W=Ln(h.my,R[1]-A[1],90,11,t),q=Ln(h.ang,.25*y+Math.sin(e*2.2)*.04,80,10,t);ql(l.mao.peca,A,[A[0]+z,A[1]+W],q),r.uPulso.value=y*.5+(d?Math.exp(-i*5):0)+.12+Math.sin(e*2.4)*.1}else{const C=o.pinca,A=o.apoio,P=o.aljava,N=o.cordaCima,R=o.cordaBaixo,z=[A[0]-C[0],A[1]-C[1]],W=Math.hypot(o.ponta[0]-C[0],o.ponta[1]-C[1]),q=Math.hypot(...z);z[0]/=q,z[1]/=q;const V=[R[0]-N[0],R[1]-N[1]],X=((C[0]-N[0])*V[0]+(C[1]-N[1])*V[1])/(V[0]**2+V[1]**2),B=[N[0]+V[0]*X,N[1]+V[1]*X],K=[C[0]-z[0]*95,C[1]-z[1]*95];let te,oe=0,_e=!1,J="nada",ve=150,De=17;if(!a)te=Wo(B,C,.25),_e=!0,J="corda",oe=.05;else if(!d)te=C,_e=!0,J="corda";else if(g<.1)te=K,oe=.12,ve=700,De=30;else if(g<.36)te=Wo(C,P,o.alcance??1),oe=o.giroAljava??-.85,J=g>.3?"mao":"nada";else if(g<.5)te=B,oe=0,J="mao";else{const we=ya((g-.52)/.33);te=Wo(B,C,Math.min(1.08,we*1.08)),_e=g>.5,J="corda",g>.85&&(te=[te[0]+Math.sin(e*31)*1.5,te[1]+Math.cos(e*27)*1.5])}h.iniciado||(h.mx[0]=te[0]-C[0],h.my[0]=te[1]-C[1],h.nx[0]=C[0],h.ny[0]=C[1],h.iniciado=!0),f&&(h.inc[1]-=3.4,h.est[1]+=2.2,h.capa[1]+=2.5);const Ke=Ln(h.mx,te[0]-C[0],ve,De,t),Re=Ln(h.my,te[1]-C[1],ve,De,t),$e=Ln(h.ang,oe,70,11,t),bt=[C[0]+Ke,C[1]+Re];ql(l.braco.peca,C,bt,$e);const qe=_e?bt:B,lt=Ln(h.nx,qe[0],_e?2500:1600,_e?90:9,t),pt=Ln(h.ny,qe[1],_e?2500:1600,_e?90:9,t),ae=[lt,pt],be=Math.max(0,((ae[0]-B[0])*(C[0]-B[0])+(ae[1]-B[1])*(C[1]-B[1]))/((C[0]-B[0])**2+(C[1]-B[1])**2));r.uPuxada.value=be,p+=-.16*be;const xe=c.corda.geometry.attributes.position;if(Ts(xe.array,0,N,ae,9),Ts(xe.array,4,ae,R,9),xe.needsUpdate=!0,c.flecha.visible=c.brilho.visible=J!=="nada",J!=="nada"){let we=J==="corda"?ae:bt,L;if(J==="corda")L=[A[0]-we[0],A[1]-we[1]];else{const ht=ya((g-.3)/.2);L=Wo([.25,-1],z,ht)}const G=Math.hypot(L[0],L[1])||1;L=[L[0]/G,L[1]/G];const k=[we[0]+L[0]*W,we[1]+L[1]*W],ne=[-L[1],L[0]],ie=c.flecha.geometry.attributes.position;Ts(ie.array,0,we,k,13);const ce=[we[0]+L[0]*25,we[1]+L[1]*25],D=[we[0]+L[0]*140,we[1]+L[1]*140];Ts(ie.array,4,[ce[0]+ne[0]*14,ce[1]+ne[1]*14],[D[0]+ne[0]*6,D[1]+ne[1]*6],22),Ts(ie.array,8,[ce[0]-ne[0]*14,ce[1]-ne[1]*14],[D[0]-ne[0]*6,D[1]-ne[1]*6],22),Ts(ie.array,12,[k[0]-L[0]*55,k[1]-L[1]*55],[k[0]+L[0]*12,k[1]+L[1]*12],34),ie.needsUpdate=!0;const We=o.brilho,Ue=c.brilho.geometry.attributes.position;Ts(Ue.array,0,[k[0]-We,k[1]],[k[0]+We,k[1]],We*2),Ue.needsUpdate=!0,c.brilho.material.opacity=.85+Math.sin(e*7)*.15}}const M=Ln(h.inc,p,70,8,t),w=Ln(h.est,Math.sin(e*2)*.015,220,9,t),E=Ln(h.cab,M,38,7,t),_=Ln(h.capa,-h.inc[1]*.3,26,3.5,t);r.uInclina.value=M,r.uEstica.value=w,r.uCabeca.value.set((E-M)*2.2+(a?0:Math.sin(e*.45)*.25),Math.abs(E-M)*.6),r.uCapaExtra.value.set(_,Math.abs(_)*.4),r.uEscondido.value=v}new ei(.26,.32,.55,7),new gi(.24,8,6),new gi(.27,8,5,0,Math.PI*2,0,Math.PI*.55),new Sn(.06,.25,5),new gi(.14,7,4,0,Math.PI*2,0,Math.PI*.5),new Gn(.14,.3,.16),new Gn(.4,.48,.07),new Gn(.07,.6,.03),new ei(.025,.025,1.4,5),new Sn(.06,.22,5),new Gn(.3,.24,.04),new Sn(.06,.3,5);const rT=/assets\/index-[\w-]+\.js/,np="bastiao-versao-tentada",eh="bastiao-recado-ausencia",ip=n=>{var e;return((e=n==null?void 0:n.match(rT))==null?void 0:e[0])??null};let Yl=!1;async function oT(n){var t,i;if(Yl||window.top!==window)return;const e=ip((t=document.querySelector('script[type="module"][src]'))==null?void 0:t.src);if(e){Yl=!0;try{const s=await fetch(location.pathname,{cache:"reload",signal:(i=AbortSignal.timeout)==null?void 0:i.call(AbortSignal,8e3)}),a=s.ok?ip(await s.text()):null;if(!a||a===e||sessionStorage.getItem(np)===a)return;sessionStorage.setItem(np,a);const r=n();r&&sessionStorage.setItem(eh,r),location.reload()}catch{}finally{Yl=!1}}}function cT(){try{const n=sessionStorage.getItem(eh);return sessionStorage.removeItem(eh),n}catch{return null}}const o0="bastiao-save-v1";function lT(){var n,e,t,i,s;try{const a=JSON.parse(localStorage.getItem(o0)||"null");if(a&&a.versao===1){const r=nd(),o={...r,...a,niveis:{...r.niveis,...a.niveis},recorde:{...r.recorde,...a.recorde},herois:{...r.herois,...a.herois},guarnicao:Array.isArray(a.guarnicao)&&a.guarnicao.length===4?a.guarnicao:r.guarnicao,extras:{...a.extras},amuletos:{...r.amuletos,...a.amuletos},poderes:{...r.poderes,...a.poderes},amuletosEquipados:Array.isArray(a.amuletosEquipados)&&a.amuletosEquipados.length===D0?a.amuletosEquipados:r.amuletosEquipados,poderesEquipados:Array.isArray(a.poderesEquipados)&&a.poderesEquipados.length===L0?a.poderesEquipados:r.poderesEquipados,copias:{herois:{...(n=a.copias)==null?void 0:n.herois},amuletos:{...(e=a.copias)==null?void 0:e.amuletos},poderes:{...(t=a.copias)==null?void 0:t.poderes}},garantias:{amuletos:{...(i=a.garantias)==null?void 0:i.amuletos},poderes:{...(s=a.garantias)==null?void 0:s.poderes}}};a.progressao!==2&&(o.progressao=2,o.onda=1,o.aguardandoChefe=!1,o.recorde={estagio:Math.max(o.estagio,o.recorde.estagio??1),onda:1}),(!Number.isInteger(o.onda)||o.onda<1||o.onda>$i)&&(o.onda=1,o.aguardandoChefe=!1),(!Number.isInteger(o.recorde.onda)||o.recorde.onda<1||o.recorde.onda>$i)&&(o.recorde.onda=1),a.arenaEquipada===void 0&&(o.arenaEquipada=(o.castelosComprados??[]).find(c=>{var u;return(u=is[c])==null?void 0:u.arena})??null),o.presenteTeste1000||(o.cristais=(o.cristais??0)+1e3,o.presenteTeste1000=!0),o.compensacaoGarantias||(o.cristais=(o.cristais??0)+500,o.compensacaoGarantias=!0,o.avisoCompensacao=!0);const l=Math.max(0,(Date.now()-(a.visto||Date.now()))/1e3);return{save:o,fora:l}}}catch{}return{save:nd(),fora:0}}function zn(n,e=Date.now()){n.visto=e;try{localStorage.setItem(o0,JSON.stringify(n))}catch{}}const uT=n=>n.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]/gi,"").toUpperCase();function hT(n,e=1717){let t=3735928559^e,i=1103547991^e;for(let s=0;s<n.length;s++){const a=n.charCodeAt(s);t=Math.imul(t^a,2654435761),i=Math.imul(i^a,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(i^i>>>13,3266489909),i=Math.imul(i^i>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),(4294967296*(2097151&i)+(t>>>0)).toString(36)}const dT={"1rgsqeb9zt7":{cristais:1e3},"1k2s3rcy0if":{castelo:"rosa"}};function fT(n,e){var a;const t=uT(e);if(!t)return{ok:!1,msg:"Digite um código"};const i=hT(t),s=dT[i];return s?(n.resgatados??(n.resgatados=[]),n.resgatados.includes(i)?{ok:!1,msg:"Você já usou esse código"}:s.castelo&&((a=n.castelosComprados)!=null&&a.includes(s.castelo))?{ok:!1,msg:"Você já tem esse castelo"}:(n.resgatados.push(i),s.cristais&&(n.cristais=(n.cristais??0)+s.cristais),s.ouro&&(n.ouro=(n.ouro??0)+s.ouro),s.castelo&&(n.castelosComprados=[...n.castelosComprados??[],s.castelo],mp(n,s.castelo)),{ok:!0,msg:`Resgatado: ${[s.cristais&&`+${s.cristais} cristais`,s.ouro&&`+${s.ouro} ouro`,s.castelo&&"um castelo lendário"].filter(Boolean).join(" e ")}`,premio:s})):{ok:!1,msg:"Código inválido"}}const se=n=>document.getElementById(n),gn="/bastiao/",Is=12,Xo=n=>`${gn}herois/${n}.webp?v=${Is}`,pT=new Set(["bruxa","mago","elmo","elfa","verde","roxo",...Object.keys(Ta),...Object.keys(us)]),Ac=1,gr=(n,e)=>n==="amuletos"?`${gn}amuletos/${e}.webp?v=${Ac}`:n==="poderes"?`${gn}poderes/${e}.webp?v=${Ac}`:`${gn}herois/${e}.webp?v=${Is}`,pa=n=>lc(n.banner??"herois")[n.tipo],mT=["coroa","olho","brasa","ampulheta","moeda","presa","pedra"],gT=["meteoro","nevasca","raio","chuva","oleo","bencao"],_r=n=>`${gn}poderes/${n}.webp?v=2`,_T={5:"Lendário",4:"Épico",3:"Comum"},xT={herois:ba,amuletos:Dc,poderes:Nc},As=(n,e,t,i)=>{var s,a;return i>=xT[e]?`Nv ${i}`:`Nv ${i} · ${((a=(s=n.copias)==null?void 0:s[e])==null?void 0:a[t])??0}/${Yo(i)}`},Kl="Cópias repetidas sobem o nível: 1, 1, 2, 2, 3, 3, 4, 4 e 5 cópias por nível (25 do 1 ao 10).",sp=n=>_T[n.estrelas??3];function ap(n){const e=en[n];return n==="chuva"?`Flechas em chamas caem na arena toda: ${dh}× o dano da torre em cada inimigo.`:n==="oleo"?`Óleo fervente em volta do castelo por ${e.duracao} s: queima (${String(fh).replace(".",",")}× o dano da torre por segundo) e deixa os inimigos na metade da velocidade.`:n==="bencao"?`Cura ${Math.round(Np*100)}% da vida da torre e dobra a cadência dos heróis por ${e.duracao} s.`:n==="raio"?`${e.alvos} raios caem retos do céu em inimigos sorteados, com ${e.mult}× o dano da torre em quem estiver no lugar.`:n==="nevasca"?`Congela todos os inimigos por ${e.duracao} s (quase parados) e o frio fere aos poucos.`:`Cai no maior grupo (ou no chefe) com ${e.mult}× o dano da torre. A cratera pega fogo por ${e.fogo.duracao} s e uma onda de força atravessa a arena toda, empurrando e ferindo (${e.onda.mult}× no centro, menos quanto mais longe).`}const vT={dano:"dano",ouro:"ouro",vida:"vida",critico:"crítico"},Jl=n=>String(+(n*100).toFixed(2)).replace(".",","),ma=n=>Object.entries(n).filter(([,e])=>e).map(([e,t])=>e==="recarga"?`−${Jl(t)}% recarga`:e==="regen"?`+${Jl(t)}%/s vida`:`+${Jl(t)}% ${vT[e]}`).join(" · "),xr={herois:{img:"loja/banner-bruxa.webp",sobre:"Dama da Praga Sombria",destaque:"bruxa",tambem:["mago","elfa","elmo","roxo","verde"],verbo:"Convocar",ganhou:"Herói convocado",novo:"Novo herói",regra:"A cada 10 giros, um 3★ garantido · a cada 50, um 4★ · a cada 100, um 5★. Numa leva de 10 podem vir vários juntos.",chances:"As três contagens são separadas: só um prêmio da mesma estrela zera cada uma. A cada 10 giros seguidos sem 3★, o 10º é um 3★ (Kamu ou Zira). A cada 50 sem 4★, o 50º é um 4★ (Brumo ou Elyra). Se vier um 4★ que você já tem, o próximo 4★ será o outro. A cada 100 sem 5★, o 100º é um 5★ (Ossírio ou Alicce). Se vier um 5★ que você já tem, o próximo 5★ será o outro. Cada giro é sorteado sozinho: numa leva de 10 podem vir vários heróis. Heróis repetidos viram cópias, que sobem o nível (+7,5% de dano por nível, até o 10): 1, 1, 2, 2, 3, 3, 4, 4 e 5 cópias por nível."},amuletos:{img:"loja/banner-amuletos.webp",sobre:"Amuletos",destaque:"coroa",tambem:["olho","brasa","ampulheta","moeda","presa","pedra"],verbo:"Girar",ganhou:"Amuleto encontrado",novo:"Novo amuleto",regra:"A cada 10 giros, um 3★ garantido · a cada 50, um 4★ · a cada 100, a Coroa. Equipe até 3 na aba Relíquias.",chances:"As três contagens são separadas: só um prêmio da mesma estrela zera cada uma. A cada 10 giros seguidos sem 3★, o 10º é um 3★. A cada 50 sem 4★, o 50º é um 4★. A cada 100 sem a Coroa do bastião, o 100º é ela. Amuletos repetidos viram cópias, que sobem o nível e o bônus (até o 10): 1, 1, 2, 2, 3, 3, 4, 4 e 5 cópias por nível. Equipe até 3 na aba Relíquias."},poderes:{img:"loja/banner-poderes.webp",sobre:"Poderes",destaque:"meteoro",tambem:["nevasca","raio"],verbo:"Girar",ganhou:"Poder novo",novo:"Novo poder",regra:"A cada 10 giros, o Raio garantido · a cada 50, a Nevasca · a cada 100, o Meteoro. Poderes novos entram na barra da arena.",chances:"As três contagens são separadas: só um prêmio da mesma estrela zera cada uma. A cada 10 giros seguidos sem 3★, o 10º é a Tempestade de raios. A cada 50 sem 4★, o 50º é a Nevasca. A cada 100 sem o Meteoro, o 100º é ele. Poderes novos entram na barra da arena; repetidos viram cópias, que sobem o nível (+10% de dano por nível, até o 10): 1, 1, 2, 2, 3, 3, 4, 4 e 5 cópias por nível."}},$o=n=>`${gn}herois/card-${n}.webp?v=${Is}`,Nn=n=>"★".repeat(n),Zl=["bruxa","mago","elfa","roxo","elmo","verde"],rp=["Direita","Esquerda","Portão","Menagem"];function MT({save:n,salvar:e,cena:t,avisar:i}){let s=null,a=null;const r=(L,G)=>L??(G.indexOf(null)>=0?G.indexOf(null):null),o=document.querySelectorAll("[data-painel]"),l=L=>{const G=document.querySelector(".jogo").dataset.aba,k=L===G?"nenhuma":L;for(const ne of se("abas").querySelectorAll("[data-aba]"))ne.dataset.aba===k?ne.setAttribute("aria-current","page"):ne.removeAttribute("aria-current");for(const ne of o)ne.hidden=ne.dataset.painel!==k;document.querySelector(".jogo").dataset.aba=k,s=a=u=null,h=!1,c(),m()};se("abas").addEventListener("click",L=>{const G=L.target.closest("[data-aba]");G&&G.getAttribute("aria-disabled")!=="true"&&l(G.dataset.aba)});function c(){se("forca").textContent=`Força ×${Tp(n).toFixed(1).replace(".",",")}`,se("lugares").innerHTML=n.guarnicao.map((G,k)=>`
      <button type="button" class="lugar${G?` estrelas-${Xt[G].estrelas}`:" is-vazio"}" role="radio" aria-checked="${k===s}" data-lugar="${k}" aria-label="${ed[k]}: ${G?Xt[G].nome:"vazio"}">
        ${G&&k===s&&n.guarnicao.filter(Boolean).length>1?'<span class="tirar-x" data-tirar role="button" aria-label="Tirar herói">×</span>':""}
        <span class="lugar-retrato">${G?`<img src="${$o(G)}" alt="" draggable="false">`:'<span class="lugar-mais" aria-hidden="true">+</span>'}</span>
        <span class="lugar-nome">${rp[k]}</span>
        ${G?`<span class="lugar-estrelas estrelas-${Xt[G].estrelas}" aria-label="${Xt[G].estrelas} estrelas">${Nn(Xt[G].estrelas)}</span><span class="lugar-nivel estrelas-${Xt[G].estrelas}">Nv ${n.herois[G]}</span>`:'<span class="lugar-nivel">Vazio</span>'}
      </button>`).join("");const L=n.guarnicao[s];x(),d(),se("escolha").textContent=s==null?"Toque numa torre para trocar o herói":`Quem fica na ${ed[s].toLowerCase()}?`,se("elenco").innerHTML=Zl.map(G=>{const k=Xt[G],ne=n.herois[G],ie=n.guarnicao.indexOf(G);return ne?`
        <button type="button" class="heroi estrelas-${k.estrelas}${G===L?" is-aqui":""}" data-heroi="${G}">
          <span class="heroi-retrato"><img src="${$o(G)}" alt="" draggable="false"></span>
          <span class="heroi-nome">${k.nome}</span><span class="heroi-estrelas">${Nn(k.estrelas)}</span>
          <span class="heroi-onde">${G===L?"Aqui":ie>=0?rp[ie]:As(n,"herois",G,ne)}</span>
        </button>`:`
        <div class="heroi is-falta estrelas-${k.estrelas}" aria-label="${k.nome}: ainda não convocado">
          <span class="heroi-retrato"><img src="${$o(G)}" alt="" draggable="false"></span>
          <span class="heroi-nome">${k.nome}</span><span class="heroi-estrelas">${Nn(k.estrelas)}</span><span class="heroi-onde">Na loja</span>
        </div>`}).join("")}let u=null,h=!1;function d(){var ne;const L=n.poderesEquipados??(n.poderesEquipados=[...Jr]);if(u&&!en[u]&&(u=null),h=!!(h&&u&&Cs(n,u)&&!L.includes(u)),se("troca-poder").hidden=!h,h){const ie=en[u];se("troca-img").src=_r(u),se("troca-img").className=`troca-novo estrelas-${ie.estrelas??3}`,se("troca-dica").textContent=`${ie.nome} entra no lugar de qual?`,se("troca-vagas").innerHTML=L.map((ce,D)=>{var We,Ue;return`<button type="button" class="troca-vaga estrelas-${((We=en[ce])==null?void 0:We.estrelas)??3}" data-troca="${D}" aria-label="Trocar ${((Ue=en[ce])==null?void 0:Ue.nome)??"vaga vazia"}"><img src="${_r(ce)}" alt="" draggable="false"></button>`}).join("")}se("vagas-poder").innerHTML=L.map((ie,ce)=>{const D=ie&&Cs(n,ie)?en[ie]:null;return`
      <button type="button" class="vaga-poder${D?` estrelas-${D.estrelas??3}`:" is-vazio"}${ie&&ie===u?" is-sel":""}" data-vaga-poder="${ce}" aria-label="Vaga ${ce+1}: ${D?D.nome:"vazia"}">
        ${D?`<img src="${_r(ie)}" alt="" draggable="false">`:'<span class="lugar-mais" aria-hidden="true">+</span>'}
      </button>`}).join("");const G=se("poder-detalhe");if(!u)G.innerHTML='<p class="pd-vazio">Toque num poder para ver o que ele faz</p>';else{const ie=en[u],ce=Cs(n,u),D=(ne=n.poderes)==null?void 0:ne[u],We=L.includes(u),Ue=jc(n,u),ht=ce?We?'<button type="button" class="pd-botao is-sair" data-acao="desequipar">Desequipar</button>':'<button type="button" class="pd-botao" data-acao="equipar">Equipar</button>':'<button type="button" class="pd-botao" disabled>Na loja</button>';G.innerHTML=`
        <div class="pd-arte estrelas-${ie.estrelas??3}${ce?"":" is-falta"}">
          <span class="pd-raridade">${sp(ie)}</span>
          <img src="${_r(u)}" alt="" draggable="false">
          <span class="pd-nivel">${ie.estrelas?D?As(n,"poderes",u,D):"Na loja":"Básico"}</span>
        </div>
        <div class="pd-corpo">
          <h3>${ie.nome}</h3>
          <p class="pd-texto">${ap(u)}${D>1?` Nível ${D}: +${Math.round((oh(n,u)-1)*100)}% de dano.`:""}</p>
          <p class="pd-info"><span>Recarga ${Math.round(hh(n,u))} s</span><span>${Ue?`Força ${Math.round(Ue)}`:"Cura"}</span></p>
          <div class="pd-acoes">${ht}</div>
        </div>`}const k=[...gT].sort((ie,ce)=>jc(n,ce)-jc(n,ie));se("colecao-poder").innerHTML=["Lendário","Épico","Comum"].map(ie=>`<p class="grupo-titulo estrelas-${{Lendário:5,Épico:4,Comum:3}[ie]}">${ie}</p>`+k.filter(ce=>sp(en[ce])===ie).map(ce=>{var Ee;const D=en[ce],We=Cs(n,ce),Ue=(Ee=n.poderes)==null?void 0:Ee[ce],ht=L.includes(ce);return`<button type="button" class="poder-carta estrelas-${D.estrelas??3}${We?"":" is-falta"}${ce===u?" is-sel":""}" data-poder="${ce}" aria-label="${D.nome}">
          ${ht?'<span class="pc-equipado">Equipado</span>':""}
          <img src="${_r(ce)}" alt="" draggable="false">
          <span class="pc-nome">${D.nome}</span>
          <span class="pc-nivel">${We?D.estrelas?As(n,"poderes",ce,Ue):"Básico":"Na loja"}</span>
        </button>`}).join("")).join("")}se("vagas-poder").onclick=L=>{const G=L.target.closest("[data-vaga-poder]");if(!G)return;const k=Number(G.dataset.vagaPoder),ne=n.poderesEquipados[k];!ne&&u&&Cs(n,u)&&!n.poderesEquipados.includes(u)?(Qr(n,k,u),h=!1,e(n)):ne&&(u=ne),d()},se("colecao-poder").onclick=L=>{const G=L.target.closest("[data-poder]");G&&(u=G.dataset.poder,h=!1,d())},se("troca-vagas").onclick=L=>{const G=L.target.closest("[data-troca]");G&&(Qr(n,Number(G.dataset.troca),u),h=!1,e(n),d())},se("troca-fechar").onclick=()=>{h=!1,d()},se("poder-detalhe").onclick=L=>{var ne;const G=(ne=L.target.closest("[data-acao]"))==null?void 0:ne.dataset.acao,k=n.poderesEquipados;if(G){if(G==="desequipar"&&(Qr(n,k.indexOf(u),null),e(n)),G==="equipar"){const ie=k.indexOf(null);ie>=0?(Qr(n,ie,u),e(n)):h=!0}d()}};const f=(L,G=1)=>L>=1e3?Ps(L):L.toFixed(G).replace(".",",");function g(L){const G=n.herois[L],k=1,ne=Xt[L].especial,ie=Zr(n)*Di(L,G),ce=Ea(L,n.niveis)*k,D=1+os(n)*(Hi(n.niveis)-1);return[["Ataque",Gt(ie),"por tiro"],["Velocidade",f(ce,2),"ataques/s"],["Dano/s",Gt(ie*ce*D),"em média"],["Força",`×${f(Ep(L,G,n.niveis))}`,"na guarnição"],["Crítico",`${f(os(n)*100)}%`,`${f(Hi(n.niveis),2)}× o dano`],["Nível",`${G}/${ba}`,G<ba?`+${f(nu*100)}% por cópia`:"máximo"],...ne?[["Especial",ne.nome,`a cada ${ne.intervalo} s · ${ne.mult}× o dano na arena toda`]]:[]]}function x(){const L=n.guarnicao[s],G=se("ficha");if(G.hidden=!L,!L)return;const k=Xt[L];G.className=`ficha estrelas-${k.estrelas}`,G.innerHTML=`
      <span class="ficha-retrato"><img src="${$o(L)}" alt="" draggable="false"></span>
      <div class="ficha-corpo">
        <p class="ficha-nome">${k.nome} <span class="ficha-estrelas" aria-label="${k.estrelas} estrelas">${Nn(k.estrelas)}</span></p>
        <dl class="ficha-status">${g(L).map(([ne,ie,ce])=>`<div><dt>${ne}</dt><dd data-status="${ne}">${ie}</dd><dd class="ficha-detalhe">${ce}</dd></div>`).join("")}</dl>
      </div>`}se("guarnicao-abas").onclick=L=>{const G=L.target.closest("[data-parte]");if(!G)return;const k=G.dataset.parte;for(const ne of se("guarnicao-abas").children)ne.setAttribute("aria-selected",String(ne===G));for(const ne of document.querySelectorAll(".guarnicao-parte"))ne.hidden=ne.dataset.parte!==k;se("forca").hidden=k!=="herois",se("poderes-limite").hidden=k!=="poderes"},se("lugares").onclick=L=>{const G=L.target.closest("[data-lugar]");if(G){if(L.target.closest("[data-tirar]")){rd(n,s,null)&&(t.definirGuarnicao(n.guarnicao),e(n),c());return}s=s===Number(G.dataset.lugar)?null:Number(G.dataset.lugar),c()}},se("elenco").onclick=L=>{const G=L.target.closest("[data-heroi]");if(!G||G.disabled)return;const k=G.dataset.heroi||null,ne=r(s,n.guarnicao);if(ne==null){i("Escolha uma torre");return}k!==n.guarnicao[ne]&&rd(n,ne,k)&&(t.definirGuarnicao(n.guarnicao),e(n),c())};function m(){const L=n.amuletosEquipados??(n.amuletosEquipados=[null,null,null]),G=n.amuletos??{},k=ma(zs(n));se("bonus-total").textContent=k||"Sem bônus",se("vagas").innerHTML=L.map((ie,ce)=>{const D=ie&&Ta[ie];return`
      <button type="button" class="lugar vaga${D?` estrelas-${D.estrelas}`:" is-vazio"}" role="radio" aria-checked="${ce===a}" data-vaga="${ce}" aria-label="Vaga ${ce+1}: ${D?D.nome:"vazia"}">
        ${D&&ce===a?'<span class="tirar-x" data-tirar role="button" aria-label="Tirar amuleto">×</span>':""}
        <span class="lugar-retrato">${D?`<img src="${gr("amuletos",ie)}" alt="" draggable="false">`:'<span class="lugar-mais" aria-hidden="true">+</span>'}</span>
        <span class="lugar-nome">${D?D.nome:`Vaga ${ce+1}`}</span>
        ${D?`<span class="lugar-estrelas estrelas-${D.estrelas}">${Nn(D.estrelas)}</span><span class="lugar-nivel estrelas-${D.estrelas}">Nv ${G[ie]}</span>`:'<span class="lugar-nivel">Vazia</span>'}
      </button>`}).join("");const ne=L[a];se("escolha-amuleto").textContent=a==null?"Toque numa vaga para trocar o amuleto":`Qual amuleto fica na vaga ${a+1}?`,se("colecao").innerHTML=mT.map(ie=>{const ce=Ta[ie],D=G[ie],We=L.indexOf(ie);return D?`<button type="button" class="heroi estrelas-${ce.estrelas}${ie===ne?" is-aqui":""}" data-amuleto="${ie}">
          <span class="heroi-retrato"><img src="${gr("amuletos",ie)}" alt="" draggable="false"></span>
          <span class="heroi-nome">${ce.nome}</span><span class="heroi-estrelas">${Nn(ce.estrelas)}</span>
          <span class="heroi-onde">${ie===ne?"Aqui":We>=0?`Vaga ${We+1}`:As(n,"amuletos",ie,D)}</span>
          <span class="colecao-bonus">${ma(Mr(ie,D))}</span></button>`:`<div class="heroi is-falta estrelas-${ce.estrelas}" aria-label="${ce.nome}: ainda não encontrado">
          <span class="heroi-retrato"><img src="${gr("amuletos",ie)}" alt="" draggable="false"></span>
          <span class="heroi-nome">${ce.nome}</span><span class="heroi-estrelas">${Nn(ce.estrelas)}</span><span class="heroi-onde">Na loja</span>
          <span class="colecao-bonus">${ma(Mr(ie,1))}</span></div>`}).join("")}se("vagas").onclick=L=>{const G=L.target.closest("[data-vaga]");if(G){if(L.target.closest("[data-tirar]")){ad(n,a,null)&&(e(n),m());return}a=a===Number(G.dataset.vaga)?null:Number(G.dataset.vaga),m()}},se("colecao").onclick=L=>{const G=L.target.closest("[data-amuleto]");if(!G||G.disabled)return;const k=G.dataset.amuleto||null,ne=r(a,n.amuletosEquipados);if(ne==null){i("Escolha uma vaga");return}k!==n.amuletosEquipados[ne]&&ad(n,ne,k)&&(e(n),m())};let p="herois";for(const L of[1,10])document.querySelector(`[data-preco="${L}"]`).textContent=Rs*L;function v(){const L=xr[p],G=lc(p),k=G[L.destaque];for(const ie of se("loja-abas").children)ie.setAttribute("aria-selected",String(ie.dataset.banner===p));se("banner").dataset.banner=p,se("banner-img").src=`${gn}${L.img}?v=${p==="herois"?Is:Ac}`,se("banner-sobre").textContent=L.sobre,se("banner-titulo").textContent=k.nome;const ne=au[p].chances.find(ie=>ie.tipo===L.destaque).chance;se("banner-chance").textContent=`${String(+(ne*100).toFixed(1)).replace(".",",")}%`,se("tambem-lista").classList.toggle("is-seis",L.tambem.length>3),se("tambem-lista").innerHTML=L.tambem.map(ie=>`<button type="button" class="tambem-heroi estrelas-${G[ie].estrelas}" data-item="${ie}" aria-label="${G[ie].nome}: ver o que faz"><img src="${gr(p,ie)}" alt="" draggable="false"><span class="tambem-nome">${G[ie].nome}<span>${Nn(G[ie].estrelas)}</span></span></button>`).join(""),se("tambem-regra").textContent=L.regra;for(const ie of[1,10])document.querySelector(`[data-giros="${ie}"] span`).textContent=`${L.verbo} ${ie}×`;se("lista-chances").innerHTML=au[p].chances.map(ie=>`<li><span>${ie.tipo==="ouro"?"Bolsa de ouro":`${G[ie.tipo].nome} <span class="estrelas-${G[ie.tipo].estrelas}">${Nn(G[ie.tipo].estrelas)}</span>`}</span><strong>${String(+(ie.chance*100).toFixed(1)).replace(".",",")}%</strong></li>`).join(""),se("chances-texto").textContent=L.chances}se("loja-abas").onclick=L=>{const G=L.target.closest("[data-banner]");!G||G.dataset.banner===p||(p=G.dataset.banner,v())},v();const y=L=>String(+L.toFixed(2)).replace(".",",");function M(L,G){var ce,D;if(L==="amuletos"){const We=Ta[G],Ue=(ce=n.amuletos)==null?void 0:ce[G];return{tipo:"Amuleto · bônus passivo",linhas:[["Bônus",ma(Mr(G,1))],["Por nível",ma(Object.fromEntries(Object.entries(We.bonus).map(([ht,[,Ee]])=>[ht,Ee])))],["Cópias",Kl],["No nível 10",ma(Mr(G,Dc))],["Como usar","Equipe em uma das 3 vagas da aba Relíquias"],...Ue?[["Você tem",As(n,"amuletos",G,Ue)]]:[]]}}if(L==="poderes"){const We=us[G],Ue=(D=n.poderes)==null?void 0:D[G];return{tipo:"Poder da arena",linhas:[["Efeito",ap(G)],["Recarga",`${We.recarga} s`],["Por nível",`+${Math.round(Cp*100)}% de dano, até o nível ${Nc}`],["Cópias",Kl],["Como usar","Coloque numa vaga de Poderes na arena, na Guarnição"],...Ue?[["Você tem",As(n,"poderes",G,Ue)]]:[]]}}const k=Xt[G],ne=n.herois[G];return{tipo:"Herói da guarnição",linhas:[["Ataque",k.gelo?`Jato de gelo: ${y(k.dano)}× o dano da torre; congela por ${y(k.gelo.duracao)} s e deixa o inimigo na metade do ritmo`:k.raizes?`Ramos do chão em todos os inimigos da arena: ${y(k.dano*k.raizes.inicial)}× o dano da torre ao surgir; prendem cada um (não anda nem ataca) e tiram ${y(k.dano*k.raizes.dps)}× por segundo. Inimigo fraco fica preso até ${y(k.raizes.duracao)} s; os mais fortes, menos`:k.podridao?`Podridão: ${y(k.dano)}× o dano da torre; o alvo apodrece e perde ${y(k.dano*k.podridao.dps)}× por segundo durante ${y(k.podridao.duracao)} s. Se morrer podre, contagia até ${k.podridao.alvos} inimigos por perto`:k.fogo?`Chama: ${y(k.dano)}× o dano da torre; queima o alvo e deixa fogo no chão`:`Flecha: ${y(k.dano)}× o dano da torre`],["Ritmo",k.fixo?`${y(k.fixo)} ataque/s, fixo (a Cadência não muda)`:`${y(k.ritmo)}× a Cadência da torre`],...k.especial?[["Especial",k.especial.guerreiros?`${k.especial.nome}: a cada ${k.especial.intervalo} s, ${k.especial.guerreiros.quantos} guerreiros saem do chão e lutam por ${k.especial.guerreiros.vida} s, com ${y(k.dano*k.especial.mult)}× o dano da torre por golpe. O inimigo que luta com eles não anda nem ataca o castelo. O chefe não para e leva só ${Math.round(k.especial.guerreiros.chefe.dano*100)}% de cada golpe`:`${k.especial.nome}: a cada ${k.especial.intervalo} s, ${k.especial.mult}× o dano na arena toda`]]:[],["Por nível",`+${y(nu*100)}% de dano, até o nível ${ba}`],["Cópias",Kl],...ne?[["Você tem",As(n,"herois",G,ne)]]:[]]}}function w(L,G){const k=lc(L)[G],ne=M(L,G);se("detalhe-carta").src=`${gn}cartas/${G}.webp?v=${L==="herois"?Is:Ac}`,se("detalhe-nome").textContent=k.nome,se("detalhe-estrelas").className=`detalhe-estrelas estrelas-${k.estrelas}`,se("detalhe-estrelas").textContent=Nn(k.estrelas),se("detalhe-tipo").textContent=ne.tipo,se("detalhe-lista").innerHTML=ne.linhas.map(([ie,ce])=>`<div><dt>${ie}</dt><dd>${ce}</dd></div>`).join(""),se("detalhe").hidden=!1}se("tambem-lista").onclick=L=>{const G=L.target.closest("[data-item]");G&&w(p,G.dataset.item)},se("banner").onclick=L=>{L.target.closest("#ver-chances")||w(p,xr[p].destaque)},se("detalhe-ok").onclick=()=>{se("detalhe").hidden=!0},se("detalhe").onclick=L=>{L.target===se("detalhe")&&(se("detalhe").hidden=!0)},se("ver-chances").onclick=()=>{se("chances").hidden=!1},se("chances-ok").onclick=()=>{se("chances").hidden=!0};let E=1,_="herois";function b(L,G=p){const k=Y0(n,L,G);if(!k){i(`Faltam cristais: ${Rs*L-n.cristais}`);return}E=L,_=G,e(n),t.definirGuarnicao(n.guarnicao),lt(k),c(),m()}for(const L of document.querySelectorAll("[data-giros]"))L.onclick=()=>b(Number(L.dataset.giros));const C=()=>{const L=new Date;return`${L.getFullYear()}-${L.getMonth()+1}-${L.getDate()}`};se("diario-botao").onclick=()=>{n.diario!==C()&&(n.diario=C(),n.cristais=(n.cristais??0)+Zc,e(n),i(`+${Zc} cristais`))};let A=0;document.querySelector("#vitrine-rosa .banner-castelo-arte").src=`${gn}cenario/castelo-rosa.webp`;const P=()=>{var ne;const L="rosa",G=is[L];if((ne=n.castelosComprados)==null?void 0:ne.includes(L)){se("detalhe-castelo").hidden=!0,ve("castelo");return}else{if(n.cristais<G.preco){i(`Faltam cristais: ${Ps(G.preco-n.cristais)}`);return}if(Date.now()>A){A=Date.now()+3e3,R();return}A=0,n.cristais-=G.preco,n.castelosComprados=[...n.castelosComprados??[],L],mp(n,L),i(`${G.nome} comprado`)}e(n),N(),R(),oe()},N=()=>{t.definirCastelo(ih(n),!0),t.definirFundo(rh(n),!0)};se("vitrine-botao").onclick=P,se("castelo-detalhe-botao").onclick=P,document.querySelector("#vitrine-rosa .banner-castelo").onclick=L=>{L.target.closest("#vitrine-botao")||(se("detalhe-castelo").hidden=!1)},se("castelo-detalhe-ok").onclick=()=>{se("detalhe-castelo").hidden=!0},se("detalhe-castelo").onclick=L=>{L.target===se("detalhe-castelo")&&(se("detalhe-castelo").hidden=!0)},document.querySelector(".castelo-previa-arena").src=`${gn}cenario/arena-rosa-primavera.jpg`,document.querySelector(".castelo-previa-castelo").src=`${gn}cenario/castelo-rosa.webp`;function R(){var We;const L="rosa",G=is[L],k=(We=n.castelosComprados)==null?void 0:We.includes(L),ne=k&&f0(n,L)!=="nada",ie=!k&&Date.now()<=A,ce=k?"Escolher no Perfil":ie?"Confirmar compra":`Comprar · <span class="cristal" aria-hidden="true"></span> ${Ps(G.preco)}`;for(const Ue of[se("vitrine-botao"),se("castelo-detalhe-botao")])Ue.dataset.texto!==ce&&(Ue.dataset.texto=ce,Ue.innerHTML=ce),Ue.classList.toggle("is-confirmar",ie),Ue.classList.toggle("is-equipado",!!ne),Ue.disabled=!k&&!0&&n.cristais<G.preco;const D=k?ne?"Equipado":"No seu Perfil":"À venda";se("vitrine-sub").textContent!==D&&(se("vitrine-sub").textContent=D),se("vitrine-rosa").classList.toggle("is-equipado",!!ne)}function z(){const L=n.diario===C(),G=se("diario-botao");G.disabled=L,G.textContent=L?"Resgatado":"Resgatar",se("diario").classList.toggle("is-pronto",!L),document.querySelector('[data-aba="loja"]').classList.toggle("tem-aviso",!L);let k=`+${Zc} cristais`;if(L){const ne=new Date;ne.setHours(24,0,0,0);const ie=Math.ceil((ne-Date.now())/6e4);k=`Próximo em ${ie>=60?`${Math.floor(ie/60)} h ${ie%60} min`:`${ie} min`}`}se("diario-sub").textContent!==k&&(se("diario-sub").textContent=k)}const W=()=>{var L;return(L=n.herois)!=null&&L[n.avatar]?n.avatar:Zl.find(G=>{var k;return(k=n.herois)==null?void 0:k[G]})??"verde"},q=["castelo-nivel1","castelo-cartoon","castelo-nivel3","castelo-nivel4"],V='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 L10 17 L19 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11 V8 a5 5 0 0 1 10 0 V11" fill="none" stroke="currentColor" stroke-width="3"/><rect x="4.5" y="11" width="15" height="10" rx="2.5" fill="currentColor"/></svg>';let B="avatar",K=null;const te=()=>n.nome||"Defensor";function oe(){const L=W();se("avatar-img").dataset.id!==L&&(se("avatar-img").dataset.id=L,se("avatar-img").src=Xo(L)),se("avatar").setAttribute("aria-label",`Perfil de ${te()}`)}function _e(){const L=ah(n.estagio),G=n.castelosComprados??[];if(B==="avatar")return Zl.map(ce=>{var D;return{id:ce,nome:Xt[ce].nome,img:Xo(ce),tem:!!((D=n.herois)!=null&&D[ce]),falta:"Convoque na Loja"}});const k=Object.entries(is),ne=ce=>`${gn}cenario/${ce?`castelo-${ce}`:q[sh(n)]}.webp`,ie=ce=>{var D;return`${gn}cenario/arena-${ce&&((D=is[ce])!=null&&D.arena)?`${is[ce].arena}-`:""}${L}.jpg`};return B==="castelo"?[{id:null,nome:"Do nível",castelo:ne(null),arena:ie(K.arena),tem:!0},...k.map(([ce,D])=>({id:ce,nome:D.nome,castelo:ne(ce),arena:ie(K.arena),tem:G.includes(ce),falta:"Compre na Loja"}))]:[{id:null,nome:"Estações",castelo:ne(K.castelo),arena:ie(null),tem:!0},...k.filter(([,ce])=>ce.arena).map(([ce,D])=>({id:ce,nome:`Das ${D.nome.replace(/^Castelo d[aeo]s? /,"")}`,castelo:ne(K.castelo),arena:ie(ce),tem:G.includes(ce),falta:`Vem com o ${D.nome}`}))]}function J(){if(oe(),!K)return;const L=Xo(K.avatar);se("perfil-foto-img").getAttribute("src")!==L&&(se("perfil-foto-img").src=L),se("perfil-recorde").textContent=`Recorde: nível ${n.recorde.estagio}`;for(const ne of se("perfil-abas").children)ne.setAttribute("aria-selected",String(ne.dataset.perfilAba===B));const G=K[B];se("perfil-grade").innerHTML=_e().map(ne=>{const ie=ne.tem&&ne.id===G;return`<button type="button" class="perfil-item${ne.tem?"":" is-bloqueado"}" role="radio" aria-checked="${ie}" data-item="${ne.id??""}" data-tem="${ne.tem}" data-falta="${ne.falta??""}" aria-label="${ne.nome}${ne.tem?"":" (bloqueado)"}">
        <span class="perfil-item-arte${ne.arena?" is-cena":""}"${ne.arena?` style="--fundo: url('${ne.arena}')"`:""}><img${ne.arena?' class="cena-castelo"':""} src="${ne.castelo??ne.img}" alt="" draggable="false">${ie?`<span class="perfil-item-ok">${V}</span>`:ne.tem?"":`<span class="perfil-item-cadeado">${X}</span>`}</span>${ne.nome}</button>`}).join("");const k=se("perfil-nome").value.trim();se("perfil-aplicar").disabled=K.avatar===W()&&K.castelo===(n.casteloEquipado??null)&&K.arena===(n.arenaEquipada??null)&&(k||"Defensor")===te()}function ve(L="avatar"){K={avatar:W(),castelo:n.casteloEquipado??null,arena:n.arenaEquipada??null},B=L,se("perfil-nome").value=te(),se("perfil").hidden=!1,J(),se("perfil-grade").scrollTop=0}let De=0;const Ke=L=>{se("perfil-dica").textContent=L,se("perfil-dica").hidden=!1,clearTimeout(De),De=setTimeout(()=>{se("perfil-dica").hidden=!0},1800)},Re=()=>{se("perfil").hidden=!0,K=null};se("avatar").onclick=()=>ve("avatar"),se("perfil-fechar").onclick=Re,se("perfil").onclick=L=>{L.target===se("perfil")&&Re()},se("perfil-abas").onclick=L=>{const G=L.target.closest("[data-perfil-aba]");G&&(B=G.dataset.perfilAba,J(),se("perfil-grade").scrollTop=0)},se("perfil-grade").onclick=L=>{const G=L.target.closest("[data-item]");if(G){if(G.dataset.tem!=="true"){Ke(G.dataset.falta);return}K[B]=G.dataset.item||null,J()}},se("perfil-nome").oninput=()=>J(),se("perfil-nome").onkeydown=L=>{L.key==="Enter"&&L.target.blur()},se("perfil-aplicar").onclick=()=>{n.avatar=K.avatar,n.casteloEquipado=K.castelo,n.arenaEquipada=K.arena,n.nome=se("perfil-nome").value.trim().slice(0,16)||"Defensor",e(n),N(),R(),Re(),oe()},oe(),se("resgate").onsubmit=L=>{L.preventDefault();const G=se("resgate-codigo"),k=fT(n,G.value);se("resgate-msg").textContent=k.msg,se("resgate-msg").classList.toggle("is-ok",k.ok),k.ok&&(G.value="",G.blur(),e(n),k.premio.castelo?be({castelo:k.premio.castelo}):i(k.msg))};let $e=0,bt=[];const qe=L=>!!L.castelo||L.tipo!=="ouro"&&pa(L).estrelas===5;function lt(L){L=[...L.filter(k=>!qe(k)),...L.filter(qe)],bt=L,$e=Math.max(0,...L.map(k=>k.tipo==="ouro"?0:pa(k).estrelas));const G=document.querySelector(".resultado");G.className=`resultado${L.length>1?" is-dez":""} is-virando`,se("resultado-titulo").textContent=L.length>1?"Toque nas cartas para virar":"Toque na carta para virar",se("premios").innerHTML=L.map((k,ne)=>{const ie=`style="animation-delay:${ne*70}ms"`,ce=k.tipo==="ouro"?0:pa(k).estrelas,D=ce?`estrelas-${ce}`:"is-ouro",We=ce?`${ce} estrelas`:"bolsa de ouro";let Ue;if(!ce)Ue=`<span class="premio is-ouro"><span class="moeda grande" aria-hidden="true"></span><span class="premio-nome">${Gt(k.ouro)}</span><span class="premio-sub">ouro</span></span>`;else if(pT.has(k.tipo)){const ht=pa(k);Ue=`<span class="premio premio-arte estrelas-${ce}">
          <img src="${gn}cartas/${k.tipo}.webp?v=${Is}" alt="${ht.nome}" draggable="false">
          <span class="premio-faixa">${k.maximo?`+${Gt(k.ouro)} ouro`:k.novo?"Novo":k.subiu?`Nv ${k.nivel}!`:`+1 · ${k.copias}/${k.precisa}`}</span>
        </span>`}else{const ht=pa(k);Ue=`<span class="premio estrelas-${ce}">
          <span class="premio-retrato"><img src="${k.banner&&k.banner!=="herois"?gr(k.banner,k.tipo):Xo(k.tipo)}" alt="" draggable="false"></span>
          <span class="premio-nome">${ht.nome}</span>
          <span class="premio-sub">${k.maximo?`+${Gt(k.ouro)} ouro`:k.novo?"Novo":k.subiu?`Nv ${k.nivel}!`:`+1 · ${k.copias}/${k.precisa}`}</span>
          <span class="premio-estrelas">${Nn(ce)}</span>
        </span>`}return`<button type="button" class="carta ${D}" data-i="${ne}" data-raridade="${ce}" aria-label="Carta de costas, ${We}. Toque para virar" ${ie}>
        <span class="carta-dentro"><span class="carta-costas" aria-hidden="true"><span class="carta-selo"></span></span>${Ue}</span>
      </button>`}).join(""),se("resultado-mais").textContent=`${xr[_].verbo} ${E}× · ${Rs*E}`,se("resultado").hidden=!1}function pt(L){if(L.classList.contains("is-virada"))return;L.classList.add("is-virada"),L.removeAttribute("aria-label");const G=document.querySelector(".resultado");L.dataset.raridade==="5"&&G.classList.add("melhor-5");const k=bt[Number(L.dataset.i)],ne=L.dataset.raridade==="5"?[...se("premios").querySelectorAll(".carta:not(.is-virada)")]:[];ne.forEach((ie,ce)=>setTimeout(()=>pt(ie),120+ce*60)),k&&k.tipo!=="ouro"&&setTimeout(()=>be(k),380+(ne.length?120+ne.length*60:0)),se("premios").querySelector(".carta:not(.is-virada)")||(G.classList.remove("is-virando"),se("resultado-titulo").textContent=$e===5?"Lendário":$e?xr[_].ganhou:"Bolsa de ouro")}se("premios").addEventListener("click",L=>{const G=L.target.closest(".carta");G&&pt(G)}),se("resultado-virar").onclick=()=>se("premios").querySelectorAll(".carta:not(.is-virada)").forEach((L,G)=>setTimeout(()=>pt(L),G*60)),se("resultado-ok").onclick=()=>{se("resultado").hidden=!0};const ae=[];function be(L){const G=qe(L)?-1:ae.findIndex((k,ne)=>ne>0&&qe(k));G>0?ae.splice(G,0,L):ae.push(L),ae.length===1?(se("carta-grande").hidden=!1,xe(!0)):xe(!1)}function xe(L){var ce,D;const G=se("carta-grande-pilha"),k=ae[0];for(const We of G.querySelectorAll(".cg-atras"))We.remove();const ne=Math.min(ae.length-1,3);for(let We=ne;We>=1;We--)G.insertAdjacentHTML("afterbegin",`<span class="cg-atras" style="--k:${We}" aria-hidden="true"></span>`);if(L&&k.castelo)(ce=G.querySelector(".cg-frente"))==null||ce.remove(),G.insertAdjacentHTML("beforeend",`<div class="cg-frente estrelas-5 cg-castelo">
        <img src="${gn}cenario/castelo-${k.castelo}.webp" alt="" draggable="false">
        <div class="cg-texto"><strong>${is[k.castelo].nome}</strong><span class="cg-estrelas">${Nn(5)}</span><span class="cg-sub">Castelo e arena das rosas</span></div>
      </div>`);else if(L){(D=G.querySelector(".cg-frente"))==null||D.remove();const We=pa(k),Ue=k.maximo?`+${Gt(k.ouro)} ouro`:k.novo?xr[k.banner??"herois"].novo:k.subiu?`Subiu para o nível ${k.nivel}`:`+1 cópia · ${k.copias}/${k.precisa} para o nível ${k.nivel+1}`;G.insertAdjacentHTML("beforeend",`<div class="cg-frente estrelas-${We.estrelas}">
        <img src="${gn}cartas/${k.tipo}.webp?v=${Is}" alt="" draggable="false">
        <div class="cg-texto"><strong>${We.nome}</strong><span class="cg-estrelas">${Nn(We.estrelas)}</span><span class="cg-sub">${Ue}</span></div>
      </div>`)}const ie=ae.length-1;se("carta-grande-dica").textContent=ie?`Toque para ver a próxima · faltam ${ie}`:"Toque para fechar"}let we=!1;return se("carta-grande").onclick=()=>{var L;we||!ae.length||(we=!0,(L=se("carta-grande-pilha").querySelector(".cg-frente"))==null||L.classList.add("is-saindo"),setTimeout(()=>{we=!1;const G=ae.shift();G!=null&&G.castelo&&N(),ae.length?xe(!0):(se("carta-grande").hidden=!0,se("carta-grande-pilha").innerHTML="")},260))},se("resultado-mais").onclick=()=>b(E,_),t.definirGuarnicao(n.guarnicao),c(),m(),{atualizar(){var D;const L=n.guarnicao[s];if(L&&!se("ficha").hidden)for(const[We,Ue]of g(L)){const ht=se("ficha").querySelector(`[data-status="${We}"]`);ht&&ht.textContent!==Ue&&(ht.textContent=Ue)}const G=p==="herois"?n:((D=n.garantias)==null?void 0:D[p])??{},k=Math.max(1,Ap-(G.semLendario??0)),ne=Math.max(1,wp-(G.semRaro??0)),ie=Math.max(1,Rp-(G.semComum??0));se("garantia").innerHTML=`Garantido: 3★ em <strong>${ie}</strong> · 4★ em <strong>${ne}</strong> · 5★ em <strong>${k}</strong> ${k===1?"giro":"giros"}`,z(),R();const ce=Ps(n.cristais??0);se("cristais").textContent=ce,se("cristais-loja").textContent=ce;for(const We of document.querySelectorAll("[data-giros]"))We.disabled=n.cristais<Rs*Number(We.dataset.giros);se("resultado-mais").disabled=n.cristais<Rs*E},trocouSave(L){n=L,s=a=u=null,h=!1,t.definirGuarnicao(n.guarnicao),c(),m(),oe()}}}function yT(n){n.sons.length&&n.sons.splice(0)}const tt=n=>document.getElementById(n);function Wa(){const n=navigator.standalone||matchMedia("(display-mode: standalone)").matches,e=document.documentElement,i=innerHeight>=innerWidth?Math.max(screen.width,screen.height):Math.min(screen.width,screen.height);e.classList.toggle("modo-app",n);const s=n&&i-innerHeight>20;e.classList.toggle("app-curto",s),s&&bT(),ST(n,s)}function ST(n,e){let t=document.querySelector(".diagnostico-tela");if(!n||!e){t==null||t.remove();return}t||(t=document.createElement("div"),t.className="diagnostico-tela",document.body.append(t));const i=document.createElement("div");i.style.cssText="position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);top:0;bottom:0",document.body.append(i);const s=getComputedStyle(i),a=i.getBoundingClientRect().height;i.remove(),t.textContent=`tela ${screen.height} · janela ${innerHeight} · vv ${Math.round((visualViewport==null?void 0:visualViewport.height)??0)} · doc ${document.documentElement.clientHeight} · fixo ${Math.round(a)} · seg ${parseFloat(s.paddingTop)}/${parseFloat(s.paddingBottom)} · rola ${scrollY}`}let wc=0;function bT(){if(wc>=3)return;wc++;const n=document.querySelector('meta[name="viewport"]'),e=n.getAttribute("content");n.setAttribute("content",e.replace("initial-scale=1","initial-scale=1.0001")),requestAnimationFrame(()=>{n.setAttribute("content",e),setTimeout(Wa,250)})}Wa();addEventListener("resize",Wa);addEventListener("orientationchange",()=>setTimeout(Wa,300));addEventListener("pageshow",()=>{wc=0,Wa()});document.addEventListener("visibilitychange",()=>{document.hidden||(wc=0,setTimeout(Wa,100))});let{save:Je,fora:op}=lT(),rn=Dp(Je);const Xa=cE(tt("campo")),ET=MT({save:Je,salvar:zn,cena:Xa,avisar:n=>{rn.aviso={texto:n,ate:rn.tempo+1.8}}});Je.avisoCompensacao&&(delete Je.avisoCompensacao,zn(Je),rn.aviso={texto:"+500 cristais de compensação pelo erro nas garantias da loja",ate:rn.tempo+5});Number.isInteger(Je.castelo)||(Je.castelo=sh(Je));Xa.definirCastelo(ih(Je),!1);Xa.definirFundo(rh(Je),!1);let cp=0;function TT(){const n=sh(Je);if(n<=Je.castelo)return;Je.castelo=n,zn(Je),ih(Je)===n&&Xa.definirCastelo(n,!0),tt("castelo-nome").textContent=pp[n].nome;const e=tt("castelo-subiu");e.hidden=!1,e.classList.remove("is-ativo"),e.offsetWidth,e.classList.add("is-ativo"),clearTimeout(cp),cp=setTimeout(()=>{e.hidden=!0,e.classList.remove("is-ativo")},3600)}function AT(n){if(n<30)return;const e=F0(Je,Math.min(n,jh));if(!e.ouro&&!e.ondas&&e.onda===Je.onda)return;Je.ouro+=e.ouro,Je.mortos+=e.mortos,Je.estagio=e.estagio,Je.onda=e.onda,Je.aguardandoChefe=e.aguardandoChefe,qi(e.estagio,e.onda)>qi(Je.recorde.estagio,Je.recorde.onda)&&(Je.recorde={estagio:e.estagio,onda:e.onda}),rn=Dp(Je),zn(Je);const t=[`Você ficou fora por ${wT(n)}${n>jh?" (contam até 12 h)":""}.`,`Sua torre derrotou ${Ps(e.mortos)} inimigos e juntou ${Gt(e.ouro)} de ouro.`];e.ondas&&t.push(`Avançou ${e.ondas} ${e.ondas===1?"onda":"ondas"}: agora no nível ${fp(e.estagio)}.`),tt("ausencia-texto").textContent=t.join(" "),tt("ausencia").hidden=!1}tt("ausencia-ok").onclick=()=>{tt("ausencia").hidden=!0};function wT(n){const e=Math.floor(n/3600),t=Math.floor(n%3600/60);return e?`${e} h${t?` ${t} min`:""}`:`${Math.max(1,t)} min`}const En=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,RT={chuva:En('<path d="M6 3v8M12 2v10M18 3v8"/><path d="M4 9l2 2 2-2M10 10l2 2 2-2M16 9l2 2 2-2"/><path d="M5 16l2 5M11 15l2 6M17 16l2 5"/>'),oleo:En('<path d="M12 3c3 4 5 6.5 5 9.5a5 5 0 0 1-10 0C7 9.5 9 7 12 3z"/><path d="M10 14a2 2 0 0 0 2 2"/>'),bencao:En('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>'),ataque:En('<path d="M14.5 4.5L20 4l-.5 5.5L9 20l-3-3z"/><path d="M5 15l4 4M4 20l2-2"/>'),saude:En('<path d="M4 21V9l2-1V5h2v2h2V5h4v2h2V5h2v3l2 1v12z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>'),guarnicao:En('<circle cx="12" cy="7" r="3"/><path d="M6 21v-3a6 6 0 0 1 12 0v3"/><path d="M19 4c2 2.5 2 6.5 0 9"/>'),reliquias:En('<path d="M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7z"/><path d="M12 8v8M9 11h6"/>'),mercado:En('<path d="M4 9h16l-1.5 11h-13z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>'),regeneracao:En('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M12 9v6M9 12h6"/>'),critico:En('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'),fatorCritico:En('<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'),alcance:En('<ellipse cx="12" cy="12" rx="9" ry="5" stroke-dasharray="3 2.5"/><ellipse cx="12" cy="12" rx="3.5" ry="2"/>'),velocidade:En('<path d="M4 20L15 9"/><path d="M15 9l-1-4 5-1-1 5z"/><path d="M8 20l7-7M4 16l7-7"/>')};let lp="";function c0(){const n=N0(Je);n.join()!==lp&&(lp=n.join(),tt("habilidades").innerHTML=n.map(e=>{const t=en[e];return`
  <button type="button" class="habilidade" data-hab="${e}" aria-label="${t.nome}: ${t.descricao}">
    <img class="habilidade-arte" src="/bastiao/poderes/${e}.webp?v=2" alt="" draggable="false">
    <span class="habilidade-recarga"></span>
  </button>`}).join("")+`
  <button type="button" class="habilidade auto" id="auto" aria-pressed="false" aria-label="Usar habilidades sozinho">
    <span class="auto-rotulo">Auto</span>
    <span class="auto-marca">${En('<path d="M5 12l5 5 9-10"/>')}</span>
  </button>`)}c0();tt("habilidades").onclick=n=>{const e=n.target.closest("[data-hab]");if(e){ws(rn,e.dataset.hab);return}n.target.closest("#auto")&&(Je.autoHabilidades=!Je.autoHabilidades,zn(Je))};tt("melhorias").innerHTML=Object.entries(ls).map(([n,e])=>`
  <div class="melhoria">
    <img class="melhoria-icone" src="/bastiao/melhorias/${n}.webp?v=2" alt="" draggable="false">
    <div class="melhoria-texto"><p class="melhoria-nome">${e.nome}</p><p class="melhoria-valor" data-valor="${n}"></p></div>
    <p class="melhoria-nivel" data-nivel="${n}"></p>
    <button type="button" class="comprar" data-comprar="${n}"><span class="moeda" aria-hidden="true"></span><span data-custo="${n}"></span></button>
  </div>`).join("");tt("extras-lista").innerHTML=Object.entries(lh).map(([n,e])=>`
  <div class="melhoria">
    <img class="melhoria-icone" src="/bastiao/extras/${n}.webp" alt="" draggable="false">
    <div class="melhoria-texto"><p class="melhoria-nome">${e.nome}</p><p class="melhoria-valor extra-valor" data-extra-valor="${n}"></p></div>
    <button type="button" class="comprar comprar-onix" data-extra="${n}"><span class="onix" aria-hidden="true"></span><span data-extra-custo="${n}"></span></button>
  </div>`).join("");tt("onix-chefe").textContent=iu;tt("extras-lista").onclick=n=>{const e=n.target.closest("[data-extra]");e&&$0(rn,e.dataset.extra)&&(zn(Je),qc())};tt("melhorias-abas").onclick=n=>{const e=n.target.closest("[data-secao]");if(!e)return;const t=e.dataset.secao==="extra";for(const i of tt("melhorias-abas").children)i.setAttribute("aria-selected",String(i===e));tt("multiplo").hidden=t,tt("melhorias").hidden=t,tt("extras").hidden=!t,tt("melhorias-abas").parentElement.scrollTop=0};function CT(){tt("onix-topo").textContent=tt("onix").textContent=Ps(Je.onix??0);for(const[n,e]of Object.entries(lh)){const t=uh(Je,n),i=t>=cc,s=Pp(t),a=o=>`${e.menos?"−":"+"}${Math.round(e.passo*o*100)}%`;document.querySelector(`[data-extra-valor="${n}"]`).textContent=`${a(t)} ${e.efeito} (máx. ${a(cc)})`,document.querySelector(`[data-extra-custo="${n}"]`).textContent=i?"Máx":s;const r=document.querySelector(`[data-extra="${n}"]`);r.classList.toggle("is-max",i),r.disabled=i||(Je.onix??0)<s,r.setAttribute("aria-label",i?`${e.nome}: no máximo`:`Comprar ${e.nome}: ${a(1)} por ${s} ônix`)}}for(const n of document.querySelectorAll("[data-icone]"))n.innerHTML=RT[n.dataset.icone];tt("abas").onclick=n=>{n.target.closest('[aria-disabled="true"]')&&(rn.aviso={texto:"Em breve",ate:rn.tempo+1.6})};const PT={primavera:"Primavera",verao:"Verão",outono:"Outono",inverno:"Inverno"};let Ls=1;function Xh(){const n=Ca(Je.recorde.estagio).capitulo,e=(Ls-1)*ac;tt("fases-capitulo").textContent=`Capítulo ${Ls}`,tt("fases-estacao").textContent=PT[ah(e+1)],tt("fases-antes").disabled=Ls<=1,tt("fases-depois").disabled=Ls>=n,tt("fases-grade").innerHTML=Array.from({length:ac},(t,i)=>{const s=e+i+1,a=s===Je.estagio,r=s>Je.recorde.estagio;return`<button type="button" class="fase${a?" is-atual":""}" data-fase="${s}" ${r?"disabled":""} ${a?'aria-current="true"':""} aria-label="Fase ${i+1}${a?", a atual":r?", ainda não alcançada":""}">${i+1}</button>`}).join("")}tt("etapa-botao").onclick=()=>{Ls=Ca(Je.estagio).capitulo,Xh(),tt("fases").hidden=!1};tt("fases-antes").onclick=()=>{Ls--,Xh()};tt("fases-depois").onclick=()=>{Ls++,Xh()};tt("fases-grade").onclick=n=>{const e=n.target.closest("[data-fase]");!e||e.disabled||(X0(rn,Number(e.dataset.fase))&&(zn(Je),qc()),tt("fases").hidden=!0)};tt("fases-ok").onclick=()=>{tt("fases").hidden=!0};tt("fases").onclick=n=>{n.target===tt("fases")&&(tt("fases").hidden=!0)};tt("desafiar").onclick=()=>{W0(rn),zn(Je)};let Ir="1";tt("multiplo").onclick=n=>{const e=n.target.closest("[data-mult]");if(e){Ir=e.dataset.mult;for(const t of tt("multiplo").children)t.setAttribute("aria-checked",String(t===e))}};function l0(n){const e=ls[n].maximo,t=Ir==="max"?1/0:Number(Ir);let i=Je.niveis[n],s=0,a=0;for(;a<t&&(!e||i<e);){const r=Ql(n,i);if(Ir==="max"&&s+r>Je.ouro||(s+=r,i++,a++,a>5e3))break}return{total:a?s:Ql(n,Je.niveis[n]),vezes:a}}tt("melhorias").onclick=n=>{const e=n.target.closest("[data-comprar]");if(!e)return;const t=e.dataset.comprar,{total:i,vezes:s}=l0(t);if(!(!s||i>Je.ouro)){for(let a=0;a<s;a++)q0(rn,t);zn(Je)}};function IT(n){const e=Je.niveis;if(n==="ataque")return Gt(Zr(Je));if(n==="saude")return Gt(Wn(Je));const t=(i,s=2)=>i.toFixed(s).replace(".",",");return n==="regeneracao"?`${Gt(Wn(Je)*su(Je))}/s · ${t(su(Je)*100,2)}%`:n==="critico"?`${t(os(Je)*100)}%`:n==="fatorCritico"?`×${t(Hi(e))}`:n==="alcance"?`${t(T0(oc(e)),1)} m`:`+${Math.round((Ic(e)-1)*100)}%`}function qc(){const n=Je,e=rn;TT(),Xa.definirFundo(rh(n),!0),ET.atualizar(),tt("etapa").textContent=fp(n.estagio),tt("etapa-botao").setAttribute("aria-label",`Capítulo ${Ca(n.estagio).capitulo}, fase ${Ca(n.estagio).nivel}. Trocar`),tt("etapa-onda").textContent=di(n.onda)?"Chefe":`Onda ${n.onda}/${$i-1}`,tt("ouro").textContent=Gt(n.ouro),CT();const t=tt("chefe");t.hidden=e.tempoChefe==null,e.tempoChefe!=null&&(t.textContent=`Chefe · ${Math.ceil(Math.max(0,e.tempoChefe))} s`),tt("desafiar").hidden=!n.aguardandoChefe||e.tempoChefe!=null;const i=tt("aviso");i.hidden=!(e.aviso&&e.aviso.ate>e.tempo),i.hidden||(i.textContent=e.aviso.texto),c0();for(const s of document.querySelectorAll("[data-hab]")){const a=s.dataset.hab,r=e.recargas[a]??0,o=hh(n,a);s.disabled=r>0,s.style.setProperty("--recarga",`${Math.min(100,r/o*100)}%`),s.querySelector(".habilidade-recarga").textContent=r>0?Math.ceil(r):""}tt("auto").setAttribute("aria-pressed",String(n.autoHabilidades));for(const s of Object.keys(ls)){const a=ls[s].maximo,r=n.niveis[s],o=a&&r>=a,{total:l,vezes:c}=l0(s);document.querySelector(`[data-nivel="${s}"]`).textContent=`Nível ${r}`,document.querySelector(`[data-valor="${s}"]`).textContent=IT(s);const u=document.querySelector(`[data-comprar="${s}"]`);u.classList.toggle("is-max",!!o),document.querySelector(`[data-custo="${s}"]`).textContent=o?"Máx":Gt(l)+(Ir!=="1"&&c>1?` ×${c}`:""),u.disabled=o||!c||l>n.ouro}}let th=performance.now(),Er=0,up=0,hp=0,nh=Date.now();function Rc(){const n=Date.now(),e=(n-nh)/1e3;nh=n,!(e<1)&&(th=performance.now(),Er=0,u0(e))}function u0(n){if(n>=30){AT(n);return}for(let e=0;e<n*60;e++)Op(rn,1/60),rn.sons.length=0;rn.textos=[]}function h0(n){for(Rc(),Er+=Math.max(0,Math.min(1,(n-th)/1e3)),th=n;Er>=1/60;)Op(rn,1/60),Er-=1/60;yT(rn),Xa.desenhar(rn,Wn(Je),Er*60),n-hp>100&&(qc(),hp=n),n-up>5e3&&(zn(Je),up=n),requestAnimationFrame(h0)}document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?(Rc(),zn(Je)):(Rc(),d0())});window.addEventListener("pageshow",n=>{n.persisted&&Rc()});window.addEventListener("pagehide",()=>zn(Je,nh));const d0=()=>oT(()=>(zn(Je),tt("ausencia").hidden?null:tt("ausencia-texto").textContent)),dp=cT();dp&&(tt("ausencia-texto").textContent=dp,tt("ausencia").hidden=!1);op>=1&&u0(op);d0();qc();requestAnimationFrame(h0);
