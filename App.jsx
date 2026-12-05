import React, { useState, useEffect, useRef } from "react";
import { FILES, signUpMan, signUpWoman } from "./lib.js";

/* ── GLOBAL STYLES ── */
const G = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700;900&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-thumb{background:#C9A84C;border-radius:3px;}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes wordSwap{0%{opacity:0;transform:translateY(10px)}15%{opacity:1;transform:translateY(0)}85%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-10px)}}
@keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes glow{0%,100%{box-shadow:0 0 20px rgba(201,168,76,0.3)}50%{box-shadow:0 0 50px rgba(201,168,76,0.6)}}
.gbtn{background:linear-gradient(90deg,#C9A84C,#E8C96A,#C9A84C);background-size:200% auto;animation:shimmer 3s linear infinite;border:none;border-radius:13px;color:#0a0a0a;font-weight:900;cursor:pointer;font-family:'Cormorant Garamond',serif;letter-spacing:2px;transition:transform .2s,box-shadow .2s;}
.gbtn:hover{transform:translateY(-2px);box-shadow:0 12px 40px rgba(201,168,76,0.4);}
.xbtn{background:transparent;border:1px solid rgba(201,168,76,0.4);border-radius:13px;color:#C9A84C;font-weight:700;cursor:pointer;letter-spacing:1.5px;transition:all .2s;font-family:'Lato',sans-serif;}
.xbtn:hover{background:rgba(201,168,76,0.1);border-color:#C9A84C;}
.mcard{transition:all .3s ease;}
.mcard:hover{transform:translateY(-5px)!important;box-shadow:0 18px 50px rgba(201,168,76,0.18)!important;border-color:rgba(201,168,76,0.45)!important;}
.dc:hover .dov{opacity:1!important;}
.dc:hover img{transform:scale(1.06)!important;}
input::placeholder,textarea::placeholder{color:#383838;}
textarea{resize:none;}
`;

/* ── DATA ── */
const MEN = [
  {id:1,name:"Alessandro",age:34,city:"Rome",flag:"🇮🇹",photo:"https://i.pravatar.cc/400?img=11",photos:["https://i.pravatar.cc/800?img=11","https://i.pravatar.cc/800?img=12","https://i.pravatar.cc/800?img=13"],assets:{voiture:true,moto:true,appartement:true,piscine:true,hotel:false,hotel_avec:false,maison_vacances:true},prefs:["Romantique","Culture"],rating:4.9,reviews:47,verified:true,bio:"Entrepreneur passionné par l'art et la gastronomie. Je connais chaque ruelle secrète de Rome.",vehicule:"BMW Série 5",motoDesc:"Ducati Monster",apptDesc:"Trastevere, centre historique",piscineDesc:"Terrasse privée vue toits",maisonDesc:"Villa Toscane avec jardin",dispo:["Juin","Juillet","Août"]},
  {id:2,name:"Rafael",age:29,city:"Barcelone",flag:"🇪🇸",photo:"https://i.pravatar.cc/400?img=15",photos:["https://i.pravatar.cc/800?img=15","https://i.pravatar.cc/800?img=16","https://i.pravatar.cc/800?img=17"],assets:{voiture:true,moto:false,appartement:false,piscine:true,hotel:true,hotel_avec:true,maison_vacances:false},prefs:["Soirées","Plage"],rating:4.7,reviews:31,verified:true,bio:"Chef cuisinier, je te ferai vivre la Méditerranée comme jamais.",vehicule:"Audi A5",piscineDesc:"Rooftop privé",hotelNom:"Hotel Arts ★★★★★",hotelAvecDesc:"Suite privée réservée pour vous",dispo:["Juillet","Août","Septembre"]},
  {id:3,name:"Dimitri",age:36,city:"Santorini",flag:"🇬🇷",photo:"https://i.pravatar.cc/400?img=59",photos:["https://i.pravatar.cc/800?img=59","https://i.pravatar.cc/800?img=60","https://i.pravatar.cc/800?img=61"],assets:{voiture:false,moto:true,appartement:true,piscine:true,hotel:true,hotel_avec:true,maison_vacances:true},prefs:["Luxe","Plage"],rating:5.0,reviews:89,verified:true,bio:"Propriétaire d'une villa avec vue mer, je vis le luxe au quotidien.",motoDesc:"Harley-Davidson Sportster",apptDesc:"Villa piscine à débordement",piscineDesc:"Piscine vue mer",hotelNom:"Canaves Oia ★★★★★",hotelAvecDesc:"Suite junior avec terrasse panoramique",maisonDesc:"Maison de vacances à Mykonos",dispo:["Mai","Juin","Juillet","Août"]},
  {id:4,name:"Malik",age:31,city:"Marrakech",flag:"🇲🇦",photo:"https://i.pravatar.cc/400?img=52",photos:["https://i.pravatar.cc/800?img=52","https://i.pravatar.cc/800?img=53","https://i.pravatar.cc/800?img=54"],assets:{voiture:true,moto:true,appartement:true,piscine:false,hotel:true,hotel_avec:false,maison_vacances:true},prefs:["Culture","Romantique"],rating:4.8,reviews:56,verified:false,bio:"Guide culturel, connaisseur des secrets de la médina et du désert.",vehicule:"Range Rover",motoDesc:"Royal Enfield Classic",apptDesc:"Riad privé médina",hotelNom:"La Mamounia ★★★★★",maisonDesc:"Dar dans l'Atlas avec vue montagne",dispo:["Avril","Mai","Octobre"]},
  {id:5,name:"Jordan",age:27,city:"Miami",flag:"🇺🇸",photo:"https://i.pravatar.cc/400?img=68",photos:["https://i.pravatar.cc/800?img=68","https://i.pravatar.cc/800?img=69","https://i.pravatar.cc/800?img=70"],assets:{voiture:true,moto:false,appartement:true,piscine:true,hotel:false,hotel_avec:false,maison_vacances:false},prefs:["Soirées","Aventure"],rating:4.6,reviews:28,verified:true,bio:"DJ et entrepreneur, Miami by night n'aura plus de secrets pour toi.",vehicule:"Porsche 911",apptDesc:"Penthouse South Beach",piscineDesc:"Pool rooftop vue océan",dispo:["Janvier","Février","Décembre"]},
  {id:6,name:"Kenji",age:33,city:"Tokyo",flag:"🇯🇵",photo:"https://i.pravatar.cc/400?img=62",photos:["https://i.pravatar.cc/800?img=62","https://i.pravatar.cc/800?img=63","https://i.pravatar.cc/800?img=64"],assets:{voiture:false,moto:true,appartement:true,piscine:false,hotel:true,hotel_avec:true,maison_vacances:false},prefs:["Culture","Romantique"],rating:4.9,reviews:62,verified:true,bio:"Architecte amoureux de sa ville, prêt à te faire vivre le Japon authentique.",motoDesc:"Honda CB650R",apptDesc:"Apt Shinjuku vue Fuji",hotelNom:"The Peninsula Tokyo ★★★★★",hotelAvecDesc:"Chambre deluxe côté jardin zen",dispo:["Mars","Avril","Octobre"]},
];

const DESTS = [
  {city:"Rome",img:"https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&q=80",men:38},
  {city:"Bali",img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80",men:52},
  {city:"Dubaï",img:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80",men:29},
  {city:"Miami",img:"https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=400&q=80",men:44},
  {city:"Marrakech",img:"https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=400&q=80",men:31},
  {city:"Tokyo",img:"https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80",men:27},
];

const ASSET_MAP = {voiture:"🚗",moto:"🏍️",appartement:"🏠",piscine:"🏊",hotel:"🏨",hotel_avec:"🛎️",maison_vacances:"🏡"};
const ASSET_LABELS_FR = {voiture:"Voiture",moto:"Moto",appartement:"Appartement",piscine:"Piscine",hotel:"Hôtel",hotel_avec:"Hôtel avec vous",maison_vacances:"Maison de vacances"};
const ASSET_LABELS_EN = {voiture:"Car",moto:"Motorbike",appartement:"Apartment",piscine:"Pool",hotel:"Hotel",hotel_avec:"Hotel with you",maison_vacances:"Holiday home"};
const ASSET_LABELS_ES = {voiture:"Auto",moto:"Moto",appartement:"Departamento",piscine:"Alberca",hotel:"Hotel",hotel_avec:"Hotel con usted",maison_vacances:"Casa de vacaciones"};
const ASSET_FILTER_KEYS = ["voiture","moto","appartement","piscine","hotel_avec","maison_vacances"];

const MONTHS = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
const LANGS_LIST = ["Français","Anglais","Espagnol","Italien","Arabe","Portugais","Allemand","Japonais"];
const PREFS_LIST = [{id:"romantique",icon:"🌹",fr:"Romantique",es:"Romántico"},{id:"aventure",icon:"🧗",fr:"Aventure",es:"Aventura"},{id:"plage",icon:"🏖️",fr:"Plage",es:"Playa"},{id:"soirees",icon:"🥂",fr:"Soirées",es:"Fiestas"},{id:"culture",icon:"🏛️",fr:"Culture",es:"Cultura"},{id:"luxe",icon:"💎",fr:"Luxe",es:"Lujo"},{id:"gastro",icon:"🍽️",fr:"Gastronomie",es:"Gastronomía"},{id:"sport",icon:"⛷️",fr:"Sport",es:"Deporte"}];
const AMBIANCES = ["Romantique","Aventure","Plage","Soirées","Culture","Luxe"];

/* ── HELPERS ── */
const serif = "'Cormorant Garamond', serif";
const sans  = "'Lato', sans-serif";
const gold  = "#C9A84C";
const cream = "#F5EACF";
const bg    = "#080808";

function Eyebrow({label}){
  return React.createElement("div",{style:{fontSize:10,letterSpacing:3,color:gold,marginBottom:12,fontFamily:sans,fontWeight:700}},label);
}

function useScroll(){
  const [y,setY]=useState(0);
  useEffect(()=>{const f=()=>setY(window.scrollY);window.addEventListener("scroll",f);return()=>window.removeEventListener("scroll",f);},[]);
  return y;
}

function useInView(){
  const ref=useRef();
  const [v,setV]=useState(false);
  useEffect(()=>{
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true);},{threshold:0.1});
    if(ref.current)obs.observe(ref.current);
    return()=>obs.disconnect();
  },[]);
  return [ref,v];
}

function Reveal({children,style,id}){
  const [ref,v]=useInView();
  return React.createElement("div",{id,ref,style:{opacity:v?1:0,transform:v?"translateY(0)":"translateY(28px)",transition:"opacity .7s ease,transform .7s ease",...style}},children);
}

function Inp({value,onChange,placeholder,type="text",style}){
  const base={width:"100%",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(201,168,76,0.22)",borderRadius:11,padding:"12px 14px",color:"#fff",fontSize:13,outline:"none",fontFamily:sans,transition:"border-color .2s",...style};
  return React.createElement("input",{type,value,onChange,placeholder,style:base,onFocus:e=>e.target.style.borderColor=gold,onBlur:e=>e.target.style.borderColor="rgba(201,168,76,0.22)"});
}

function TA({value,onChange,placeholder,rows=3}){
  const base={width:"100%",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(201,168,76,0.22)",borderRadius:11,padding:"12px 14px",color:"#fff",fontSize:13,outline:"none",fontFamily:sans,lineHeight:1.6};
  return React.createElement("textarea",{value,onChange,placeholder,rows,style:base,onFocus:e=>e.target.style.borderColor=gold,onBlur:e=>e.target.style.borderColor="rgba(201,168,76,0.22)"});
}

/* ── NAV ── */
function Nav({page,setPage,lang,setLang}){
  const y=useScroll();
  const solid=y>60||page!=="home";
  const LANGS=[{code:"fr",flag:"🇫🇷",label:"FR"},  {code:"en",flag:"🇬🇧",label:"EN"},{code:"es",flag:"🇲🇽",label:"ES"}];
  const NAV_LINKS={
    fr:[["home","🏠 Accueil"],["search","Explorer"],["register","👨 Homme"],["register-woman","👩 Femme"]],
    en:[["home","🏠 Home"],["search","Explore"],["register","👨 Man"],["register-woman","👩 Woman"]],
    es:[["home","🏠 Inicio"],["search","Explorar"],["register","👨 Hombre"],["register-woman","👩 Mujer"]],
  };
  const JOIN_LABEL={fr:"JE M'INSCRIS ✦",en:"JOIN NOW ✦",es:"UNIRME ✦"};
  const JOIN_TARGET="register-woman";
  const TAGLINE={fr:"TRAVEL YOUR WAY",en:"TRAVEL YOUR WAY",es:"VIAJA A TU MANERA"};
  const links=NAV_LINKS[lang]||NAV_LINKS.fr;
  return React.createElement("nav",{style:{position:"fixed",top:0,left:0,right:0,zIndex:300,background:solid?"rgba(8,8,8,0.95)":"transparent",backdropFilter:solid?"blur(20px)":"none",borderBottom:solid?"1px solid rgba(201,168,76,0.14)":"none",padding:"0 20px",height:58,display:"flex",alignItems:"center",justifyContent:"space-between",transition:"all .35s ease",fontFamily:sans}},
    React.createElement("div",{onClick:()=>setPage("home"),style:{display:"flex",alignItems:"center",gap:9,cursor:"pointer"}},
      React.createElement("span",{style:{fontSize:19}},"✈️"),
      React.createElement("div",null,
        React.createElement("div",{style:{fontFamily:serif,fontSize:19,fontWeight:700,color:gold,lineHeight:1}},
          "Touristic ",React.createElement("span",{style:{color:cream}},"Lover")),
        React.createElement("div",{style:{fontSize:8,color:"#555",letterSpacing:2}},TAGLINE[lang])
      )
    ),
    React.createElement("div",{style:{display:"flex",alignItems:"center",gap:6}},
      links.map(([p,label])=>
        React.createElement("button",{key:p,onClick:()=>setPage(p),style:{background:page===p?"rgba(201,168,76,0.12)":"transparent",border:`1px solid ${page===p?"rgba(201,168,76,0.4)":"transparent"}`,borderRadius:9,padding:"6px 12px",color:page===p?gold:"#666",fontSize:11,cursor:"pointer",transition:"all .2s",fontFamily:sans}},label)
      ),
      /* Lang switcher 3 buttons */
      React.createElement("div",{style:{display:"flex",gap:2,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.09)",borderRadius:9,padding:3}},
        LANGS.map(l=>React.createElement("button",{key:l.code,onClick:()=>setLang(l.code),style:{background:lang===l.code?gold:"transparent",border:"none",borderRadius:7,padding:"4px 8px",color:lang===l.code?"#000":"#666",fontSize:11,cursor:"pointer",fontWeight:lang===l.code?700:400,transition:"all .2s",fontFamily:sans}},`${l.flag} ${l.label}`))
      ),
      React.createElement("button",{className:"gbtn",style:{padding:"8px 16px",fontSize:12},onClick:()=>setPage(JOIN_TARGET)},JOIN_LABEL[lang])
    )
  );
}

/* ── HOME ── */
function Home({lang,setPage,setMan}){
  const [wi,setWi]=useState(0);
  const [email,setEmail]=useState("");
  const [joined,setJoined]=useState(false);
  const WORDS={fr:["vacances","aventure","liberté","désir","voyage"],en:["vacation","adventure","freedom","desire","journey"],es:["vacaciones","aventura","libertad","deseo","viaje"]};
  const PREFIX={fr:"Votre ",en:"Your ",es:"Tu "};
  const words=WORDS[lang]||WORDS.fr;
  const prefix=PREFIX[lang]||PREFIX.fr;
  useEffect(()=>{const t=setInterval(()=>setWi(w=>(w+1)%words.length),2200);return()=>clearInterval(t);},[lang]);

  const AL=lang==="es"?ASSET_LABELS_ES:lang==="en"?ASSET_LABELS_EN:ASSET_LABELS_FR;
  const stats={
    fr:[{n:"12 000+",l:"Hommes vérifiés"},{n:"87",l:"Destinations"},{n:"4.9★",l:"Note moyenne"},{n:"100%",l:"Femmes en contrôle"}],
    en:[{n:"12,000+",l:"Verified Men"},{n:"87",l:"Destinations"},{n:"4.9★",l:"Average rating"},{n:"100%",l:"Women in control"}],
    es:[{n:"12,000+",l:"Hombres verificados"},{n:"87",l:"Destinos"},{n:"4.9★",l:"Calificación"},{n:"100%",l:"Mujeres en control"}],
  }[lang]||[];
  const steps={
    fr:[{i:"👑",t:"Créez votre profil",d:"En 2 minutes."},{i:"🔍",t:"Filtrez",d:"Voiture, piscine, hôtel…"},{i:"💬",t:"Vous choisissez",d:"Pas l'inverse. Toujours vous."},{i:"✈️",t:"Vivez l'expérience",d:"Partez avec un local."}],
    en:[{i:"👑",t:"Create your profile",d:"In 2 minutes."},{i:"🔍",t:"Filter",d:"Car, pool, hotel…"},{i:"💬",t:"You choose",d:"Not the other way. Always you."},{i:"✈️",t:"Live the experience",d:"Travel with a local."}],
    es:[{i:"👑",t:"Crea tu perfil",d:"En 2 minutos."},{i:"🔍",t:"Filtra",d:"Auto, alberca, hotel…"},{i:"💬",t:"Tú eliges",d:"No al revés. Siempre tú."},{i:"✈️",t:"Vive la experiencia",d:"Viaja con un local."}],
  }[lang]||[];
  const testi={
    fr:[{n:"Isabelle M.",c:"🇫🇷",ci:"Paris",p:"https://i.pravatar.cc/100?img=47",t:"5 jours à Rome avec Alessandro. Sa terrasse, ses adresses secrètes… Ce voyage a changé ma vie."},
        {n:"Layla K.",c:"🇬🇧",ci:"Londres",p:"https://i.pravatar.cc/100?img=44",t:"Pour la première fois, je me suis sentie totalement libre. C'est moi qui ai choisi."},
        {n:"Amara D.",c:"🇨🇦",ci:"Montréal",p:"https://i.pravatar.cc/100?img=49",t:"Marrakech avec Malik, le parfait équilibre entre aventure et confort."}],
    en:[{n:"Emily R.",c:"🇬🇧",ci:"London",p:"https://i.pravatar.cc/100?img=47",t:"5 days in Rome with Alessandro. His terrace, his secret spots… This trip changed my life."},
        {n:"Sophie T.",c:"🇦🇺",ci:"Sydney",p:"https://i.pravatar.cc/100?img=44",t:"For the first time I felt completely free. I chose. Not the other way around."},
        {n:"Jade M.",c:"🇨🇦",ci:"Toronto",p:"https://i.pravatar.cc/100?img=49",t:"Marrakech with Malik was the perfect balance of adventure and comfort. I'm going back this summer."}],
    es:[{n:"Valentina R.",c:"🇲🇽",ci:"Ciudad de México",p:"https://i.pravatar.cc/100?img=47",t:"5 días en Roma con Alessandro. Su terraza, sus lugares secretos… Este viaje cambió mi vida."},
        {n:"Sofía M.",c:"🇦🇷",ci:"Buenos Aires",p:"https://i.pravatar.cc/100?img=44",t:"Por primera vez me sentí completamente libre. Fui yo quien eligió."},
        {n:"Isabella C.",c:"🇨🇴",ci:"Bogotá",p:"https://i.pravatar.cc/100?img=49",t:"Marrakech con Malik, el equilibrio perfecto entre aventura y confort."}],
  }[lang]||[];

  return React.createElement("div",{style:{background:"#070707",color:"#fff",fontFamily:sans}},
    /* HERO */
    React.createElement("div",{style:{position:"relative",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}},
      React.createElement("div",{style:{position:"absolute",inset:0,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:3,opacity:.2}},
        [11,15,59,52,68,62].map((n,i)=>React.createElement("div",{key:i,style:{overflow:"hidden"}},
          React.createElement("img",{src:`https://i.pravatar.cc/600?img=${n}`,style:{width:"100%",height:"100%",objectFit:"cover",filter:"saturate(0.5)",animation:`float ${4+i*.4}s ease-in-out infinite`}})
        ))
      ),
      React.createElement("div",{style:{position:"absolute",inset:0,background:"linear-gradient(160deg,rgba(7,7,7,.92)0%,rgba(7,7,7,.78)50%,rgba(7,7,7,.96)100%)"}}),
      React.createElement("div",{style:{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,transparent,${gold},#E8C96A,${gold},transparent)`}}),
      React.createElement("div",{style:{position:"relative",zIndex:2,textAlign:"center",padding:"90px 20px 60px",maxWidth:780}},
        React.createElement("div",{style:{display:"inline-flex",alignItems:"center",gap:8,marginBottom:26,background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.3)",borderRadius:30,padding:"7px 20px",animation:"fadeIn 1s ease"}},
          React.createElement("span",{style:{width:6,height:6,borderRadius:"50%",background:gold,animation:"pulse 1.5s infinite",display:"inline-block"}}),
          React.createElement("span",{style:{fontSize:11,color:gold,letterSpacing:2,fontWeight:700}},
            {fr:"12 000+ HOMMES DISPONIBLES MAINTENANT",en:"12,000+ LOCAL MEN AVAILABLE NOW",es:"+12,000 HOMBRES LOCALES DISPONIBLES AHORA"}[lang])
        ),
        React.createElement("h1",{style:{fontFamily:serif,fontSize:"clamp(40px,7vw,78px)",fontWeight:700,lineHeight:1.1,marginBottom:16,animation:"fadeUp .9s ease .2s both"}},
          ({fr:"Vos vacances.",en:"Your vacation.",es:"Tu viaje."}[lang]),React.createElement("br"),
          ({fr:"Vos règles.",en:"Your rules.",es:"Tus reglas."}[lang]),React.createElement("br"),
          React.createElement("span",{style:{color:gold,fontStyle:"italic",display:"inline-block",animation:"wordSwap 2.2s ease infinite",minWidth:280}},`${prefix}${words[wi]}.`)
        ),
        React.createElement("p",{style:{fontSize:"clamp(14px,2vw,17px)",color:"#999",lineHeight:1.8,maxWidth:540,margin:"0 auto 32px",fontWeight:300,animation:"fadeUp .9s ease .4s both"}},
          {
              fr:React.createElement("span",null,"Choisissez un homme local — avec ",React.createElement("span",{style:{color:gold}},"voiture, appartement, piscine ou hôtel"),". Partez en vacances comme vous l'avez toujours rêvé."),
              en:React.createElement("span",null,"Choose a local man — with ",React.createElement("span",{style:{color:gold}},"car, apartment, pool or hotel"),". Travel the way you've always dreamed."),
              es:React.createElement("span",null,"Elige un hombre local — con ",React.createElement("span",{style:{color:gold}},"auto, departamento, alberca u hotel"),". Viaja como siempre lo soñaste."),
            }[lang]
        ),
        React.createElement("div",{style:{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",animation:"fadeUp .9s ease .6s both"}},
          React.createElement("button",{className:"gbtn",style:{padding:"14px 32px",fontSize:15},onClick:()=>setPage("search")},
            {fr:"DÉCOUVRIR LES HOMMES ✦",en:"DISCOVER MEN ✦",es:"DESCUBRIR HOMBRES ✦"}[lang]),
          React.createElement("button",{className:"xbtn",style:{padding:"14px 24px",fontSize:13},onClick:()=>document.getElementById("how")&&document.getElementById("how").scrollIntoView({behavior:"smooth"})},
            {fr:"Comment ça marche →",en:"How it works →",es:"¿Cómo funciona? →"}[lang])
        ),
        React.createElement("p",{style:{marginTop:20,fontSize:11,color:"#444",animation:"fadeUp .9s ease .8s both"}},
          {fr:"✓ Inscription gratuite · ✓ Profils vérifiés · ✓ Vous êtes toujours en contrôle",en:"✓ Free registration · ✓ Verified profiles · ✓ You are always in control",es:"✓ Registro gratuito · ✓ Perfiles verificados · ✓ Tú siempre en control"}[lang])
      )
    ),

    /* STATS */
    React.createElement(Reveal,{style:{padding:"52px 20px",background:"rgba(201,168,76,.04)",borderTop:"1px solid rgba(201,168,76,.1)",borderBottom:"1px solid rgba(201,168,76,.1)"}},
      React.createElement("div",{style:{maxWidth:860,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:20,textAlign:"center"}},
        stats.map((s,i)=>React.createElement("div",{key:i},
          React.createElement("div",{style:{fontFamily:serif,fontSize:38,color:gold,fontWeight:700,lineHeight:1}},s.n),
          React.createElement("div",{style:{fontSize:11,color:"#666",marginTop:5}},s.l)
        ))
      )
    ),

    /* MEN TICKER */
    React.createElement(Reveal,{style:{padding:"70px 0"}},
      React.createElement("div",{style:{textAlign:"center",marginBottom:32,padding:"0 20px"}},
        React.createElement(Eyebrow,{label:{fr:"ILS VOUS ATTENDENT",en:"THEY AWAIT YOU",es:"ELLOS TE ESPERAN"}[lang]}),
        React.createElement("h2",{style:{fontFamily:serif,fontSize:"clamp(24px,4vw,42px)",color:cream,fontWeight:700}},
          {fr:"Des hommes d'exception, ",en:"Exceptional men, ",es:"Hombres extraordinarios, "}[lang],
          React.createElement("span",{style:{fontStyle:"italic",color:gold}},{fr:"partout dans le monde",en:"all around the world",es:"en todo el mundo"}[lang]))
      ),
      React.createElement("div",{style:{overflow:"hidden",position:"relative"}},
        React.createElement("div",{style:{position:"absolute",left:0,top:0,bottom:0,width:60,zIndex:10,background:"linear-gradient(90deg,#070707,transparent)"}}),
        React.createElement("div",{style:{position:"absolute",right:0,top:0,bottom:0,width:60,zIndex:10,background:"linear-gradient(270deg,#070707,transparent)"}}),
        React.createElement("div",{style:{display:"flex",gap:14,padding:"6px 0",width:"max-content",animation:"ticker 32s linear infinite"}},
          [...MEN,...MEN].map((m,i)=>React.createElement("div",{key:i,className:"mcard",onClick:()=>{setMan(m);setPage("profile");},style:{borderRadius:16,overflow:"hidden",position:"relative",height:290,width:195,cursor:"pointer",flexShrink:0,border:"1px solid rgba(255,255,255,0.06)",boxShadow:"0 6px 28px rgba(0,0,0,.5)"}},
            React.createElement("img",{src:m.photo,style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}),
            React.createElement("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.88)0%,transparent 55%)"}}),
            React.createElement("div",{style:{position:"absolute",bottom:0,left:0,right:0,padding:"10px 12px"}},
              React.createElement("div",{style:{fontFamily:serif,fontSize:16,color:cream,fontWeight:700}},`${m.name} ${m.flag}`),
              React.createElement("div",{style:{fontSize:10,color:"#aaa",marginBottom:5}},`📍 ${m.city}`),
              React.createElement("div",{style:{display:"flex",gap:4,flexWrap:"wrap"}},
                Object.entries(m.assets).filter(([,v])=>v).map(([k])=>React.createElement("span",{key:k,style:{fontSize:12,background:"rgba(201,168,76,.15)",border:"1px solid rgba(201,168,76,.3)",borderRadius:6,padding:"1px 6px"}},ASSET_MAP[k]))
              )
            )
          ))
        )
      )
    ),

    /* HOW */
    React.createElement(Reveal,{id:"how",style:{padding:"80px 20px",background:"linear-gradient(160deg,rgba(201,168,76,.05)0%,rgba(7,7,7,0)100%)",borderTop:"1px solid rgba(201,168,76,.08)"}},
      React.createElement("div",{style:{maxWidth:860,margin:"0 auto"}},
        React.createElement("div",{style:{textAlign:"center",marginBottom:48}},
          React.createElement(Eyebrow,{label:{fr:"LE PROCESSUS",en:"THE PROCESS",es:"EL PROCESO"}[lang]}),
          React.createElement("h2",{style:{fontFamily:serif,fontSize:"clamp(24px,4vw,42px)",color:cream,fontWeight:700}},
            {fr:"Simple. Élégant.",en:"Simple. Elegant.",es:"Simple. Elegante."}[lang],React.createElement("br"),
            React.createElement("span",{style:{fontStyle:"italic",color:gold}},{fr:"À votre rythme.",en:"At your pace.",es:"A tu ritmo."}[lang]))
        ),
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:18}},
          steps.map((s,i)=>React.createElement("div",{key:i,style:{textAlign:"center",position:"relative"}},
            i<3&&React.createElement("div",{style:{position:"absolute",top:26,left:"60%",right:"-40%",height:1,background:"linear-gradient(90deg,rgba(201,168,76,.4),transparent)",zIndex:0}}),
            React.createElement("div",{style:{width:52,height:52,borderRadius:13,margin:"0 auto 12px",background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,position:"relative",zIndex:1}},s.i),
            React.createElement("div",{style:{fontSize:9,color:gold,letterSpacing:2,marginBottom:5}},`0${i+1}`),
            React.createElement("h4",{style:{fontFamily:serif,fontSize:16,color:cream,marginBottom:5,fontWeight:700}},s.t),
            React.createElement("p",{style:{fontSize:11,color:"#666",lineHeight:1.6}},s.d)
          ))
        ),
        React.createElement("div",{style:{textAlign:"center",marginTop:40}},
          React.createElement("button",{className:"gbtn",style:{padding:"13px 32px",fontSize:14},onClick:()=>setPage("search")},
            {fr:"VOIR LES HOMMES ✦",en:"SEE MEN ✦",es:"VER HOMBRES ✦"}[lang])
        )
      )
    ),

    /* DESTINATIONS */
    React.createElement(Reveal,{style:{padding:"80px 20px"}},
      React.createElement("div",{style:{maxWidth:1040,margin:"0 auto"}},
        React.createElement("div",{style:{textAlign:"center",marginBottom:40}},
          React.createElement(Eyebrow,{label:{fr:"DESTINATIONS",en:"DESTINATIONS",es:"DESTINOS"}[lang]}),
          React.createElement("h2",{style:{fontFamily:serif,fontSize:"clamp(24px,4vw,42px)",color:cream,fontWeight:700}},
            {fr:"87 villes, des milliers",en:"87 cities, thousands of",es:"87 ciudades, miles de"}[lang],React.createElement("br"),
            React.createElement("span",{style:{fontStyle:"italic",color:gold}},{fr:"d'expériences uniques.",en:"unique experiences.",es:"experiencias únicas."}[lang]))
        ),
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13}},
          DESTS.map((d,i)=>React.createElement("div",{key:i,className:"dc",onClick:()=>setPage("search"),style:{borderRadius:14,overflow:"hidden",height:i===0||i===3?260:190,position:"relative",cursor:"pointer",border:"1px solid rgba(255,255,255,.06)"}},
            React.createElement("img",{src:d.img,alt:d.city,style:{width:"100%",height:"100%",objectFit:"cover",display:"block",transition:"transform .4s"}}),
            React.createElement("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,.85)0%,rgba(0,0,0,.1)60%)"}}),
            React.createElement("div",{className:"dov",style:{position:"absolute",inset:0,background:"rgba(201,168,76,.1)",opacity:0,transition:"opacity .3s"}}),
            React.createElement("div",{style:{position:"absolute",bottom:12,left:14,right:14,display:"flex",justifyContent:"space-between",alignItems:"flex-end"}},
              React.createElement("div",null,
                React.createElement("div",{style:{fontFamily:serif,fontSize:19,color:cream,fontWeight:700}},d.city),
                React.createElement("div",{style:{fontSize:10,color:gold}},{fr:`${d.men} hommes`,en:`${d.men} men`,es:`${d.men} hombres`}[lang])
              ),
              React.createElement("span",{style:{color:gold,fontSize:15}},"→")
            )
          ))
        )
      )
    ),

    /* TESTIMONIALS */
    React.createElement(Reveal,{style:{padding:"80px 20px",background:"rgba(201,168,76,.03)",borderTop:"1px solid rgba(201,168,76,.08)",borderBottom:"1px solid rgba(201,168,76,.08)"}},
      React.createElement("div",{style:{maxWidth:920,margin:"0 auto"}},
        React.createElement("div",{style:{textAlign:"center",marginBottom:44}},
          React.createElement(Eyebrow,{label:{fr:"ELLES EN PARLENT",en:"THEY TALK ABOUT IT",es:"ELLAS LO CUENTAN"}[lang]}),
          React.createElement("h2",{style:{fontFamily:serif,fontSize:"clamp(24px,4vw,42px)",color:cream,fontWeight:700}},
            {fr:"Des voyages qui ont tout",en:"Trips that changed",es:"Viajes que lo"}[lang],React.createElement("br"),
            React.createElement("span",{style:{fontStyle:"italic",color:gold}},{fr:"changé.",en:"everything.",es:"cambiaron todo."}[lang]))
        ),
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}},
          testi.map((te,i)=>React.createElement("div",{key:i,style:{background:"rgba(255,255,255,.025)",border:"1px solid rgba(201,168,76,.14)",borderRadius:16,padding:"22px 18px",position:"relative"}},
            React.createElement("div",{style:{fontSize:40,color:"rgba(201,168,76,.18)",fontFamily:"Georgia",position:"absolute",top:10,right:16,lineHeight:1}},'"'),
            React.createElement("div",{style:{color:gold,fontSize:13,marginBottom:10,letterSpacing:3}},"★★★★★"),
            React.createElement("p",{style:{color:"#999",fontSize:12,lineHeight:1.8,marginBottom:16,fontStyle:"italic"}},`« ${te.t} »`),
            React.createElement("div",{style:{display:"flex",alignItems:"center",gap:9}},
              React.createElement("img",{src:te.p,style:{width:36,height:36,borderRadius:"50%",objectFit:"cover",border:"2px solid rgba(201,168,76,.4)"}}),
              React.createElement("div",null,
                React.createElement("div",{style:{fontSize:11,color:cream,fontWeight:700}},`${te.n} ${te.c}`),
                React.createElement("div",{style:{fontSize:10,color:"#555"}},te.ci)
              )
            )
          ))
        )
      )
    ),

    /* CTA */
    React.createElement(Reveal,{style:{padding:"90px 20px"}},
      React.createElement("div",{style:{maxWidth:580,margin:"0 auto",textAlign:"center"}},
        React.createElement(Eyebrow,{label:{fr:"COMMENCEZ MAINTENANT",en:"START NOW",es:"EMPIEZA AHORA"}[lang]}),
        React.createElement("h2",{style:{fontFamily:serif,fontSize:"clamp(28px,5vw,54px)",fontWeight:700,lineHeight:1.15,color:cream,marginBottom:14}},
          {fr:"Votre prochain voyage",en:"Your next trip",es:"Tu próximo viaje"}[lang],React.createElement("br"),
          React.createElement("span",{style:{fontStyle:"italic",color:gold}},{fr:"commence ici.",en:"starts here.",es:"comienza aquí."}[lang])),
        React.createElement("p",{style:{color:"#777",fontSize:14,lineHeight:1.7,marginBottom:28}},
          {fr:"Rejoignez des milliers de femmes qui voyagent autrement. Accès premium. Profils exclusifs.",en:"Join thousands of women who travel differently. Premium access. Exclusive profiles.",es:"Únete a miles de mujeres que viajan de otra manera. Acceso premium. Perfiles exclusivos."}[lang]),
        !joined
          ?React.createElement("div",{style:{display:"flex",gap:9,maxWidth:420,margin:"0 auto",flexWrap:"wrap"}},
            React.createElement(Inp,{value:email,onChange:e=>setEmail(e.target.value),placeholder:{fr:"votre@email.com",en:"your@email.com",es:"tu@correo.com"}[lang],type:"email",style:{flex:1,minWidth:170}}),
            React.createElement("button",{className:"gbtn",style:{padding:"12px 22px",fontSize:13},onClick:()=>{if(email.includes("@"))setJoined(true);}},{fr:"REJOINDRE ✦",en:"JOIN ✦",es:"UNIRME ✦"}[lang])
          )
          :React.createElement("div",{style:{display:"inline-flex",alignItems:"center",gap:10,background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.3)",borderRadius:13,padding:"14px 22px",animation:"fadeUp .4s ease"}},
            React.createElement("span",{style:{fontSize:18}},"✓"),
            React.createElement("div",{style:{textAlign:"left"}},
              React.createElement("div",{style:{color:gold,fontWeight:700,fontSize:13}},{fr:"Bienvenue !",en:"Welcome!",es:"¡Bienvenida!"}[lang]),
              React.createElement("div",{style:{color:"#777",fontSize:11}},{fr:"Vérifiez votre email.",en:"Check your email.",es:"Revisa tu correo."}[lang])
            )
          ),
        React.createElement("p",{style:{marginTop:16,fontSize:10,color:"#2a2a2a"}},
          {fr:"✓ Sans engagement · ✓ Annulable · ✓ Données sécurisées",en:"✓ No commitment · ✓ Cancel anytime · ✓ Secure data",es:"✓ Sin compromiso · ✓ Cancela cuando quieras · ✓ Datos seguros"}[lang])
      )
    ),

    /* FOOTER */
    React.createElement("footer",{style:{borderTop:"1px solid rgba(201,168,76,.1)",padding:"28px 28px 20px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}},
      React.createElement("div",{style:{fontFamily:serif,fontSize:16,color:gold}},"Touristic ",React.createElement("span",{style:{color:"#444"}},"Lover")),
      React.createElement("div",{style:{display:"flex",gap:18,flexWrap:"wrap"}},
        ({fr:["À propos","CGU","Confidentialité","Contact","Pour les hommes"],en:["About","Terms","Privacy","Contact","For men"],es:["Acerca de","Términos","Privacidad","Contacto","Para hombres"]}[lang]||[]).map(l=>
          React.createElement("span",{key:l,style:{fontSize:11,color:"#3a3a3a",cursor:"pointer"}},l))
      ),
      React.createElement("div",{style:{fontSize:10,color:"#1a1a1a"}},"© 2026 Touristic Lover")
    )
  );
}

/* ── SEARCH ── */
function Search({lang,setPage,setMan}){
  const [q,setQ]=useState("");
  const [assets,setAssets]=useState({voiture:false,moto:false,appartement:false,piscine:false,hotel_avec:false,maison_vacances:false});
  const [ageRange,setAgeRange]=useState([18,60]);
  const [prefs,setPrefs]=useState([]);
  const [minR,setMinR]=useState(0);
  const [verOnly,setVerOnly]=useState(false);
  const [liked,setLiked]=useState([]);
  const AL=lang==="fr"?ASSET_LABELS_FR:ASSET_LABELS_ES;
  const isFr=lang==="fr"; const isEn=lang==="en"; const RL=(fr,en,es)=>lang==="fr"?fr:lang==="en"?en:es; const L=(fr,en,es)=>lang==="fr"?fr:lang==="en"?en:es;

  const toggleA=k=>setAssets(a=>({...a,[k]:!a[k]}));
  const toggleP=p=>setPrefs(s=>s.includes(p)?s.filter(x=>x!==p):[...s,p]);
  const toggleL=id=>setLiked(l=>l.includes(id)?l.filter(x=>x!==id):[...l,id]);

  const filtered=MEN.filter(m=>{
    if(q&&!m.name.toLowerCase().includes(q.toLowerCase())&&!m.city.toLowerCase().includes(q.toLowerCase()))return false;
    if(m.age < ageRange[0] || m.age > ageRange[1]) return false;
    for(const k of ASSET_FILTER_KEYS) if(assets[k]&&!m.assets[k])return false;
    if(prefs.length&&!prefs.some(p=>m.prefs.some(mp=>mp.toLowerCase().includes(p.toLowerCase()))))return false;
    if(m.rating<minR)return false;
    if(verOnly&&!m.verified)return false;
    return true;
  });

  const hasFilter = q||Object.values(assets).some(Boolean)||prefs.length||minR>0||verOnly||ageRange[0]!==18||ageRange[1]!==60;
  const resetAll = ()=>{setQ("");setAssets({voiture:false,moto:false,appartement:false,piscine:false,hotel_avec:false,maison_vacances:false});setPrefs([]);setMinR(0);setVerOnly(false);setAgeRange([18,60]);};

  const labelStyle={fontSize:9,letterSpacing:2,color:"#555",marginBottom:7};
  const sectionStyle={marginBottom:18};
  const btnStyle=(active)=>({display:"flex",alignItems:"center",gap:7,width:"100%",marginBottom:5,padding:"7px 11px",borderRadius:8,background:active?"rgba(201,168,76,.1)":"rgba(255,255,255,.02)",border:`1px solid ${active?gold:"rgba(255,255,255,.07)"}`,color:active?gold:"#777",fontSize:11,cursor:"pointer",transition:"all .2s",fontFamily:sans});

  return React.createElement("div",{style:{minHeight:"100vh",background:"#0a0a0a",paddingTop:58,display:"flex",fontFamily:sans}},
    /* Sidebar */
    React.createElement("aside",{style:{width:245,flexShrink:0,padding:"20px 12px 40px 14px",position:"sticky",top:58,height:"calc(100vh - 58px)",overflowY:"auto",borderRight:"1px solid rgba(255,255,255,.05)"}},

      /* Search */
      React.createElement("div",{style:sectionStyle},
        React.createElement("div",{style:labelStyle},L("RECHERCHE","SEARCH","BÚSQUEDA")),
        React.createElement("div",{style:{position:"relative"}},
          React.createElement(Inp,{value:q,onChange:e=>setQ(e.target.value),placeholder:isFr?"Nom, ville…":"Nombre, ciudad…",style:{paddingLeft:32}}),
          React.createElement("span",{style:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",opacity:.4,fontSize:12}},"🔍")
        )
      ),

      /* Age range */
      React.createElement("div",{style:sectionStyle},
        React.createElement("div",{style:labelStyle},
          L("TRANCHE D'ÂGE","AGE RANGE","RANGO DE EDAD"),
          React.createElement("span",{style:{color:gold,marginLeft:6,letterSpacing:0}},`${ageRange[0]} – ${ageRange[1]} ans`)
        ),
        React.createElement("div",{style:{background:"rgba(255,255,255,.03)",border:"1px solid rgba(201,168,76,.15)",borderRadius:10,padding:"12px 14px"}},
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:8}},
            React.createElement("span",{style:{fontSize:11,color:gold,fontWeight:700,fontFamily:serif}},ageRange[0]),
            React.createElement("span",{style:{fontSize:10,color:"#444"}},L("ans","yrs","años")),
            React.createElement("span",{style:{fontSize:11,color:gold,fontWeight:700,fontFamily:serif}},ageRange[1])
          ),
          React.createElement("div",{style:{position:"relative",height:6,background:"rgba(255,255,255,.06)",borderRadius:3,margin:"4px 0 10px"}},
            React.createElement("div",{style:{position:"absolute",left:`${((ageRange[0]-18)/62)*100}%`,right:`${100-((ageRange[1]-18)/62)*100}%`,top:0,bottom:0,background:`linear-gradient(90deg,${gold},#E8C96A)`,borderRadius:3}})
          ),
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8}},
            React.createElement("div",{style:{flex:1}},
              React.createElement("div",{style:{fontSize:8,color:"#444",marginBottom:3,letterSpacing:1}},L("DE","FROM","DESDE")),
              React.createElement("input",{type:"range",min:18,max:ageRange[1]-1,step:1,value:ageRange[0],
                onChange:e=>setAgeRange([Number(e.target.value),ageRange[1]]),
                style:{width:"100%",accentColor:gold}})
            ),
            React.createElement("div",{style:{flex:1}},
              React.createElement("div",{style:{fontSize:8,color:"#444",marginBottom:3,letterSpacing:1}},L("À","TO","HASTA")),
              React.createElement("input",{type:"range",min:ageRange[0]+1,max:80,step:1,value:ageRange[1],
                onChange:e=>setAgeRange([ageRange[0],Number(e.target.value)]),
                style:{width:"100%",accentColor:gold}})
            )
          )
        )
      ),

      /* Assets — Transport */
      React.createElement("div",{style:sectionStyle},
        React.createElement("div",{style:labelStyle},L("TRANSPORT","TRANSPORT","TRANSPORTE")),
        ["voiture","moto"].map(k=>React.createElement("button",{key:k,onClick:()=>toggleA(k),style:btnStyle(assets[k])},
          React.createElement("span",null,ASSET_MAP[k]),
          React.createElement("span",null,AL[k]),
          assets[k]&&React.createElement("span",{style:{marginLeft:"auto",fontSize:10}},"✓")
        ))
      ),

      /* Assets — Hébergement */
      React.createElement("div",{style:sectionStyle},
        React.createElement("div",{style:labelStyle},L("HÉBERGEMENT","ACCOMMODATION","ALOJAMIENTO")),
        ["appartement","piscine","hotel_avec","maison_vacances"].map(k=>React.createElement("button",{key:k,onClick:()=>toggleA(k),style:btnStyle(assets[k])},
          React.createElement("span",null,ASSET_MAP[k]),
          React.createElement("span",null,AL[k]),
          assets[k]&&React.createElement("span",{style:{marginLeft:"auto",fontSize:10}},"✓")
        ))
      ),

      /* Ambiance */
      React.createElement("div",{style:sectionStyle},
        React.createElement("div",{style:labelStyle},L("AMBIANCE","VIBE","AMBIENTE")),
        React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},
          AMBIANCES.map(p=>React.createElement("button",{key:p,onClick:()=>toggleP(p),style:{padding:"3px 9px",borderRadius:16,fontSize:10,cursor:"pointer",border:`1px solid ${prefs.includes(p)?gold:"rgba(255,255,255,.09)"}`,background:prefs.includes(p)?"rgba(201,168,76,.1)":"transparent",color:prefs.includes(p)?gold:"#666",transition:"all .2s",fontFamily:sans}},p))
        )
      ),

      /* Note min */
      React.createElement("div",{style:sectionStyle},
        React.createElement("div",{style:labelStyle},
          `${L("NOTE MIN","MIN RATING","CALIF. MÍN")} — `,
          React.createElement("span",{style:{color:gold}},`★ ${minR.toFixed(1)}`)
        ),
        React.createElement("input",{type:"range",min:0,max:5,step:.1,value:minR,onChange:e=>setMinR(Number(e.target.value)),style:{width:"100%",accentColor:gold}})
      ),

      /* Verified */
      React.createElement("button",{onClick:()=>setVerOnly(v=>!v),style:{...btnStyle(verOnly),marginBottom:0}},
        "✓ ",L("Vérifiés uniquement","Verified only","Solo verificados")
      ),

      /* Reset */
      hasFilter&&React.createElement("button",{onClick:resetAll,style:{marginTop:10,width:"100%",background:"transparent",border:"1px solid rgba(255,255,255,.07)",borderRadius:8,padding:"7px",color:"#444",fontSize:10,cursor:"pointer",fontFamily:sans}},
        L("↺ Réinitialiser tous les filtres","↺ Reset all filters","↺ Limpiar todos los filtros"))
    ),

    /* Grid */
    React.createElement("main",{style:{flex:1,padding:"20px 18px 60px"}},
      React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}},
        React.createElement("div",null,
          React.createElement("h2",{style:{fontFamily:serif,fontSize:22,color:cream,margin:0}},
            `${filtered.length} ${L(`compagnon${filtered.length!==1?"s":""} disponible${filtered.length!==1?"s":""}`,`companion${filtered.length!==1?"s":""} available`,` compañero${filtered.length!==1?"s":""} disponible${filtered.length!==1?"s":""}`)}`),
          React.createElement("p",{style:{fontSize:10,color:"#444",margin:"2px 0 0"}},L("Choisissez votre aventure","Choose your adventure","Elige tu aventura"))
        ),
        React.createElement("div",{style:{background:"rgba(201,168,76,.07)",border:"1px solid rgba(201,168,76,.2)",borderRadius:8,padding:"4px 11px",fontSize:10,color:gold}},"✦ ",L("Vue exclusive","Exclusive view","Vista exclusiva"))
      ),
      filtered.length===0
        ?React.createElement("div",{style:{textAlign:"center",padding:"70px 0",color:"#444"}},
          React.createElement("div",{style:{fontSize:40,marginBottom:10}},"🔍"),
          React.createElement("p",{style:{fontFamily:serif,fontSize:17,color:"#555"}},L("Aucun compagnon trouvé","No companions found","Ningún compañero encontrado")),
          React.createElement("p",{style:{fontSize:11,color:"#333",marginTop:6}},L("Élargissez vos filtres","Broaden your filters","Amplía tus filtros")))
        :React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:16}},
          filtered.map(m=>React.createElement("div",{key:m.id,className:"mcard",style:{borderRadius:16,overflow:"hidden",background:"linear-gradient(160deg,#1a1a1a,#0d0d0d)",border:"1px solid rgba(201,168,76,.14)",cursor:"pointer"}},
            React.createElement("div",{style:{position:"relative",height:230},onClick:()=>{setMan(m);setPage("profile");}},
              React.createElement("img",{src:m.photo,style:{width:"100%",height:"100%",objectFit:"cover"}}),
              React.createElement("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to top,#0d0d0d 0%,transparent 55%)"}}),
              m.verified&&React.createElement("div",{style:{position:"absolute",top:9,left:9,background:"rgba(201,168,76,.92)",color:"#000",fontSize:8,fontWeight:800,padding:"2px 7px",borderRadius:7,letterSpacing:1}},"✓ VÉRIFIÉ"),
              React.createElement("button",{onClick:e=>{e.stopPropagation();toggleL(m.id);},style:{position:"absolute",top:9,right:9,width:32,height:32,borderRadius:"50%",border:"none",cursor:"pointer",background:liked.includes(m.id)?gold:"rgba(0,0,0,.5)",fontSize:15,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}},"♥"),
              React.createElement("div",{style:{position:"absolute",bottom:8,right:9,background:"rgba(0,0,0,.6)",borderRadius:8,padding:"2px 8px",fontSize:11,color:gold,fontWeight:700,fontFamily:serif}},`${m.age} ans`)
            ),
            React.createElement("div",{style:{padding:"12px 14px 14px"},onClick:()=>{setMan(m);setPage("profile");}},
              React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}},
                React.createElement("div",null,
                  React.createElement("h3",{style:{margin:0,fontFamily:serif,fontSize:18,color:cream,fontWeight:700}},m.name,", ",React.createElement("span",{style:{color:gold}},m.age," ans")),
                  React.createElement("p",{style:{margin:0,fontSize:10,color:"#666"}},`📍 ${m.city} ${m.flag}`)
                ),
                React.createElement("span",{style:{fontSize:11,color:gold,fontWeight:700}},`★ ${m.rating}`)
              ),
              React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:4,margin:"6px 0 10px"}},
                Object.entries(m.assets).filter(([,v])=>v).map(([k])=>
                  ASSET_MAP[k]?React.createElement("span",{key:k,style:{display:"inline-flex",alignItems:"center",gap:3,padding:"2px 7px",borderRadius:13,background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.3)",fontSize:10,color:gold}},ASSET_MAP[k]," ",AL[k]):null
                )
              ),
              React.createElement("button",{className:"gbtn",style:{width:"100%",padding:"9px 0",fontSize:11,letterSpacing:1.5}},L("INVITER EN VOYAGE","INVITE TO TRAVEL","INVITAR A VIAJAR"))
            )
          ))
        )
    )
  );
}

/* ── PROFILE ── */
function Profile({man,lang,setPage}){
  const [pi,setPi]=useState(0);
  const [tab,setTab]=useState(0);
  const [liked,setLiked]=useState(false);
  const [modal,setModal]=useState(false);
  const [msg,setMsg]=useState("");
  const [sent,setSent]=useState(false);
  const AL=lang==="fr"?ASSET_LABELS_FR:ASSET_LABELS_ES;
  const tabs=lang==="fr"?["Profil","Expériences","Avis"]:lang==="en"?["Profile","Experiences","Reviews"]:["Perfil","Experiencias","Reseñas"];
  const exps=[{i:"🍽️",t:lang==="fr"?"Dîner gastronomique":"Cena gastronómica",d:lang==="fr"?"Restaurant secret":"Restaurante secreto"},{i:"🏛️",t:lang==="fr"?"Visite privée":"Visita privada",d:lang==="fr"?"Accès VIP":"Acceso VIP"},{i:"🛵",t:lang==="fr"?"Balade au coucher du soleil":"Paseo al atardecer",d:lang==="fr"?"Tour des beaux quartiers":"Tour por los barrios"},{i:"🍷",t:lang==="fr"?"Dégustation":"Degustación",d:lang==="fr"?"Vins sélectionnés":"Vinos seleccionados"}];
  if(!man)return null;
  return React.createElement("div",{style:{minHeight:"100vh",background:bg,paddingTop:58,color:"#fff",fontFamily:sans}},
    React.createElement("div",{style:{maxWidth:840,margin:"0 auto",padding:"0 14px 90px"}},
      /* Gallery */
      React.createElement("div",{style:{position:"relative",borderRadius:"0 0 22px 22px",overflow:"hidden",height:440}},
        React.createElement("img",{src:man.photos[pi]||man.photo,style:{width:"100%",height:"100%",objectFit:"cover",display:"block",transition:"opacity .3s"}}),
        React.createElement("div",{style:{position:"absolute",inset:0,background:"linear-gradient(to top,"+bg+" 0%,transparent 55%)"}}),
        man.verified&&React.createElement("div",{style:{position:"absolute",top:11,left:11,background:"rgba(201,168,76,.94)",color:"#000",fontSize:9,fontWeight:800,padding:"3px 9px",borderRadius:9,letterSpacing:1.5}},{fr:"✓ PROFIL VÉRIFIÉ",en:"✓ VERIFIED PROFILE",es:"✓ PERFIL VERIFICADO"}[lang]),
        React.createElement("div",{style:{position:"absolute",bottom:72,right:12,display:"flex",flexDirection:"column",gap:5}},
          man.photos.map((p,i)=>React.createElement("div",{key:i,onClick:()=>setPi(i),style:{width:44,height:44,borderRadius:7,overflow:"hidden",border:`2px solid ${i===pi?gold:"rgba(255,255,255,.2)"}`,cursor:"pointer",opacity:i===pi?1:.55,transition:"all .2s"}},
            React.createElement("img",{src:p,style:{width:"100%",height:"100%",objectFit:"cover"}})
          ))
        ),
        React.createElement("div",{style:{position:"absolute",bottom:20,left:20,animation:"fadeUp .5s ease"}},
          React.createElement("h1",{style:{margin:0,fontFamily:serif,fontSize:"clamp(30px,5vw,46px)",fontWeight:700,lineHeight:1,color:cream,textShadow:"0 2px 20px rgba(0,0,0,.8)"}},
            man.name," ",React.createElement("span",{style:{color:gold,fontSize:".65em"}}),man.age),
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:9,marginTop:4}},
            React.createElement("span",{style:{fontSize:15}},man.flag),
            React.createElement("span",{style:{fontSize:12,color:"#ccc",letterSpacing:1}},man.city),
            React.createElement("span",{style:{fontSize:11,color:gold}},`★ ${man.rating} (${man.reviews} ${lang==="fr"?"avis":"reseñas"})`)
          )
        )
      ),

      /* Assets */
      React.createElement("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"16px 0"}},
        Object.entries(man.assets).map(([k,v])=>React.createElement("div",{key:k,style:{display:"flex",alignItems:"center",gap:6,padding:"6px 11px",borderRadius:9,background:v?"rgba(201,168,76,.1)":"rgba(255,255,255,.02)",border:`1px solid ${v?"rgba(201,168,76,.38)":"rgba(255,255,255,.05)"}`,opacity:v?1:.28}},
          React.createElement("span",{style:{fontSize:16}},ASSET_MAP[k]),
          React.createElement("div",null,
            React.createElement("div",{style:{fontSize:10,color:v?gold:"#444",fontWeight:700}},AL[k]),
            v&&React.createElement("div",{style:{fontSize:9,color:"#666"}},man[k==="voiture"?"vehicule":k==="appartement"?"apptDesc":k==="piscine"?"piscineDesc":"hotelNom"]||"")
          )
        ))
      ),

      /* Tabs */
      React.createElement("div",{style:{display:"flex",borderBottom:"1px solid rgba(255,255,255,.07)",marginBottom:22}},
        tabs.map((l,i)=>React.createElement("button",{key:l,onClick:()=>setTab(i),style:{background:"none",border:"none",cursor:"pointer",padding:"9px 16px",fontSize:11,letterSpacing:1.5,textTransform:"uppercase",color:tab===i?gold:"#555",borderBottom:`2px solid ${tab===i?gold:"transparent"}`,marginBottom:-1,transition:"all .2s",fontFamily:sans}},l))
      ),

      /* Tab 0: Profil */
      tab===0&&React.createElement("div",{style:{animation:"fadeUp .4s ease"}},
        React.createElement("p",{style:{color:"#aaa",lineHeight:1.8,fontSize:13,fontStyle:"italic",marginBottom:20}},`« ${man.bio} »`),
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}},
          React.createElement("div",{style:{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",borderRadius:11,padding:"14px 16px"}},
            React.createElement("div",{style:{fontSize:9,letterSpacing:2,color:"#555",marginBottom:7}},{fr:"LANGUES",en:"LANGUAGES",es:"IDIOMAS"}[lang]),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},
              ["Français","Anglais","Italien"].map(l=>React.createElement("span",{key:l,style:{fontSize:10,padding:"2px 9px",borderRadius:13,border:"1px solid rgba(201,168,76,.24)",color:gold}},l))
            )
          ),
          React.createElement("div",{style:{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",borderRadius:11,padding:"14px 16px"}},
            React.createElement("div",{style:{fontSize:9,letterSpacing:2,color:"#555",marginBottom:7}},{fr:"AMBIANCE",en:"VIBE",es:"AMBIENTE"}[lang]),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},
              man.prefs.map(p=>React.createElement("span",{key:p,style:{fontSize:10,padding:"2px 9px",borderRadius:13,border:"1px solid rgba(201,168,76,.24)",color:gold}},p))
            )
          ),
          React.createElement("div",{style:{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",borderRadius:11,padding:"14px 16px",gridColumn:"1 / -1"}},
            React.createElement("div",{style:{fontSize:9,letterSpacing:2,color:"#555",marginBottom:7}},{fr:"DISPONIBILITÉS",en:"AVAILABILITY",es:"DISPONIBILIDAD"}[lang]),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},
              man.dispo.map(d=>React.createElement("span",{key:d,style:{fontSize:10,padding:"2px 11px",borderRadius:13,background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.24)",color:gold}},`📅 ${d}`))
            )
          )
        )
      ),

      /* Tab 1: Expériences */
      tab===1&&React.createElement("div",{style:{animation:"fadeUp .4s ease"}},
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11}},
          exps.map((ex,i)=>React.createElement("div",{key:i,style:{background:"rgba(255,255,255,.03)",border:"1px solid rgba(201,168,76,.12)",borderRadius:13,padding:"16px 14px"}},
            React.createElement("div",{style:{fontSize:26,marginBottom:7}},ex.i),
            React.createElement("div",{style:{fontFamily:serif,fontSize:15,color:cream,marginBottom:4}},ex.t),
            React.createElement("div",{style:{fontSize:11,color:"#666",lineHeight:1.5}},ex.d)
          ))
        )
      ),

      /* Tab 2: Avis */
      tab===2&&React.createElement("div",{style:{animation:"fadeUp .4s ease"}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:14,marginBottom:20}},
          React.createElement("div",{style:{textAlign:"center"}},
            React.createElement("div",{style:{fontFamily:serif,fontSize:46,color:gold,lineHeight:1}},man.rating),
            React.createElement("div",{style:{color:gold,letterSpacing:3}},"★★★★★"),
            React.createElement("div",{style:{fontSize:10,color:"#555",marginTop:2}},`${man.reviews} ${({fr:"avis",en:"reviews",es:"reseñas"}[lang])}`)
          ),
          React.createElement("div",{style:{flex:1,height:1,background:"rgba(201,168,76,.12)"}})
        ),
        [{n:"Sofia",c:"🇫🇷",t:"Un hôte parfait. Attentionné, cultivé. Un séjour inoubliable.",r:5},{n:"Anya",c:"🇷🇺",t:"Incroyable expérience. L'appartement est exactement comme sur les photos.",r:5},{n:"Camille",c:"🇧🇪",t:"Très gentleman, à l'écoute. Je recommande vivement.",r:4}].map((rv,i)=>
          React.createElement("div",{key:i,style:{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",borderRadius:11,padding:"14px 16px",marginBottom:11}},
            React.createElement("div",{style:{display:"flex",alignItems:"center",gap:9,marginBottom:8}},
              React.createElement("div",{style:{width:32,height:32,borderRadius:"50%",background:`linear-gradient(135deg,${gold},#6b4f12)`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:serif,fontSize:14,color:"#000",fontWeight:700}},rv.n[0]),
              React.createElement("div",null,
                React.createElement("div",{style:{fontSize:11,color:cream,fontWeight:700}},`${rv.n} ${rv.c}`),
                React.createElement("span",{style:{color:gold,fontSize:11,letterSpacing:2}},"★".repeat(rv.r))
              )
            ),
            React.createElement("p",{style:{margin:0,color:"#888",fontSize:11,lineHeight:1.7,fontStyle:"italic"}},`« ${rv.t} »`)
          )
        )
      )
    ),

    /* Sticky CTA */
    React.createElement("div",{style:{position:"fixed",bottom:0,left:0,right:0,background:"rgba(8,8,8,.96)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(201,168,76,.17)",padding:"11px 18px",display:"flex",gap:9,justifyContent:"center",zIndex:99}},
      React.createElement("button",{onClick:()=>setLiked(l=>!l),style:{padding:"11px 16px",borderRadius:9,border:`1px solid ${liked?gold:"rgba(255,255,255,.1)"}`,background:liked?"rgba(201,168,76,.15)":"rgba(255,255,255,.03)",color:liked?gold:"#555",fontSize:16,cursor:"pointer",transition:"all .2s"}},"♥"),
      React.createElement("button",{className:"gbtn",style:{flex:1,maxWidth:370,padding:"12px 0",fontSize:13,letterSpacing:2},onClick:()=>{setModal(true);setSent(false);setMsg("");}},`✈️ ${({fr:"INVITER EN VOYAGE",en:"INVITE TO TRAVEL",es:"INVITAR A VIAJAR"}[lang])}`)
    ),

    /* Modal */
    modal&&React.createElement("div",{style:{position:"fixed",inset:0,zIndex:400,background:"rgba(0,0,0,.88)",backdropFilter:"blur(12px)",display:"flex",alignItems:"flex-end",justifyContent:"center"},onClick:()=>setModal(false)},
      React.createElement("div",{onClick:e=>e.stopPropagation(),style:{width:"100%",maxWidth:490,background:"linear-gradient(180deg,#161616,#0d0d0d)",border:"1px solid rgba(201,168,76,.24)",borderRadius:"20px 20px 0 0",padding:"26px 22px 34px",animation:"fadeUp .3s ease"}},
        !sent
          ?React.createElement("div",null,
            React.createElement("div",{style:{textAlign:"center",marginBottom:18}},
              React.createElement("img",{src:man.photo,style:{width:54,height:54,borderRadius:"50%",objectFit:"cover",border:`2px solid ${gold}`,marginBottom:7}}),
              React.createElement("h3",{style:{fontFamily:serif,fontSize:21,margin:0,color:cream}},`${({fr:"Inviter",en:"Invite",es:"Invitar a"}[lang])} ${man.name}`),
              React.createElement("p",{style:{color:"#555",fontSize:11,margin:"3px 0 0"}},{fr:"Votre message sera transmis sous 24h",en:"Your message will be forwarded within 24h",es:"Tu mensaje será enviado en 24h"}[lang])
            ),
            React.createElement("div",{style:{fontSize:9,letterSpacing:2,color:"#555",marginBottom:6}},{fr:"VOTRE MESSAGE",en:"YOUR MESSAGE",es:"TU MENSAJE"}[lang]),
            React.createElement(TA,{value:msg,onChange:e=>setMsg(e.target.value),placeholder:({fr:`Bonjour ${man.name}, je serai disponible en juillet…`,en:`Hi ${man.name}, I'll be available in July…`,es:`Hola ${man.name}, estaré disponible en julio…`}[lang]),rows:4}),
            React.createElement("div",{style:{display:"flex",gap:6,margin:"10px 0"}},
              ["Juin 2026","Juillet 2026","Août 2026"].map(d=>React.createElement("button",{key:d,style:{flex:1,padding:"6px 0",fontSize:9,background:"rgba(255,255,255,.03)",border:"1px solid rgba(201,168,76,.2)",borderRadius:7,color:gold,cursor:"pointer",letterSpacing:.5,fontFamily:sans}},d))
            ),
            React.createElement("button",{className:"gbtn",style:{width:"100%",padding:"12px",fontSize:12,opacity:msg.trim()?1:.4,cursor:msg.trim()?"pointer":"not-allowed",letterSpacing:1.5},onClick:()=>{if(msg.trim())setSent(true);}},{fr:"ENVOYER L'INVITATION ✦",en:"SEND INVITATION ✦",es:"ENVIAR INVITACIÓN ✦"}[lang])
          )
          :React.createElement("div",{style:{textAlign:"center",padding:"14px 0",animation:"fadeUp .3s ease"}},
            React.createElement("div",{style:{fontSize:44,marginBottom:9}},"✈️"),
            React.createElement("h3",{style:{fontFamily:serif,fontSize:22,color:gold,margin:"0 0 6px"}},{fr:"Invitation envoyée !",en:"Invitation sent!",es:"¡Invitación enviada!"}[lang]),
            React.createElement("p",{style:{color:"#555",fontSize:12}},({fr:`${man.name} vous répondra sous 24h.`,en:`${man.name} will reply within 24h.`,es:`${man.name} te responderá en 24h.`}[lang]))
          )
      )
    )
  );
}

/* ── REGISTER ── */
function Register({lang}){
  const TOTAL=8;
  const [step,setStep]=useState(0);
  const [done,setDone]=useState(false);
  const [form,setF]=useState({
    prenom:"",nom:"",age:"",email:"",password:"",phone:"",bio:"",
    instagram:"",facebook:"",tiktok:"",website:"",
    ville:"",pays:"",quartier:"",disponibilites:[],rayon:"",
    voiture:false,vehicule:"",moto:false,motoDesc:"",
    appartement:false,apptDesc:"",piscine:false,piscineDesc:"",
    hotel_avec:false,hotelNom:"",maison_vacances:false,maisonDesc:"",
    preferences:[],langues:[],
    sexPrefs:[],lookingFor:[],ageMin:18,ageMax:55,
    devises:"EUR",prixSemaine:"",prixWeekend:"",prixNuit:"",inclus:[],notePayment:"",
    idType:"",idFile:null,selfieFile:null,
    photos:[null,null,null,null,null,null],cgu:false,age18:false,
    paymentMethod:"",cardNumber:"",cardName:"",cardExpiry:"",cardCVC:"",
  });
  const set=(k,v)=>setF(f=>({...f,[k]:v}));
  const [busy,setBusy]=useState(false);
  const submit=async()=>{
    if(busy)return; setBusy(true);
    try{ await signUpMan(form,lang); setDone(true); }
    catch(e){ alert((lang==="fr"?"Erreur : ":lang==="en"?"Error: ":"Error: ")+(e.message||e)); }
    setBusy(false);
  };

  const toggleArr=(k,v)=>setF(f=>({...f,[k]:f[k].includes(v)?f[k].filter(x=>x!==v):[...f[k],v]}));
  const photoRefs=useRef([null,null,null,null,null,null]);
  const idRef=useRef(); const selfieRef=useRef();
  const isFr=lang==="fr"; const isEn=lang==="en";
  const RL=(fr,en,es)=>lang==="fr"?fr:lang==="en"?en:es;

  const canNext=()=>{
    if(step===0)return form.prenom&&form.nom&&form.age&&form.email&&form.password.length>=8;
    if(step===1)return form.ville&&form.pays;
    if(step===2)return form.voiture||form.moto||form.appartement||form.piscine||form.hotel_avec||form.maison_vacances;
    if(step===3)return form.preferences.length>=1&&form.langues.length>=1;
    if(step===4)return form.sexPrefs.length>=1&&form.lookingFor.length>=1;
    if(step===5)return !!(form.prixSemaine||form.prixWeekend||form.prixNuit);
    if(step===6)return !!(form.photos[0]&&form.cgu&&form.age18);
    if(step===7)return !!(form.paymentMethod);
    return true;
  };

  const handlePhoto=(i,file)=>{if(file){FILES.photos[i]=file;const url=URL.createObjectURL(file);setF(f=>{const ps=[...f.photos];ps[i]=url;return{...f,photos:ps};});}};
  const removePhoto=i=>setF(f=>{const ps=[...f.photos];ps[i]=null;return{...f,photos:ps};});
  const handleId=file=>{if(file){FILES.id=file;}if(file)set("idFile",URL.createObjectURL(file));};
  const handleSelfie=file=>{if(file){FILES.selfie=file;}if(file)set("selfieFile",URL.createObjectURL(file));};

  const barLabels=lang==="fr"
    ?["Identité","Localisation","Atouts","Ambiances","Intimes","Forfait","Photos & ID","Abonnement"]
    :lang==="en"
    ?["Identity","Location","Assets","Vibes","Intimate","Pricing","Photos & ID","Subscribe"]
    :["Identidad","Ubicación","Recursos","Ambientes","Íntimo","Precio","Fotos & ID","Suscripción"];

  const stepTitles=lang==="fr"
    ?["Votre Identité","Localisation & Dispo","Vos Atouts","Ambiances & Langues","Préférences Intimes","Votre Forfait","Photos & Vérification","Votre Abonnement"]
    :lang==="en"
    ?["Your Identity","Location & Availability","Your Assets","Vibes & Languages","Intimate Preferences","Your Pricing","Photos & Verification","Your Subscription"]
    :["Tu Identidad","Ubicación & Disponibilidad","Tus Recursos","Ambientes & Idiomas","Preferencias Íntimas","Tu Precio","Fotos & Verificación"];

  const stepDescs=lang==="fr"
    ?["Présentez-vous aux voyageuses du monde entier.","Indiquez où et quand vous êtes disponible.","Ce que vous pouvez offrir pendant le séjour.","Quel type d'expérience proposez-vous ?","Vos préférences pour une compatibilité parfaite.","Définissez votre tarification. Soyez transparent.","Montrez le meilleur de vous et vérifiez votre identité.","Activez votre profil avec un abonnement mensuel."]
    :lang==="en"
    ?["Introduce yourself to travellers worldwide.","Tell us where and when you are available.","What can you offer during the stay?","What experience do you offer?","Your preferences for a perfect match.","Set your rates. Be transparent.","Show your best self and verify your identity.","Activate your profile with a monthly subscription."]
    :["Preséntate a las viajeras de todo el mundo.","Indica dónde y cuándo estás disponible.","Lo que puedes ofrecer durante la estancia.","¿Qué experiencia propones?","Tus preferencias para una compatibilidad perfecta.","Define tu precio. Sé transparente.","Muestra lo mejor de ti y verifica tu identidad.","Activa tu perfil con una suscripción mensual."];

  const CURRENCIES=["EUR","USD","MAD","GBP","CAD","AED","JPY","MXN"];
  const INCL=lang==="fr"
    ?["Transport inclus","Repas inclus","Visites guidées","Activités nautiques","Soirées organisées","Brunch inclus"]
    :lang==="en"
    ?["Transport included","Meals included","Guided tours","Water activities","Organized evenings","Brunch included"]
    :["Transporte incluido","Comidas incluidas","Visitas guiadas","Actividades náuticas","Veladas organizadas","Brunch incluido"];
  const SEX_PREFS=lang==="fr"
    ?["Romantique exclusif","Aventure sans tabou","Câlins & tendresse","Tout explorer ensemble","Relation complice","À définir ensemble"]
    :lang==="en"
    ?["Exclusive romance","Bold adventure","Cuddles & tenderness","Explore together","Intimate connection","To define together"]
    :["Romance exclusivo","Aventura sin tabú","Caricias & ternura","Explorar juntos","Conexión íntima","A definir juntos"];
  const LOOKING=lang==="fr"
    ?["Vacances romantiques","Aventure & découverte","Séjour luxe","Expérience culturelle","Weekend escapade","Voyage longue durée"]
    :lang==="en"
    ?["Romantic vacation","Adventure & discovery","Luxury stay","Cultural experience","Weekend escape","Long-term travel"]
    :["Vacaciones románticas","Aventura & descubrimiento","Estancia de lujo","Experiencia cultural","Escapada de fin de semana","Viaje larga duración"];
  const AGE_PREFS=lang==="fr"?["18–25 ans","26–35 ans","36–45 ans","46–55 ans","Pas de préférence"]:lang==="en"?["18–25","26–35","36–45","46–55","No preference"]:["18–25","26–35","36–45","46–55","Sin preferencia"];
  const RADIUS=lang==="fr"?["Ma ville uniquement","Région proche","Tout le pays","International"]:lang==="en"?["My city only","Nearby region","Whole country","International"]:["Mi ciudad","Región cercana","Todo el país","Internacional"];
  const ID_TYPES=lang==="fr"?["Passeport","Carte d'identité","Permis de conduire"]:lang==="en"?["Passport","ID Card","Driver's License"]:["Pasaporte","DNI / INE","Licencia de conducir"];

  const iStyle={width:"100%",background:"rgba(255,255,255,.04)",border:"1px solid rgba(201,168,76,.2)",borderRadius:10,padding:"10px 13px",color:"#fff",fontSize:12,outline:"none",fontFamily:sans,transition:"border-color .2s"};
  const focus=e=>e.target.style.borderColor=gold;
  const blur=e=>e.target.style.borderColor="rgba(201,168,76,.2)";
  const lbl=t=>React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:"#555",marginBottom:5}},t);
  const sec=(title,children)=>React.createElement("div",{style:{marginBottom:16}},lbl(title),children);
  const chip=(label,active,onClick)=>React.createElement("button",{onClick,style:{padding:"5px 11px",borderRadius:18,fontSize:10,cursor:"pointer",border:`1px solid ${active?gold:"rgba(255,255,255,.1)"}`,background:active?"rgba(201,168,76,.12)":"transparent",color:active?gold:"#666",transition:"all .2s",fontFamily:sans,marginBottom:4}},label);
  const gbox=(children,mb=14)=>React.createElement("div",{style:{background:"rgba(201,168,76,.05)",border:"1px solid rgba(201,168,76,.2)",borderRadius:12,padding:"13px 15px",marginBottom:mb}},children);
  const tog=(k,icon,label,detailKey,detailPh)=>React.createElement("div",{key:k,style:{marginBottom:7}},
    React.createElement("button",{onClick:()=>set(k,!form[k]),style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 12px",borderRadius:9,background:form[k]?"rgba(201,168,76,.1)":"rgba(255,255,255,.03)",border:`1px solid ${form[k]?gold:"rgba(255,255,255,.07)"}`,color:form[k]?gold:"#777",fontSize:12,cursor:"pointer",transition:"all .2s",fontFamily:sans}},
      React.createElement("span",{style:{fontSize:15}},icon),React.createElement("span",null,label),form[k]&&React.createElement("span",{style:{marginLeft:"auto",fontSize:10}},"✓")),
    form[k]&&detailKey&&React.createElement("div",{style:{marginTop:5,paddingLeft:10,borderLeft:"2px solid rgba(201,168,76,.3)"}},
      React.createElement("input",{style:iStyle,placeholder:detailPh,value:form[detailKey],onChange:e=>set(detailKey,e.target.value),onFocus:focus,onBlur:blur}))
  );

  /* DONE */
  if(done)return React.createElement("div",{style:{minHeight:"100vh",background:bg,display:"flex",alignItems:"center",justifyContent:"center",padding:"80px 20px 20px",fontFamily:sans}},
    React.createElement("div",{style:{textAlign:"center",animation:"fadeUp .6s ease",maxWidth:400}},
      React.createElement("div",{style:{width:78,height:78,borderRadius:"50%",margin:"0 auto 18px",background:"linear-gradient(135deg,#C9A84C,#E8C96A)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,animation:"glow 2s ease infinite"}},"✓"),
      React.createElement("h1",{style:{fontFamily:serif,fontSize:30,color:cream,margin:"0 0 10px"}},RL("Bienvenue !","Welcome!","¡Bienvenido!")),
      React.createElement("p",{style:{color:"#666",fontSize:13,lineHeight:1.9,marginBottom:18}},
        RL(`Votre profil a été soumis, ${form.prenom}. Notre équipe le validera sous 48h. Confirmation à ${form.email}.`,
           `Your profile has been submitted, ${form.prenom}. Our team will validate it within 48h. Confirmation sent to ${form.email}.`,
           `Tu perfil fue enviado, ${form.prenom}. Nuestro equipo lo validará en 48h. Confirmación a ${form.email}.`)),
      gbox(React.createElement("div",null,
        [{icon:"📍",v:`${form.ville}, ${form.pays}`},{icon:"💳",v:form.paymentMethod?`39.99 USD/`+RL("mois","month","mes")+" · "+({card:RL("Carte","Card","Tarjeta"),paypal:"PayPal",apple:"Apple Pay",google:"Google Pay"}[form.paymentMethod]||""):""},{icon:"🗣️",v:form.langues.slice(0,3).join(", ")},{icon:"📸",v:form.instagram||""}]
          .filter(r=>r.v).map((r,i)=>React.createElement("div",{key:i,style:{display:"flex",gap:8,marginBottom:5,fontSize:12,color:"#aaa"}},r.icon," ",r.v))
      ),0),
      React.createElement("button",{className:"gbtn",style:{padding:"12px 28px",fontSize:12,letterSpacing:2,marginTop:18},onClick:()=>{setDone(false);setStep(0);}},
        RL("VOIR MON PROFIL →","VIEW MY PROFILE →","VER MI PERFIL →"))
    )
  );

  return React.createElement("div",{style:{minHeight:"100vh",background:bg,paddingTop:68,fontFamily:sans,color:"#fff",paddingBottom:40}},
    React.createElement("div",{style:{maxWidth:560,margin:"0 auto",padding:"0 14px"}},
      /* Header */
      React.createElement("div",{style:{textAlign:"center",marginBottom:20}},
        React.createElement("div",{style:{fontSize:9,letterSpacing:2,color:gold,marginBottom:4}},RL("INSCRIPTION GRATUITE","FREE REGISTRATION","REGISTRO GRATUITO")),
        React.createElement("h2",{style:{fontFamily:serif,fontSize:26,color:cream,margin:"0 0 2px"}},RL("Inscription Homme","Man Registration","Registro Hombre")),
        React.createElement("div",{style:{fontSize:10,color:"#444"}},`${RL("Étape","Step","Paso")} ${step+1} / ${TOTAL}`)
      ),
      /* Card */
      React.createElement("div",{style:{background:"linear-gradient(160deg,#141414,#0d0d0d)",border:"1px solid rgba(201,168,76,.15)",borderRadius:20,padding:"22px 20px",boxShadow:"0 18px 65px rgba(0,0,0,.7)"}},
        /* Progress */
        React.createElement("div",{style:{marginBottom:20}},
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6}},
            barLabels.map((l,i)=>React.createElement("div",{key:i,style:{display:"flex",flexDirection:"column",alignItems:"center",flex:1}},
              React.createElement("div",{style:{width:21,height:21,borderRadius:"50%",background:i<step?"#C9A84C":i===step?"rgba(201,168,76,.25)":"rgba(255,255,255,.05)",border:`2px solid ${i<=step?gold:"rgba(255,255,255,.07)"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,color:i<step?"#000":i===step?gold:"#444",fontWeight:700,transition:"all .3s",marginBottom:3}},i<step?"✓":i+1),
              React.createElement("span",{style:{fontSize:6,letterSpacing:.4,textTransform:"uppercase",color:i===step?gold:"#333",whiteSpace:"nowrap"}},l)
            ))
          ),
          React.createElement("div",{style:{height:2,background:"rgba(255,255,255,.05)",borderRadius:2,position:"relative"}},
            React.createElement("div",{style:{position:"absolute",left:0,top:0,height:"100%",width:`${(step/(TOTAL-1))*100}%`,background:`linear-gradient(90deg,${gold},#E8C96A)`,borderRadius:2,transition:"width .4s ease"}})
          )
        ),
        /* Title */
        React.createElement("div",{style:{marginBottom:16}},
          React.createElement("h3",{style:{fontFamily:serif,fontSize:20,margin:"0 0 3px",color:cream}},stepTitles[step]),
          React.createElement("p",{style:{margin:0,fontSize:11,color:"#555"}},stepDescs[step])
        ),

        /* STEP 0 — Identité */
        step===0&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}},
            React.createElement("div",null,lbl(RL("PRÉNOM *","FIRST NAME *","NOMBRE *")),React.createElement("input",{style:iStyle,placeholder:"Alessandro",value:form.prenom,onChange:e=>set("prenom",e.target.value),onFocus:focus,onBlur:blur})),
            React.createElement("div",null,lbl(RL("NOM *","LAST NAME *","APELLIDO *")),React.createElement("input",{style:iStyle,placeholder:isEn?"Smith":isFr?"Rossi":"García",value:form.nom,onChange:e=>set("nom",e.target.value),onFocus:focus,onBlur:blur}))
          ),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"80px 1fr",gap:10,marginBottom:10}},
            React.createElement("div",null,lbl(RL("ÂGE *","AGE *","EDAD *")),React.createElement("input",{style:iStyle,type:"number",placeholder:"34",min:18,max:80,value:form.age,onChange:e=>set("age",e.target.value),onFocus:focus,onBlur:blur})),
            React.createElement("div",null,lbl(RL("EMAIL *","EMAIL *","CORREO *")),React.createElement("input",{style:iStyle,type:"email",placeholder:"email@example.com",value:form.email,onChange:e=>set("email",e.target.value),onFocus:focus,onBlur:blur})),
            React.createElement("div",null,lbl(RL("MOT DE PASSE * (8 car. min.)","PASSWORD * (min. 8 chars)","CONTRASEÑA * (mín. 8)")),React.createElement("input",{style:iStyle,type:"password",autoComplete:"new-password",value:form.password,onChange:e=>set("password",e.target.value),onFocus:focus,onBlur:blur}))
          ),
          React.createElement("div",{style:{marginBottom:10}},lbl(RL("TÉLÉPHONE","PHONE","TELÉFONO")),React.createElement("input",{style:iStyle,type:"tel",placeholder:"+33 06 12 34 56 78",value:form.phone,onChange:e=>set("phone",e.target.value),onFocus:focus,onBlur:blur})),
          React.createElement("div",{style:{marginBottom:12}},lbl(RL("BIO COURTE","SHORT BIO","BIO CORTA")),
            React.createElement("textarea",{style:{...iStyle,lineHeight:1.6},rows:3,placeholder:RL("Décrivez-vous en quelques mots…","Describe yourself in a few words…","Descríbete en pocas palabras…"),value:form.bio,onChange:e=>set("bio",e.target.value),onFocus:focus,onBlur:blur})
          ),
          gbox(React.createElement("div",null,
            React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:gold,marginBottom:10}},RL("RÉSEAUX SOCIAUX","SOCIAL MEDIA","REDES SOCIALES")),
            React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}},
              [["instagram","📸 Instagram","@username"],["facebook","👤 Facebook","facebook.com/…"],["tiktok","🎵 TikTok","@tiktok"],["website","🌐 "+(RL("Site web","Website","Sitio web")),"www.monsite.com"]].map(([k,l,ph])=>
                React.createElement("div",{key:k},lbl(l),React.createElement("input",{style:iStyle,placeholder:ph,value:form[k],onChange:e=>set(k,e.target.value),onFocus:focus,onBlur:blur}))
              )
            )
          ))
        ),

        /* STEP 1 — Localisation */
        step===1&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}},
            React.createElement("div",null,lbl(RL("PAYS *","COUNTRY *","PAÍS *")),React.createElement("input",{style:iStyle,placeholder:isEn?"Italy":isFr?"Italie":"México",value:form.pays,onChange:e=>set("pays",e.target.value),onFocus:focus,onBlur:blur})),
            React.createElement("div",null,lbl(RL("VILLE *","CITY *","CIUDAD *")),React.createElement("input",{style:iStyle,placeholder:isEn?"Rome":isFr?"Rome":"CDMX",value:form.ville,onChange:e=>set("ville",e.target.value),onFocus:focus,onBlur:blur}))
          ),
          React.createElement("div",{style:{marginBottom:14}},lbl(RL("QUARTIER / ZONE","NEIGHBORHOOD","COLONIA / ZONA")),React.createElement("input",{style:iStyle,placeholder:isEn?"Trastevere, historic center":isFr?"Trastevere, centre historique":"Roma Norte, Polanco…",value:form.quartier,onChange:e=>set("quartier",e.target.value),onFocus:focus,onBlur:blur})),
          sec(RL("DISPONIBILITÉS","AVAILABILITY","DISPONIBILIDAD"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:4}},
              MONTHS.map(m=>chip(m,form.disponibilites.includes(m),()=>toggleArr("disponibilites",m)))
            )
          ),
          sec(RL("RAYON D'ACTION","TRAVEL RADIUS","RADIO DE ACCIÓN"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:4}},
              RADIUS.map(r=>chip(r,form.rayon===r,()=>set("rayon",r)))
            )
          )
        ),

        /* STEP 2 — Atouts */
        step===2&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:"#555",marginBottom:8}},RL("TRANSPORT","TRANSPORT","TRANSPORTE")),
          tog("voiture","🚗",RL("J'ai une voiture","I have a car","Tengo auto"),"vehicule",RL("BMW Série 5, Audi A4…","BMW Series 5, Audi A4…","BMW Serie 5…")),
          tog("moto","🏍️",RL("J'ai une moto","I have a motorbike","Tengo moto"),"motoDesc",RL("Ducati Monster, Honda CB…","Ducati Monster, Honda CB…","Ducati Monster…")),
          React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:"#555",margin:"12px 0 8px"}},RL("HÉBERGEMENT","ACCOMMODATION","ALOJAMIENTO")),
          tog("appartement","🏠",RL("J'ai un appartement","I have an apartment","Tengo departamento"),"apptDesc",RL("Loft vue mer, Penthouse…","Sea view loft, Penthouse…","Loft vista al mar…")),
          tog("piscine","🏊",RL("Accès à une piscine","Pool access","Acceso a alberca"),"piscineDesc",RL("Terrasse privée, villa…","Private terrace, villa…","Terraza privada…")),
          tog("hotel_avec","🛎️",RL("Hôtel avec vous","Hotel with you","Hotel con usted"),"hotelNom",RL("Hotel Arts ★★★★★","Hotel Arts ★★★★★","Hotel Arts ★★★★★")),
          tog("maison_vacances","🏡",RL("Maison de vacances","Holiday home","Casa de vacaciones"),"maisonDesc",RL("Villa Toscane, Dar Marrakech…","Tuscany villa, Dar Marrakech…","Villa Toscana…")),
          !form.voiture&&!form.moto&&!form.appartement&&!form.piscine&&!form.hotel_avec&&!form.maison_vacances&&
            React.createElement("p",{style:{fontSize:10,color:gold,opacity:.7,marginTop:5}},RL("⚠️ Sélectionnez au moins un atout","⚠️ Select at least one asset","⚠️ Selecciona al menos un recurso"))
        ),

        /* STEP 3 — Ambiances & Langues */
        step===3&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          sec(RL("AMBIANCES PROPOSÉES (min. 1)","VIBES OFFERED (min. 1)","AMBIENTES (mín. 1)"),
            React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}},
              PREFS_LIST.map(p=>React.createElement("button",{key:p.id,onClick:()=>toggleArr("preferences",p.id),style:{display:"flex",alignItems:"center",gap:6,padding:"7px 10px",borderRadius:9,background:form.preferences.includes(p.id)?"rgba(201,168,76,.1)":"rgba(255,255,255,.03)",border:`1px solid ${form.preferences.includes(p.id)?gold:"rgba(255,255,255,.07)"}`,color:form.preferences.includes(p.id)?gold:"#666",fontSize:11,cursor:"pointer",transition:"all .2s",fontFamily:sans}},
                React.createElement("span",{style:{fontSize:13}},p.icon),
                React.createElement("span",null,isFr?p.fr:isEn?p.en||p.fr:p.es),
                form.preferences.includes(p.id)&&React.createElement("span",{style:{marginLeft:"auto",fontSize:9}},"✓")
              ))
            )
          ),
          sec(RL("LANGUES PARLÉES (min. 1)","LANGUAGES SPOKEN (min. 1)","IDIOMAS HABLADOS (mín. 1)"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:4}},
              LANGS_LIST.map(l=>chip(l,form.langues.includes(l),()=>toggleArr("langues",l)))
            )
          )
        ),

        /* STEP 4 — Préférences intimes */
        step===4&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          gbox(React.createElement("div",{style:{display:"flex",gap:8,alignItems:"flex-start"}},
            React.createElement("span",{style:{fontSize:17}},"🔒"),
            React.createElement("p",{style:{margin:0,fontSize:11,color:"#777",lineHeight:1.6}},
              RL("Ces informations sont strictement privées. Visibles uniquement par les membres premium.",
                 "This information is strictly private. Visible only to premium members.",
                 "Esta información es estrictamente privada. Solo visible para miembros premium."))
          )),
          sec(RL("CE QUE VOUS PROPOSEZ (min. 1)","WHAT YOU OFFER (min. 1)","LO QUE PROPONES (mín. 1)"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:4}},
              SEX_PREFS.map(p=>chip(p,form.sexPrefs.includes(p),()=>toggleArr("sexPrefs",p)))
            )
          ),
          sec(RL("TYPE DE VOYAGE RECHERCHÉ (min. 1)","TRIP TYPE SOUGHT (min. 1)","TIPO DE VIAJE BUSCADO (mín. 1)"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:4}},
              LOOKING.map(p=>chip(p,form.lookingFor.includes(p),()=>toggleArr("lookingFor",p)))
            )
          ),
          sec(RL("TRANCHE D'ÂGE PRÉFÉRÉE","PREFERRED AGE RANGE","RANGO DE EDAD PREFERIDO"),
            React.createElement("div",{style:{background:"rgba(201,168,76,.06)",border:"1px solid rgba(201,168,76,.2)",borderRadius:12,padding:"16px 16px 12px"}},
              /* Display */
              React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}},
                React.createElement("div",{style:{textAlign:"center"}},
                  React.createElement("div",{style:{fontSize:8,letterSpacing:1,color:"#555",marginBottom:3}},RL("DE","FROM","DESDE")),
                  React.createElement("div",{style:{fontFamily:serif,fontSize:26,color:gold,fontWeight:700,lineHeight:1}},form.ageMin),
                  React.createElement("div",{style:{fontSize:9,color:"#666"}},RL("ans","yrs","años"))
                ),
                React.createElement("div",{style:{flex:1,margin:"0 14px",position:"relative",height:4}},
                  React.createElement("div",{style:{position:"absolute",inset:0,background:"rgba(255,255,255,.06)",borderRadius:2}}),
                  React.createElement("div",{style:{position:"absolute",top:0,bottom:0,left:`${((form.ageMin-18)/62)*100}%`,right:`${100-((form.ageMax-18)/62)*100}%`,background:`linear-gradient(90deg,${gold},#E8C96A)`,borderRadius:2}})
                ),
                React.createElement("div",{style:{textAlign:"center"}},
                  React.createElement("div",{style:{fontSize:8,letterSpacing:1,color:"#555",marginBottom:3}},RL("À","TO","HASTA")),
                  React.createElement("div",{style:{fontFamily:serif,fontSize:26,color:gold,fontWeight:700,lineHeight:1}},form.ageMax),
                  React.createElement("div",{style:{fontSize:9,color:"#666"}},RL("ans","yrs","años"))
                )
              ),
              /* Sliders */
              React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:8}},
                React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
                  React.createElement("span",{style:{fontSize:9,color:"#555",width:28}},RL("Min","Min","Mín")),
                  React.createElement("input",{type:"range",min:18,max:form.ageMax-1,step:1,value:form.ageMin,
                    onChange:e=>set("ageMin",Number(e.target.value)),
                    style:{flex:1,accentColor:gold,cursor:"pointer"}})
                ),
                React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
                  React.createElement("span",{style:{fontSize:9,color:"#555",width:28}},RL("Max","Max","Máx")),
                  React.createElement("input",{type:"range",min:form.ageMin+1,max:80,step:1,value:form.ageMax,
                    onChange:e=>set("ageMax",Number(e.target.value)),
                    style:{flex:1,accentColor:gold,cursor:"pointer"}})
                )
              ),
              /* Quick presets */
              React.createElement("div",{style:{display:"flex",gap:5,flexWrap:"wrap",marginTop:10}},
                React.createElement("div",{style:{fontSize:8,color:"#444",width:"100%",marginBottom:3,letterSpacing:1}},RL("RACCOURCIS","QUICK SELECT","ATAJOS")),
                [[18,30],[25,40],[30,45],[35,55],[18,80]].map(([mn,mx])=>
                  React.createElement("button",{key:`${mn}-${mx}`,onClick:()=>{set("ageMin",mn);set("ageMax",mx);},style:{padding:"3px 10px",borderRadius:14,fontSize:10,cursor:"pointer",border:`1px solid ${form.ageMin===mn&&form.ageMax===mx?gold:"rgba(255,255,255,.1)"}`,background:form.ageMin===mn&&form.ageMax===mx?"rgba(201,168,76,.15)":"transparent",color:form.ageMin===mn&&form.ageMax===mx?gold:"#555",transition:"all .2s",fontFamily:sans}},
                    mn===18&&mx===80?RL("Tout","All","Todo"): `${mn}–${mx}`)
                )
              )
            )
          )
        ),

        /* STEP 5 — Forfait */
        step===5&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          gbox(React.createElement("div",{style:{display:"flex",gap:8,alignItems:"flex-start"}},
            React.createElement("span",{style:{fontSize:17}},"💡"),
            React.createElement("p",{style:{margin:0,fontSize:11,color:"#777",lineHeight:1.6}},
              RL("Indiquez ce que vous souhaitez recevoir. Soyez honnête — cela renforce la confiance des voyageuses.",
                 "Indicate what you'd like to receive. Be honest — it builds trust with travellers.",
                 "Indica lo que deseas recibir. Sé honesto — eso genera confianza en las viajeras."))
          )),
          sec(RL("DEVISE","CURRENCY","DIVISA"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:4}},
              CURRENCIES.map(c=>chip(c,form.devises===c,()=>set("devises",c)))
            )
          ),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:9,marginBottom:14}},
            [[" prixSemaine",RL("/ SEMAINE","/ WEEK","/ SEMANA"),"500"],["prixWeekend",RL("/ WEEKEND","/ WEEKEND","/ FIN SEMANA"),"250"],["prixNuit",RL("/ NUIT","/ NIGHT","/ NOCHE"),"120"]].map(([k,l,ph])=>
              React.createElement("div",{key:k.trim()},
                lbl(l),
                React.createElement("div",{style:{position:"relative"}},
                  React.createElement("input",{style:{...iStyle,paddingRight:36},type:"number",placeholder:ph,value:form[k.trim()],onChange:e=>set(k.trim(),e.target.value),onFocus:focus,onBlur:blur}),
                  React.createElement("span",{style:{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",fontSize:9,color:gold,fontWeight:700}},form.devises)
                )
              )
            )
          ),
          sec(RL("INCLUS DANS LE FORFAIT","INCLUDED IN PACKAGE","INCLUIDO EN EL PAQUETE"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:4}},
              INCL.map(i=>chip(i,form.inclus.includes(i),()=>toggleArr("inclus",i)))
            )
          ),
          React.createElement("div",null,lbl(RL("NOTE SUR LE PAIEMENT","PAYMENT NOTE","NOTA SOBRE EL PAGO")),
            React.createElement("textarea",{style:{...iStyle,lineHeight:1.6},rows:2,placeholder:RL("Ex: Flexible selon la durée et les activités choisies…","E.g. Flexible depending on duration and activities…","Ej: Flexible según duración y actividades…"),value:form.notePayment,onChange:e=>set("notePayment",e.target.value),onFocus:focus,onBlur:blur})
          )
        ),

        /* STEP 6 — Photos & Vérification */
        step===6&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          /* Photos */
          React.createElement("div",{style:{marginBottom:16}},
            lbl(RL("VOS PHOTOS (min. 1 principale)","YOUR PHOTOS (min. 1 main)","TUS FOTOS (mín. 1 principal)")),
            React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:7}},
              form.photos.map((ph,i)=>React.createElement("div",{key:i,style:{position:"relative"}},
                React.createElement("input",{ref:el=>photoRefs.current[i]=el,type:"file",accept:"image/*",style:{display:"none"},onChange:e=>handlePhoto(i,e.target.files[0])}),
                React.createElement("div",{onClick:()=>!ph&&photoRefs.current[i]&&photoRefs.current[i].click(),style:{width:"100%",aspectRatio:"3/4",borderRadius:10,overflow:"hidden",border:`2px dashed ${ph?gold:"rgba(255,255,255,.1)"}`,background:"rgba(255,255,255,.02)",display:"flex",alignItems:"center",justifyContent:"center",cursor:ph?"default":"pointer",position:"relative"}},
                  ph?React.createElement("img",{src:ph,style:{width:"100%",height:"100%",objectFit:"cover"}}):React.createElement("div",{style:{textAlign:"center",color:"#3a3a3a"}},React.createElement("div",{style:{fontSize:18}},"+"),React.createElement("div",{style:{fontSize:7,letterSpacing:1,marginTop:2}},i===0?RL("PRINCIPAL","MAIN","PRINCIPAL"):"+"))
                ),
                i===0&&ph&&React.createElement("div",{style:{position:"absolute",bottom:3,left:"50%",transform:"translateX(-50%)",background:"rgba(201,168,76,.9)",color:"#000",fontSize:7,fontWeight:800,padding:"2px 7px",borderRadius:5,letterSpacing:.8,whiteSpace:"nowrap"}},RL("PRINCIPAL","MAIN","PRINCIPAL")),
                ph&&React.createElement("button",{onClick:()=>removePhoto(i),style:{position:"absolute",top:3,right:3,width:16,height:16,borderRadius:"50%",background:"rgba(0,0,0,.7)",border:"none",color:"#fff",fontSize:9,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}},"×")
              ))
            )
          ),
          /* ID verification */
          gbox(React.createElement("div",null,
            React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:gold,marginBottom:9}},RL("🪪 VÉRIFICATION D'IDENTITÉ","🪪 IDENTITY VERIFICATION","🪪 VERIFICACIÓN DE IDENTIDAD")),
            React.createElement("p",{style:{fontSize:10,color:"#666",marginBottom:10,lineHeight:1.6}},
              RL("Requis pour le badge Vérifié ✓. Vos documents sont chiffrés et jamais partagés.",
                 "Required for the Verified ✓ badge. Your documents are encrypted and never shared.",
                 "Requerido para el badge Verificado ✓. Tus documentos están cifrados y nunca compartidos.")),
            sec(RL("TYPE DE DOCUMENT","DOCUMENT TYPE","TIPO DE DOCUMENTO"),
              React.createElement("div",{style:{display:"flex",gap:5,flexWrap:"wrap"}},
                ID_TYPES.map(t=>chip(t,form.idType===t,()=>set("idType",t)))
              )
            ),
            React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}},
              React.createElement("div",null,
                lbl(RL("RECTO DU DOCUMENT","DOCUMENT FRONT","FRENTE DEL DOCUMENTO")),
                React.createElement("input",{ref:idRef,type:"file",accept:"image/*",style:{display:"none"},onChange:e=>handleId(e.target.files[0])}),
                React.createElement("div",{onClick:()=>idRef.current&&idRef.current.click(),style:{height:80,borderRadius:9,border:`2px dashed ${form.idFile?gold:"rgba(255,255,255,.1)"}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",overflow:"hidden"}},
                  form.idFile?React.createElement("img",{src:form.idFile,style:{width:"100%",height:"100%",objectFit:"cover"}}):React.createElement("div",{style:{textAlign:"center",color:"#3a3a3a"}},React.createElement("div",{style:{fontSize:20}},"🪪"),React.createElement("div",{style:{fontSize:8}},RL("Importer","Upload","Subir")))
                )
              ),
              React.createElement("div",null,
                lbl(RL("SELFIE + DOCUMENT","SELFIE + DOCUMENT","SELFIE + DOCUMENTO")),
                React.createElement("input",{ref:selfieRef,type:"file",accept:"image/*",style:{display:"none"},onChange:e=>handleSelfie(e.target.files[0])}),
                React.createElement("div",{onClick:()=>selfieRef.current&&selfieRef.current.click(),style:{height:80,borderRadius:9,border:`2px dashed ${form.selfieFile?gold:"rgba(255,255,255,.1)"}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",overflow:"hidden"}},
                  form.selfieFile?React.createElement("img",{src:form.selfieFile,style:{width:"100%",height:"100%",objectFit:"cover"}}):React.createElement("div",{style:{textAlign:"center",color:"#3a3a3a"}},React.createElement("div",{style:{fontSize:20}},"🤳"),React.createElement("div",{style:{fontSize:8}},RL("Importer","Upload","Subir")))
                )
              )
            )
          )),
          /* CGU */
          React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:7}},
            [{k:"age18",txt:RL("Je confirme avoir au moins 18 ans.","I confirm I am at least 18 years old.","Confirmo tener al menos 18 años.")},
             {k:"cgu",txt:RL("J'accepte les CGU, la Politique de Confidentialité et le Code de Conduite de Touristic Lover.","I accept the Terms of Service, Privacy Policy and Code of Conduct of Touristic Lover.","Acepto los Términos, la Política de Privacidad y el Código de Conducta de Touristic Lover.")}
            ].map(({k,txt})=>React.createElement("div",{key:k,onClick:()=>set(k,!form[k]),style:{display:"flex",alignItems:"flex-start",gap:9,cursor:"pointer",background:form[k]?"rgba(201,168,76,.06)":"rgba(255,255,255,.02)",border:`1px solid ${form[k]?"rgba(201,168,76,.28)":"rgba(255,255,255,.07)"}`,borderRadius:9,padding:"9px 12px",transition:"all .2s"}},
              React.createElement("div",{style:{width:16,height:16,borderRadius:4,flexShrink:0,marginTop:1,border:`2px solid ${form[k]?gold:"rgba(255,255,255,.2)"}`,background:form[k]?gold:"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#000",fontWeight:900,transition:"all .2s"}},form[k]?"✓":""),
              React.createElement("p",{style:{margin:0,fontSize:10,color:"#666",lineHeight:1.5}},txt)
            ))
          ),
          !form.photos[0]&&React.createElement("p",{style:{fontSize:10,color:gold,marginTop:7,opacity:.7}},RL("⚠️ La photo principale est obligatoire","⚠️ Main photo is required","⚠️ La foto principal es obligatoria"))
        )
      ),

        /* STEP 7 — Abonnement & Paiement */
        step===7&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          /* Price hero */
          React.createElement("div",{style:{textAlign:"center",marginBottom:20}},
            React.createElement("div",{style:{fontFamily:serif,fontSize:46,color:gold,fontWeight:700,lineHeight:1}},"39",React.createElement("span",{style:{fontSize:22,color:"#C9A84C"}}),React.createElement("sup",{style:{fontSize:18,verticalAlign:"super",color:gold}},".99"),React.createElement("span",{style:{fontSize:14,color:"#888",fontWeight:400,marginLeft:4}},"USD")),
            React.createElement("div",{style:{fontSize:12,color:"#666",marginTop:4,letterSpacing:1}},RL("par mois · Annulable à tout moment","per month · Cancel anytime","por mes · Cancela cuando quieras")),
            React.createElement("div",{style:{display:"flex",justifyContent:"center",gap:14,marginTop:14,flexWrap:"wrap"}},
              [{i:"✓",t:RL("Profil visible des voyageuses","Profile visible to travellers","Perfil visible a viajeras")},
               {i:"✓",t:RL("Badge Vérifié ✓","Verified ✓ badge","Badge Verificado ✓")},
               {i:"✓",t:RL("Messagerie illimitée","Unlimited messaging","Mensajería ilimitada")},
               {i:"✓",t:RL("Support prioritaire","Priority support","Soporte prioritario")},
              ].map((b,i)=>React.createElement("div",{key:i,style:{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#aaa"}},
                React.createElement("span",{style:{color:gold,fontWeight:700}},b.i),b.t
              ))
            )
          ),

          /* Payment method selector */
          React.createElement("div",{style:{marginBottom:16}},
            React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:"#555",marginBottom:10}},RL("MODE DE PAIEMENT","PAYMENT METHOD","MÉTODO DE PAGO")),
            React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}},
              [
                {id:"card",   icon:"💳", label:RL("Carte de crédit","Credit Card","Tarjeta de crédito")},
                {id:"paypal", icon:"🅿️", label:"PayPal"},
                {id:"apple",  icon:"🍎", label:"Apple Wallet"},
                {id:"google", icon:"🤖", label:"Google / Android Wallet"},
              ].map(m=>React.createElement("button",{key:m.id,onClick:()=>set("paymentMethod",m.id),style:{display:"flex",alignItems:"center",gap:9,padding:"12px 14px",borderRadius:12,background:form.paymentMethod===m.id?"rgba(201,168,76,.12)":"rgba(255,255,255,.03)",border:`2px solid ${form.paymentMethod===m.id?gold:"rgba(255,255,255,.08)"}`,color:form.paymentMethod===m.id?gold:"#777",fontSize:12,cursor:"pointer",transition:"all .2s",fontFamily:sans,textAlign:"left"}},
                React.createElement("span",{style:{fontSize:22}},m.icon),
                React.createElement("div",null,
                  React.createElement("div",{style:{fontWeight:700,fontSize:12}},m.label),
                  form.paymentMethod===m.id&&React.createElement("div",{style:{fontSize:9,color:gold,marginTop:1}},RL("Sélectionné ✓","Selected ✓","Seleccionado ✓"))
                )
              ))
            )
          ),

          /* Card fields (only if card selected) */
          form.paymentMethod==="card"&&React.createElement("div",{style:{animation:"fadeUp .3s ease"}},
            React.createElement("div",{style:{background:"rgba(255,255,255,.03)",border:"1px solid rgba(201,168,76,.18)",borderRadius:12,padding:"16px 14px",marginBottom:12}},
              /* Card preview */
              React.createElement("div",{style:{background:"linear-gradient(135deg,#1a1a1a,#2a2208)",border:"1px solid rgba(201,168,76,.3)",borderRadius:12,padding:"16px 18px",marginBottom:14,position:"relative",overflow:"hidden"}},
                React.createElement("div",{style:{position:"absolute",top:-20,right:-20,width:100,height:100,borderRadius:"50%",background:"rgba(201,168,76,.08)"}}),
                React.createElement("div",{style:{fontSize:8,letterSpacing:3,color:"#555",marginBottom:8}},RL("VOTRE CARTE","YOUR CARD","TU TARJETA")),
                React.createElement("div",{style:{fontFamily:"'Courier New',monospace",fontSize:15,color:cream,letterSpacing:3,marginBottom:12}},
                  form.cardNumber?form.cardNumber.replace(/(\d{4})/g,"$1 ").trim():"•••• •••• •••• ••••"),
                React.createElement("div",{style:{display:"flex",justifyContent:"space-between"}},
                  React.createElement("div",null,
                    React.createElement("div",{style:{fontSize:7,color:"#555",letterSpacing:1}},RL("TITULAIRE","CARDHOLDER","TITULAR")),
                    React.createElement("div",{style:{fontSize:11,color:cream,marginTop:2}},form.cardName||RL("Votre Nom","Your Name","Tu Nombre"))
                  ),
                  React.createElement("div",null,
                    React.createElement("div",{style:{fontSize:7,color:"#555",letterSpacing:1}},"EXP"),
                    React.createElement("div",{style:{fontSize:11,color:cream,marginTop:2}},form.cardExpiry||"MM/AA")
                  ),
                  React.createElement("div",{style:{fontSize:24,color:gold,opacity:.7}},"💳")
                )
              ),
              /* Card inputs */
              React.createElement("div",{style:{marginBottom:10}},
                React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:"#555",marginBottom:5}},RL("NUMÉRO DE CARTE","CARD NUMBER","NÚMERO DE TARJETA")),
                React.createElement("input",{style:{...iStyle,fontFamily:"'Courier New',monospace",letterSpacing:2},placeholder:"1234 5678 9012 3456",maxLength:19,value:form.cardNumber,onChange:e=>{const v=e.target.value.replace(/\D/g,"").slice(0,16).replace(/(\d{4})/g,"$1 ").trim();set("cardNumber",v);},onFocus:focus,onBlur:blur})
              ),
              React.createElement("div",{style:{marginBottom:10}},
                React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:"#555",marginBottom:5}},RL("NOM DU TITULAIRE","CARDHOLDER NAME","NOMBRE DEL TITULAR")),
                React.createElement("input",{style:iStyle,placeholder:RL("PRÉNOM NOM","FIRST LAST","NOMBRE APELLIDO"),value:form.cardName,onChange:e=>set("cardName",e.target.value.toUpperCase()),onFocus:focus,onBlur:blur})
              ),
              React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}},
                React.createElement("div",null,
                  React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:"#555",marginBottom:5}},RL("EXPIRATION","EXPIRY","EXPIRACIÓN")),
                  React.createElement("input",{style:iStyle,placeholder:"MM/AA",maxLength:5,value:form.cardExpiry,onChange:e=>{let v=e.target.value.replace(/\D/g,"");if(v.length>=2)v=v.slice(0,2)+"/"+v.slice(2,4);set("cardExpiry",v);},onFocus:focus,onBlur:blur})
                ),
                React.createElement("div",null,
                  React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:"#555",marginBottom:5}},"CVC / CVV"),
                  React.createElement("input",{style:iStyle,placeholder:"•••",maxLength:4,type:"password",value:form.cardCVC,onChange:e=>set("cardCVC",e.target.value.replace(/\D/g,"").slice(0,4)),onFocus:focus,onBlur:blur})
                )
              )
            )
          ),

          /* PayPal */
          form.paymentMethod==="paypal"&&React.createElement("div",{style:{animation:"fadeUp .3s ease",background:"rgba(0,48,135,.15)",border:"1px solid rgba(0,112,243,.3)",borderRadius:12,padding:"20px",textAlign:"center",marginBottom:12}},
            React.createElement("div",{style:{fontSize:32,marginBottom:8}},"🅿️"),
            React.createElement("p",{style:{color:"#aaa",fontSize:12,lineHeight:1.7}},
              RL("Vous serez redirigé vers PayPal pour finaliser votre paiement sécurisé de 39,99 USD/mois.",
                 "You will be redirected to PayPal to complete your secure payment of $39.99 USD/month.",
                 "Serás redirigido a PayPal para completar tu pago seguro de $39.99 USD/mes."))
          ),

          /* Apple Wallet */
          form.paymentMethod==="apple"&&React.createElement("div",{style:{animation:"fadeUp .3s ease",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.12)",borderRadius:12,padding:"20px",textAlign:"center",marginBottom:12}},
            React.createElement("div",{style:{fontSize:32,marginBottom:8}},"🍎"),
            React.createElement("p",{style:{color:"#aaa",fontSize:12,lineHeight:1.7}},
              RL("Utilisez Apple Wallet / Apple Pay pour un paiement en un clic de 39,99 USD/mois.",
                 "Use Apple Wallet / Apple Pay for a one-tap payment of $39.99 USD/month.",
                 "Usa Apple Wallet / Apple Pay para un pago de un toque de $39.99 USD/mes."))
          ),

          /* Google Wallet */
          form.paymentMethod==="google"&&React.createElement("div",{style:{animation:"fadeUp .3s ease",background:"rgba(52,168,83,.08)",border:"1px solid rgba(52,168,83,.25)",borderRadius:12,padding:"20px",textAlign:"center",marginBottom:12}},
            React.createElement("div",{style:{fontSize:32,marginBottom:8}},"🤖"),
            React.createElement("p",{style:{color:"#aaa",fontSize:12,lineHeight:1.7}},
              RL("Utilisez Google Pay / Android Wallet pour un paiement sécurisé de 39,99 USD/mois.",
                 "Use Google Pay / Android Wallet for a secure payment of $39.99 USD/month.",
                 "Usa Google Pay / Android Wallet para un pago seguro de $39.99 USD/mes."))
          ),

          /* Security badges */
          React.createElement("div",{style:{display:"flex",justifyContent:"center",gap:16,flexWrap:"wrap",marginTop:14}},
            ["🔒 SSL","🛡️ PCI DSS","🔄 "+RL("Annulable","Cancellable","Cancelable")].map((b,i)=>
              React.createElement("div",{key:i,style:{fontSize:10,color:"#444",display:"flex",alignItems:"center",gap:4}},b)
            )
          )
        ),

      /* Nav */
      React.createElement("div",{style:{display:"flex",gap:9,marginTop:12,justifyContent:step===0?"flex-end":"space-between"}},
        step>0&&React.createElement("button",{onClick:()=>setStep(s=>s-1),style:{padding:"10px 20px",borderRadius:10,border:"1px solid rgba(255,255,255,.09)",background:"transparent",color:"#555",fontSize:11,cursor:"pointer",letterSpacing:.8,fontFamily:sans}},RL("← Retour","← Back","← Volver")),
        React.createElement("button",{
          onClick:()=>step<TOTAL-1?setStep(s=>s+1):submit(),
          disabled:!canNext(),
          className:canNext()?"gbtn":"",
          style:{padding:"10px 26px",borderRadius:10,border:"none",background:canNext()?"":"rgba(255,255,255,.05)",color:canNext()?"#0a0a0a":"#333",fontWeight:800,fontSize:11,letterSpacing:2,cursor:canNext()?"pointer":"not-allowed",fontFamily:serif,minWidth:140}
        },step===TOTAL-1?RL("PAYER & ACTIVER ✦","PAY & ACTIVATE ✦","PAGAR & ACTIVAR ✦"):RL("CONTINUER →","CONTINUE →","CONTINUAR →"))
      ),
      React.createElement("p",{style:{textAlign:"center",fontSize:9,color:"#2a2a2a",marginTop:10}},
        RL("✓ 100% gratuit · Profil validé sous 48h · Données sécurisées","✓ 100% free · Profile validated within 48h · Secure data","✓ 100% gratuito · Perfil validado en 48h · Datos seguros"))
    )
  );
}

/* ── REGISTER WOMAN ── */
function RegisterWoman({lang,setPage}){
  const TOTAL=5;
  const [step,setStep]=useState(0);
  const [done,setDone]=useState(false);
  const [form,setF]=useState({
    prenom:"",nom:"",age:"",email:"",password:"",phone:"",
    pays:"",ville:"",
    lookingFor:[],ageManMin:20,ageManMax:50,
    destinations:[],budget:"",langues:[],
    sexPrefs:[],vibePrefs:[],
    assets:{voiture:false,moto:false,appartement:false,piscine:false,hotel_avec:false,maison_vacances:false},
    photos:[null,null,null,null],
    plan:"mensuel",paymentMethod:"",cardNumber:"",cardName:"",cardExpiry:"",cardCVC:"",
    cgu:false,age18:false,
  });
  const set=(k,v)=>setF(f=>({...f,[k]:v}));
  const [busy,setBusy]=useState(false);
  const submit=async()=>{
    if(busy)return; setBusy(true);
    try{ await signUpWoman(form,lang); setDone(true); }
    catch(e){ alert((lang==="fr"?"Erreur : ":lang==="en"?"Error: ":"Error: ")+(e.message||e)); }
    setBusy(false);
  };

  const toggleArr=(k,v)=>setF(f=>({...f,[k]:f[k].includes(v)?f[k].filter(x=>x!==v):[...f[k],v]}));
  const toggleAsset=(k)=>setF(f=>({...f,assets:{...f.assets,[k]:!f.assets[k]}}));
  const photoRefs=useRef([null,null,null,null]);
  const isFr=lang==="fr"; const isEn=lang==="en";
  const RL=(fr,en,es)=>lang==="fr"?fr:lang==="en"?en:es;

  const PLANS=[
    {id:"mensuel",  price:"39.99", period:RL("/ mois","/ month","/ mes"),     label:RL("Mensuel","Monthly","Mensual"),     desc:RL("Annulable à tout moment","Cancel anytime","Cancela cuando quieras"), popular:false},
    {id:"trimestriel",price:"29.99",period:RL("/ mois","/ month","/ mes"),   label:RL("Trimestriel","Quarterly","Trimestral"), desc:RL("Facturé 89.99 USD/trimestre","Billed $89.99/quarter","Facturado $89.99/trimestre"), popular:true},
    {id:"annuel",   price:"19.99", period:RL("/ mois","/ month","/ mes"),     label:RL("Annuel","Annual","Anual"),         desc:RL("Facturé 239.99 USD/an","Billed $239.99/year","Facturado $239.99/año"), popular:false},
  ];
  const ASSETS_WANT=[
    {k:"voiture",   icon:"🚗", fr:"Voiture",           en:"Car",            es:"Auto"},
    {k:"moto",      icon:"🏍️", fr:"Moto",              en:"Motorbike",      es:"Moto"},
    {k:"appartement",icon:"🏠",fr:"Appartement privé", en:"Private apart.", es:"Departamento"},
    {k:"piscine",   icon:"🏊", fr:"Piscine",           en:"Pool",           es:"Alberca"},
    {k:"hotel_avec",icon:"🛎️", fr:"Hôtel avec moi",   en:"Hotel with me",  es:"Hotel conmigo"},
    {k:"maison_vacances",icon:"🏡",fr:"Maison vacances",en:"Holiday home",  es:"Casa vacaciones"},
  ];
  const LOOKING_FOR={
    fr:["Romance & complicité","Aventure & découverte","Luxe & évasion","Culture locale","Soirées & fête","Weekend escapade","Voyage longue durée","Guide local personnel"],
    en:["Romance & connection","Adventure & discovery","Luxury & escape","Local culture","Parties & nightlife","Weekend getaway","Long-term travel","Personal local guide"],
    es:["Romance & complicidad","Aventura & descubrimiento","Lujo & evasión","Cultura local","Fiestas & vida nocturna","Escapada de fin de semana","Viaje larga duración","Guía local personal"],
  };
  const SEX_PREFS={
    fr:["Romantique exclusif","Aventure sans tabou","Câlins & tendresse","Tout explorer ensemble","À définir ensemble","Discrétion totale"],
    en:["Exclusive romance","Bold adventure","Cuddles & tenderness","Explore together","To define together","Total discretion"],
    es:["Romance exclusivo","Aventura sin tabú","Caricias & ternura","Explorar juntos","A definir juntos","Total discreción"],
  };
  const DESTS_LIST=["Europe","Asie","Amériques","Moyen-Orient","Afrique","Caraïbes","Océanie"];
  const LANGS_LIST=["Français","Anglais","Espagnol","Italien","Arabe","Portugais","Allemand","Japonais"];
  const MONTHS=["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
  const CURRENCIES=["EUR","USD","GBP","CAD","MAD"];

  const canNext=()=>{
    if(step===0) return form.prenom&&form.nom&&form.age&&form.email&&form.password.length>=8;
    if(step===1) return form.lookingFor.length>=1&&Object.values(form.assets).some(Boolean);
    if(step===2) return form.sexPrefs.length>=1;
    if(step===3) return form.photos[0]&&form.cgu&&form.age18;
    if(step===4) return !!form.paymentMethod;
    return true;
  };

  const handlePhoto=(i,file)=>{if(file){FILES.photos[i]=file;const url=URL.createObjectURL(file);setF(f=>{const ps=[...f.photos];ps[i]=url;return{...f,photos:ps};});}};
  const removePhoto=i=>setF(f=>{const ps=[...f.photos];ps[i]=null;return{...f,photos:ps};});

  const iStyle={width:"100%",background:"rgba(255,255,255,.04)",border:"1px solid rgba(201,168,76,.22)",borderRadius:10,padding:"10px 13px",color:"#fff",fontSize:12,outline:"none",fontFamily:sans,transition:"border-color .2s"};
  const focus=e=>e.target.style.borderColor=gold;
  const blur=e=>e.target.style.borderColor="rgba(201,168,76,.22)";
  const lbl=t=>React.createElement("div",{style:{fontSize:8,letterSpacing:2,color:"#555",marginBottom:5,textTransform:"uppercase"}},t);
  const chip=(label,active,onClick,pink=false)=>React.createElement("button",{onClick,style:{padding:"5px 12px",borderRadius:20,fontSize:10,cursor:"pointer",border:`1px solid ${active?(pink?"#e879a0":gold):(pink?"rgba(232,121,160,.2)":"rgba(255,255,255,.1)")}`,background:active?(pink?"rgba(232,121,160,.12)":"rgba(201,168,76,.12)"):"transparent",color:active?(pink?"#e879a0":gold):(pink?"rgba(232,121,160,.5)":"#666"),transition:"all .2s",fontFamily:sans,marginBottom:4}},label);
  const gbox=(children,mb=14)=>React.createElement("div",{style:{background:"rgba(232,121,160,.05)",border:"1px solid rgba(232,121,160,.2)",borderRadius:12,padding:"13px 15px",marginBottom:mb}},children);
  const sec=(title,children)=>React.createElement("div",{style:{marginBottom:16}},lbl(title),children);

  const barLabels=RL(
    ["Identité","Mes Envies","Préférences","Photos","Abonnement"],
    ["Identity","My Wishes","Preferences","Photos","Subscribe"],
    ["Identidad","Mis Deseos","Preferencias","Fotos","Suscripción"]
  );
  const stepTitles=RL(
    ["Votre Identité","Ce que vous cherchez","Vos Préférences","Votre Photo","Votre Abonnement"],
    ["Your Identity","What you're looking for","Your Preferences","Your Photo","Your Subscription"],
    ["Tu Identidad","Lo que buscas","Tus Preferencias","Tu Foto","Tu Suscripción"]
  );

  /* DONE */
  if(done) return React.createElement("div",{style:{minHeight:"100vh",background:bg,display:"flex",alignItems:"center",justifyContent:"center",padding:"80px 20px 20px",fontFamily:sans}},
    React.createElement("div",{style:{textAlign:"center",maxWidth:400,animation:"fadeUp .6s ease"}},
      React.createElement("div",{style:{width:80,height:80,borderRadius:"50%",margin:"0 auto 18px",background:"linear-gradient(135deg,#e879a0,#f4a0c0)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,animation:"glow 2s ease infinite"}},"👑"),
      React.createElement("h1",{style:{fontFamily:serif,fontSize:30,color:cream,margin:"0 0 10px"}},RL("Bienvenue !","Welcome!","¡Bienvenida!")),
      React.createElement("p",{style:{color:"#666",fontSize:13,lineHeight:1.9,marginBottom:20}},
        RL(`Votre compte a été créé, ${form.prenom}. Vous pouvez maintenant découvrir des hommes locaux vérifiés dans le monde entier. Confirmation à ${form.email}.`,
           `Your account has been created, ${form.prenom}. You can now discover verified local men worldwide. Confirmation sent to ${form.email}.`,
           `Tu cuenta fue creada, ${form.prenom}. Ahora puedes descubrir hombres locales verificados en todo el mundo. Confirmación a ${form.email}.`)),
      React.createElement("div",{style:{background:"rgba(232,121,160,.08)",border:"1px solid rgba(232,121,160,.2)",borderRadius:12,padding:"12px 16px",marginBottom:20,textAlign:"left"}},
        React.createElement("div",{style:{fontSize:12,color:"#aaa",marginBottom:5}},`📍 ${form.ville||form.pays}`),
        React.createElement("div",{style:{fontSize:12,color:"#aaa",marginBottom:5}},`💳 ${({mensuel:"39.99",trimestriel:"29.99",annuel:"19.99"}[form.plan])} USD/${RL("mois","month","mes")} · ${({mensuel:RL("Mensuel","Monthly","Mensual"),trimestriel:RL("Trimestriel","Quarterly","Trimestral"),annuel:RL("Annuel","Annual","Anual")}[form.plan])}`),
        React.createElement("div",{style:{fontSize:12,color:"#aaa"}},`🔍 ${form.lookingFor.slice(0,2).join(", ")}`)
      ),
      React.createElement("button",{className:"gbtn",style:{padding:"12px 28px",fontSize:12,letterSpacing:2,marginBottom:12},onClick:()=>setPage("search")},
        RL("DÉCOUVRIR LES HOMMES ✦","DISCOVER MEN ✦","DESCUBRIR HOMBRES ✦")),
      React.createElement("br"),
      React.createElement("button",{style:{background:"transparent",border:"none",color:"#444",fontSize:11,cursor:"pointer"},onClick:()=>{setDone(false);setStep(0);}},
        RL("← Modifier mon profil","← Edit my profile","← Editar mi perfil"))
    )
  );

  return React.createElement("div",{style:{minHeight:"100vh",background:bg,paddingTop:68,fontFamily:sans,color:"#fff",paddingBottom:40}},
    React.createElement("div",{style:{maxWidth:560,margin:"0 auto",padding:"0 14px"}},

      /* Pink top banner */
      React.createElement("div",{style:{background:"linear-gradient(135deg,rgba(232,121,160,.15),rgba(201,168,76,.1))",border:"1px solid rgba(232,121,160,.25)",borderRadius:14,padding:"14px 18px",marginBottom:22,display:"flex",alignItems:"center",gap:12}},
        React.createElement("span",{style:{fontSize:28}},"👩"),
        React.createElement("div",null,
          React.createElement("div",{style:{fontFamily:serif,fontSize:17,color:cream,fontWeight:700}},RL("Espace Femme — C'est vous qui choisissez","Women's Space — You always choose","Espacio Mujer — Tú siempre eliges")),
          React.createElement("div",{style:{fontSize:11,color:"#aaa",marginTop:2}},RL("Inscription premium · Accès illimité aux profils vérifiés","Premium registration · Unlimited access to verified profiles","Registro premium · Acceso ilimitado a perfiles verificados"))
        )
      ),

      /* Header */
      React.createElement("div",{style:{textAlign:"center",marginBottom:20}},
        React.createElement("div",{style:{fontSize:9,letterSpacing:2,color:"#e879a0",marginBottom:4}},RL("INSCRIPTION FEMME","WOMAN REGISTRATION","REGISTRO MUJER")),
        React.createElement("h2",{style:{fontFamily:serif,fontSize:24,color:cream,margin:"0 0 2px"}},RL("Créez votre compte","Create your account","Crea tu cuenta")),
        React.createElement("div",{style:{fontSize:10,color:"#444"}},`${RL("Étape","Step","Paso")} ${step+1} / ${TOTAL}`)
      ),

      /* Card */
      React.createElement("div",{style:{background:"linear-gradient(160deg,#141414,#0d0d0d)",border:"1px solid rgba(232,121,160,.15)",borderRadius:20,padding:"22px 20px",boxShadow:"0 18px 65px rgba(0,0,0,.7)"}},

        /* Progress */
        React.createElement("div",{style:{marginBottom:20}},
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6}},
            barLabels.map((l,i)=>React.createElement("div",{key:i,style:{display:"flex",flexDirection:"column",alignItems:"center",flex:1}},
              React.createElement("div",{style:{width:21,height:21,borderRadius:"50%",background:i<step?"#e879a0":i===step?"rgba(232,121,160,.25)":"rgba(255,255,255,.05)",border:`2px solid ${i<=step?"#e879a0":"rgba(255,255,255,.07)"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,color:i<step?"#fff":i===step?"#e879a0":"#444",fontWeight:700,transition:"all .3s",marginBottom:3}},i<step?"✓":i+1),
              React.createElement("span",{style:{fontSize:6,letterSpacing:.4,textTransform:"uppercase",color:i===step?"#e879a0":"#333",whiteSpace:"nowrap"}},l)
            ))
          ),
          React.createElement("div",{style:{height:2,background:"rgba(255,255,255,.05)",borderRadius:2,position:"relative"}},
            React.createElement("div",{style:{position:"absolute",left:0,top:0,height:"100%",width:`${(step/(TOTAL-1))*100}%`,background:"linear-gradient(90deg,#e879a0,#f4a0c0)",borderRadius:2,transition:"width .4s ease"}})
          )
        ),

        /* Step title */
        React.createElement("div",{style:{marginBottom:16}},
          React.createElement("h3",{style:{fontFamily:serif,fontSize:20,margin:"0 0 3px",color:cream}},stepTitles[step])
        ),

        /* STEP 0 — Identité */
        step===0&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}},
            React.createElement("div",null,lbl(RL("PRÉNOM *","FIRST NAME *","NOMBRE *")),React.createElement("input",{style:iStyle,placeholder:"Sophie",value:form.prenom,onChange:e=>set("prenom",e.target.value),onFocus:focus,onBlur:blur})),
            React.createElement("div",null,lbl(RL("NOM *","LAST NAME *","APELLIDO *")),React.createElement("input",{style:iStyle,placeholder:isEn?"Dupont":"Dupont",value:form.nom,onChange:e=>set("nom",e.target.value),onFocus:focus,onBlur:blur}))
          ),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"70px 1fr",gap:10,marginBottom:10}},
            React.createElement("div",null,lbl(RL("ÂGE *","AGE *","EDAD *")),React.createElement("input",{style:iStyle,type:"number",placeholder:"28",min:18,max:80,value:form.age,onChange:e=>set("age",e.target.value),onFocus:focus,onBlur:blur})),
            React.createElement("div",null,lbl(RL("EMAIL *","EMAIL *","CORREO *")),React.createElement("input",{style:iStyle,type:"email",placeholder:"sophie@email.com",value:form.email,onChange:e=>set("email",e.target.value),onFocus:focus,onBlur:blur})),
            React.createElement("div",null,lbl(RL("MOT DE PASSE * (8 car. min.)","PASSWORD * (min. 8 chars)","CONTRASEÑA * (mín. 8)")),React.createElement("input",{style:iStyle,type:"password",autoComplete:"new-password",value:form.password,onChange:e=>set("password",e.target.value),onFocus:focus,onBlur:blur}))
          ),
          React.createElement("div",{style:{marginBottom:10}},lbl(RL("TÉLÉPHONE","PHONE","TELÉFONO")),React.createElement("input",{style:iStyle,type:"tel",placeholder:"+33 06 12 34 56 78",value:form.phone,onChange:e=>set("phone",e.target.value),onFocus:focus,onBlur:blur})),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}},
            React.createElement("div",null,lbl(RL("PAYS","COUNTRY","PAÍS")),React.createElement("input",{style:iStyle,placeholder:isEn?"France":"France",value:form.pays,onChange:e=>set("pays",e.target.value),onFocus:focus,onBlur:blur})),
            React.createElement("div",null,lbl(RL("VILLE","CITY","CIUDAD")),React.createElement("input",{style:iStyle,placeholder:"Paris",value:form.ville,onChange:e=>set("ville",e.target.value),onFocus:focus,onBlur:blur}))
          )
        ),

        /* STEP 1 — Ce que vous cherchez */
        step===1&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          sec(RL("JE CHERCHE (min. 1)","I'M LOOKING FOR (min. 1)","BUSCO (mín. 1)"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},
              (LOOKING_FOR[lang]||LOOKING_FOR.fr).map(v=>chip(v,form.lookingFor.includes(v),()=>toggleArr("lookingFor",v)))
            )
          ),
          sec(RL("IL DOIT AVOIR (min. 1)","HE MUST HAVE (min. 1)","ÉL DEBE TENER (mín. 1)"),
            React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}},
              ASSETS_WANT.map(a=>React.createElement("button",{key:a.k,onClick:()=>toggleAsset(a.k),style:{display:"flex",alignItems:"center",gap:7,padding:"8px 11px",borderRadius:9,background:form.assets[a.k]?"rgba(232,121,160,.1)":"rgba(255,255,255,.03)",border:`1px solid ${form.assets[a.k]?"#e879a0":"rgba(255,255,255,.07)"}`,color:form.assets[a.k]?"#e879a0":"#666",fontSize:11,cursor:"pointer",transition:"all .2s",fontFamily:sans}},
                React.createElement("span",{style:{fontSize:15}},a.icon),
                React.createElement("span",null,RL(a.fr,a.en,a.es)),
                form.assets[a.k]&&React.createElement("span",{style:{marginLeft:"auto",fontSize:9}},"✓")
              ))
            )
          ),
          /* Age man range */
          React.createElement("div",{style:{marginBottom:14}},
            lbl(RL("ÂGE DE L'HOMME SOUHAITÉ","DESIRED MAN AGE","EDAD DEL HOMBRE DESEADO")),
            React.createElement("div",{style:{background:"rgba(232,121,160,.06)",border:"1px solid rgba(232,121,160,.15)",borderRadius:10,padding:"12px 14px"}},
              React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:8}},
                React.createElement("div",{style:{textAlign:"center"}},React.createElement("div",{style:{fontSize:7,color:"#555"}},RL("DE","FROM","DESDE")),React.createElement("div",{style:{fontFamily:serif,fontSize:22,color:"#e879a0",fontWeight:700}},form.ageManMin)),
                React.createElement("div",{style:{textAlign:"center"}},React.createElement("div",{style:{fontSize:7,color:"#555"}},RL("À","TO","HASTA")),React.createElement("div",{style:{fontFamily:serif,fontSize:22,color:"#e879a0",fontWeight:700}},form.ageManMax))
              ),
              React.createElement("input",{type:"range",min:18,max:form.ageManMax-1,step:1,value:form.ageManMin,onChange:e=>set("ageManMin",Number(e.target.value)),style:{width:"100%",accentColor:"#e879a0",marginBottom:6}}),
              React.createElement("input",{type:"range",min:form.ageManMin+1,max:80,step:1,value:form.ageManMax,onChange:e=>set("ageManMax",Number(e.target.value)),style:{width:"100%",accentColor:"#e879a0"}})
            )
          ),
          sec(RL("DESTINATIONS SOUHAITÉES","DESIRED DESTINATIONS","DESTINOS DESEADOS"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},
              DESTS_LIST.map(d=>chip(d,form.destinations.includes(d),()=>toggleArr("destinations",d)))
            )
          )
        ),

        /* STEP 2 — Préférences intimes */
        step===2&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          gbox(React.createElement("div",{style:{display:"flex",gap:8,alignItems:"flex-start"}},
            React.createElement("span",{style:{fontSize:17}},"🔒"),
            React.createElement("p",{style:{margin:0,fontSize:11,color:"#aaa",lineHeight:1.6}},
              RL("Ces préférences sont strictement confidentielles. Elles nous aident à mieux vous matcher avec les bons profils.",
                 "These preferences are strictly confidential. They help us better match you with the right profiles.",
                 "Estas preferencias son estrictamente confidenciales. Nos ayudan a emparejarte mejor con los perfiles adecuados."))
          )),
          sec(RL("TYPE D'EXPÉRIENCE (min. 1)","EXPERIENCE TYPE (min. 1)","TIPO DE EXPERIENCIA (mín. 1)"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},
              (SEX_PREFS[lang]||SEX_PREFS.fr).map(v=>chip(v,form.sexPrefs.includes(v),()=>toggleArr("sexPrefs",v),true))
            )
          ),
          sec(RL("LANGUES PRÉFÉRÉES","PREFERRED LANGUAGES","IDIOMAS PREFERIDOS"),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},
              LANGS_LIST.map(l=>chip(l,form.langues.includes(l),()=>toggleArr("langues",l)))
            )
          ),
          React.createElement("div",{style:{marginBottom:14}},
            lbl(RL("BUDGET VOYAGE ESTIMÉ","ESTIMATED TRAVEL BUDGET","PRESUPUESTO DE VIAJE")),
            React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},
              (RL(["< 500 USD","500–1 500 USD","1 500–3 000 USD","3 000+ USD","Flexible"],["< $500","$500–$1,500","$1,500–$3,000","$3,000+","Flexible"],["< $500","$500–$1,500","$1,500–$3,000","$3,000+","Flexible"])).map(b=>chip(b,form.budget===b,()=>set("budget",b)))
            )
          )
        ),

        /* STEP 3 — Photos */
        step===3&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          React.createElement("p",{style:{margin:"0 0 14px",fontSize:12,color:"#666",lineHeight:1.6}},
            RL("Ajoutez une photo de profil. Les profils avec photo reçoivent 8× plus de matchs.","Add a profile photo. Profiles with photos get 8× more matches.","Agrega una foto de perfil. Los perfiles con foto reciben 8× más coincidencias.")),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:18}},
            form.photos.map((ph,i)=>React.createElement("div",{key:i,style:{position:"relative"}},
              React.createElement("input",{ref:el=>photoRefs.current[i]=el,type:"file",accept:"image/*",style:{display:"none"},onChange:e=>handlePhoto(i,e.target.files[0])}),
              React.createElement("div",{onClick:()=>!ph&&photoRefs.current[i]&&photoRefs.current[i].click(),style:{width:"100%",aspectRatio:"1/1",borderRadius:12,overflow:"hidden",border:`2px dashed ${ph?"#e879a0":"rgba(255,255,255,.1)"}`,background:"rgba(255,255,255,.02)",display:"flex",alignItems:"center",justifyContent:"center",cursor:ph?"default":"pointer"}},
                ph?React.createElement("img",{src:ph,style:{width:"100%",height:"100%",objectFit:"cover"}}):React.createElement("div",{style:{textAlign:"center",color:"#3a3a3a"}},React.createElement("div",{style:{fontSize:i===0?24:18}},"📷"),React.createElement("div",{style:{fontSize:7,marginTop:2}},i===0?RL("PRINCIPAL","MAIN","PRINCIPAL"):"+"))
              ),
              ph&&React.createElement("button",{onClick:()=>removePhoto(i),style:{position:"absolute",top:3,right:3,width:16,height:16,borderRadius:"50%",background:"rgba(0,0,0,.7)",border:"none",color:"#fff",fontSize:9,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}},"×")
            ))
          ),
          React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:7}},
            [{k:"age18",txt:RL("Je confirme avoir au moins 18 ans.","I confirm I am at least 18 years old.","Confirmo tener al menos 18 años.")},
             {k:"cgu",txt:RL("J'accepte les CGU, la Politique de Confidentialité et le Code de Conduite de Touristic Lover.","I accept the Terms of Service, Privacy Policy and Code of Conduct.","Acepto los Términos, Política de Privacidad y Código de Conducta de Touristic Lover.")}
            ].map(({k,txt})=>React.createElement("div",{key:k,onClick:()=>set(k,!form[k]),style:{display:"flex",alignItems:"flex-start",gap:9,cursor:"pointer",background:form[k]?"rgba(232,121,160,.06)":"rgba(255,255,255,.02)",border:`1px solid ${form[k]?"rgba(232,121,160,.3)":"rgba(255,255,255,.07)"}`,borderRadius:9,padding:"9px 12px",transition:"all .2s"}},
              React.createElement("div",{style:{width:16,height:16,borderRadius:4,flexShrink:0,marginTop:1,border:`2px solid ${form[k]?"#e879a0":"rgba(255,255,255,.2)"}`,background:form[k]?"#e879a0":"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#fff",fontWeight:900,transition:"all .2s"}},form[k]?"✓":""),
              React.createElement("p",{style:{margin:0,fontSize:10,color:"#666",lineHeight:1.5}},txt)
            ))
          ),
          !form.photos[0]&&React.createElement("p",{style:{fontSize:10,color:"#e879a0",marginTop:7,opacity:.7}},RL("⚠️ La photo principale est obligatoire","⚠️ Main photo is required","⚠️ La foto principal es obligatoria"))
        ),

        /* STEP 4 — Abonnement */
        step===4&&React.createElement("div",{style:{animation:"fadeUp .35s ease"}},
          /* Plans */
          React.createElement("div",{style:{marginBottom:18}},
            lbl(RL("CHOISISSEZ VOTRE PLAN","CHOOSE YOUR PLAN","ELIGE TU PLAN")),
            React.createElement("div",{style:{display:"flex",flexDirection:"column",gap:9}},
              PLANS.map(pl=>React.createElement("div",{key:pl.id,onClick:()=>set("plan",pl.id),style:{cursor:"pointer",border:`2px solid ${form.plan===pl.id?"#e879a0":"rgba(255,255,255,.08)"}`,borderRadius:14,padding:"14px 16px",background:form.plan===pl.id?"rgba(232,121,160,.08)":"rgba(255,255,255,.02)",transition:"all .2s",position:"relative"}},
                pl.popular&&React.createElement("div",{style:{position:"absolute",top:-9,right:14,background:"#e879a0",color:"#fff",fontSize:8,fontWeight:800,padding:"2px 10px",borderRadius:8,letterSpacing:1}},RL("POPULAIRE","POPULAR","POPULAR")),
                React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},
                  React.createElement("div",null,
                    React.createElement("div",{style:{fontSize:13,color:cream,fontWeight:700,fontFamily:serif}},pl.label),
                    React.createElement("div",{style:{fontSize:10,color:"#666",marginTop:2}},pl.desc)
                  ),
                  React.createElement("div",{style:{textAlign:"right"}},
                    React.createElement("div",{style:{fontFamily:serif,fontSize:22,color:form.plan===pl.id?"#e879a0":gold,fontWeight:700}},pl.price," USD"),
                    React.createElement("div",{style:{fontSize:10,color:"#555"}},pl.period)
                  )
                )
              ))
            )
          ),
          /* Payment method */
          lbl(RL("MODE DE PAIEMENT","PAYMENT METHOD","MÉTODO DE PAGO")),
          React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}},
            [{id:"card",icon:"💳",label:RL("Carte de crédit","Credit Card","Tarjeta de crédito")},{id:"paypal",icon:"🅿️",label:"PayPal"},{id:"apple",icon:"🍎",label:"Apple Pay"},{id:"google",icon:"🤖",label:"Google Pay"}].map(pm=>React.createElement("button",{key:pm.id,onClick:()=>set("paymentMethod",pm.id),style:{display:"flex",alignItems:"center",gap:8,padding:"11px 13px",borderRadius:11,background:form.paymentMethod===pm.id?"rgba(232,121,160,.1)":"rgba(255,255,255,.03)",border:`2px solid ${form.paymentMethod===pm.id?"#e879a0":"rgba(255,255,255,.08)"}`,color:form.paymentMethod===pm.id?"#e879a0":"#777",fontSize:11,cursor:"pointer",transition:"all .2s",fontFamily:sans}},
              React.createElement("span",{style:{fontSize:19}},pm.icon),
              React.createElement("div",null,
                React.createElement("div",{style:{fontWeight:700,fontSize:11}},pm.label),
                form.paymentMethod===pm.id&&React.createElement("div",{style:{fontSize:9,color:"#e879a0",marginTop:1}},RL("Sélectionné ✓","Selected ✓","Seleccionado ✓"))
              )
            ))
          ),
          /* Card fields */
          form.paymentMethod==="card"&&React.createElement("div",{style:{background:"rgba(255,255,255,.03)",border:"1px solid rgba(232,121,160,.18)",borderRadius:12,padding:"14px 13px",marginBottom:12,animation:"fadeUp .3s ease"}},
            React.createElement("div",{style:{marginBottom:9}},lbl(RL("NUMÉRO DE CARTE","CARD NUMBER","NÚMERO DE TARJETA")),React.createElement("input",{style:{...iStyle,fontFamily:"monospace",letterSpacing:2},placeholder:"1234 5678 9012 3456",maxLength:19,value:form.cardNumber,onChange:e=>{const v=e.target.value.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();set("cardNumber",v);},onFocus:focus,onBlur:blur})),
            React.createElement("div",{style:{marginBottom:9}},lbl(RL("NOM DU TITULAIRE","CARDHOLDER NAME","NOMBRE DEL TITULAR")),React.createElement("input",{style:iStyle,placeholder:RL("PRÉNOM NOM","FIRST LAST","NOMBRE APELLIDO"),value:form.cardName,onChange:e=>set("cardName",e.target.value.toUpperCase()),onFocus:focus,onBlur:blur})),
            React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}},
              React.createElement("div",null,lbl("EXPIRATION"),React.createElement("input",{style:iStyle,placeholder:"MM/AA",maxLength:5,value:form.cardExpiry,onChange:e=>{let v=e.target.value.replace(/\D/g,"");if(v.length>=2)v=v.slice(0,2)+"/"+v.slice(2,4);set("cardExpiry",v);},onFocus:focus,onBlur:blur})),
              React.createElement("div",null,lbl("CVC / CVV"),React.createElement("input",{style:iStyle,placeholder:"•••",maxLength:4,type:"password",value:form.cardCVC,onChange:e=>set("cardCVC",e.target.value.replace(/\D/g,"").slice(0,4)),onFocus:focus,onBlur:blur}))
            )
          ),
          form.paymentMethod==="paypal"&&React.createElement("div",{style:{background:"rgba(0,48,135,.1)",border:"1px solid rgba(0,112,243,.2)",borderRadius:12,padding:"16px",textAlign:"center",marginBottom:12,animation:"fadeUp .3s ease"}},React.createElement("div",{style:{fontSize:26,marginBottom:6}},"🅿️"),React.createElement("p",{style:{color:"#aaa",fontSize:11,lineHeight:1.7}},RL("Vous serez redirigé vers PayPal pour finaliser votre paiement sécurisé.","You will be redirected to PayPal to complete your secure payment.","Serás redirigido a PayPal para completar tu pago seguro."))),
          form.paymentMethod==="apple"&&React.createElement("div",{style:{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.1)",borderRadius:12,padding:"16px",textAlign:"center",marginBottom:12,animation:"fadeUp .3s ease"}},React.createElement("div",{style:{fontSize:26,marginBottom:6}},"🍎"),React.createElement("p",{style:{color:"#aaa",fontSize:11,lineHeight:1.7}},RL("Utilisez Apple Pay pour un paiement rapide et sécurisé.","Use Apple Pay for a fast, secure payment.","Usa Apple Pay para un pago rápido y seguro."))),
          form.paymentMethod==="google"&&React.createElement("div",{style:{background:"rgba(52,168,83,.07)",border:"1px solid rgba(52,168,83,.2)",borderRadius:12,padding:"16px",textAlign:"center",marginBottom:12,animation:"fadeUp .3s ease"}},React.createElement("div",{style:{fontSize:26,marginBottom:6}},"🤖"),React.createElement("p",{style:{color:"#aaa",fontSize:11,lineHeight:1.7}},RL("Utilisez Google Pay pour un paiement sécurisé en un clic.","Use Google Pay for a secure one-click payment.","Usa Google Pay para un pago seguro con un clic."))),
          React.createElement("div",{style:{display:"flex",justifyContent:"center",gap:14,flexWrap:"wrap",marginTop:10}},
            ["🔒 SSL","🛡️ PCI DSS","🔄 "+RL("Annulable","Cancellable","Cancelable")].map((b,i)=>React.createElement("span",{key:i,style:{fontSize:10,color:"#444"}},b))
          )
        )
      ),

      /* Nav buttons */
      React.createElement("div",{style:{display:"flex",gap:9,marginTop:12,justifyContent:step===0?"flex-end":"space-between"}},
        step>0&&React.createElement("button",{onClick:()=>setStep(s=>s-1),style:{padding:"10px 20px",borderRadius:10,border:"1px solid rgba(255,255,255,.09)",background:"transparent",color:"#555",fontSize:11,cursor:"pointer",fontFamily:sans}},RL("← Retour","← Back","← Volver")),
        React.createElement("button",{
          onClick:()=>step<TOTAL-1?setStep(s=>s+1):submit(),
          disabled:!canNext(),
          className:canNext()?"gbtn":"",
          style:{padding:"10px 26px",borderRadius:10,border:"none",background:canNext()?"":"rgba(255,255,255,.05)",color:canNext()?"#0a0a0a":"#333",fontWeight:800,fontSize:11,letterSpacing:2,cursor:canNext()?"pointer":"not-allowed",fontFamily:serif,minWidth:140}
        },step===TOTAL-1?RL("PAYER & ACTIVER ✦","PAY & ACTIVATE ✦","PAGAR & ACTIVAR ✦"):RL("CONTINUER →","CONTINUE →","CONTINUAR →"))
      ),
      React.createElement("p",{style:{textAlign:"center",fontSize:9,color:"#2a2a2a",marginTop:10}},
        RL("✓ Paiement sécurisé · ✓ Accès immédiat · ✓ Annulable à tout moment","✓ Secure payment · ✓ Immediate access · ✓ Cancel anytime","✓ Pago seguro · ✓ Acceso inmediato · ✓ Cancela cuando quieras"))
    )
  );
}

/* ── APP ── */
export default function App(){
  const [page,setPage]=useState("home");
  const [lang,setLang]=useState("fr");
  const [man,setMan]=useState(null);
  useEffect(()=>{window.scrollTo({top:0,behavior:"smooth"});},[page]);
  return React.createElement("div",{style:{background:"#070707",minHeight:"100vh"}},
    React.createElement("style",null,G),
    React.createElement(Nav,{page,setPage,lang,setLang}),
    page==="home"     && React.createElement(Home,    {lang,setPage,setMan}),
    page==="search"   && React.createElement(Search,  {lang,setPage,setMan}),
    page==="profile"  && React.createElement(Profile, {man:man||MEN[0],lang,setPage}),
    page==="register" && React.createElement(Register,{lang}),
    page==="register-woman" && React.createElement(RegisterWoman,{lang,setPage})
  );
}

