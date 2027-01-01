"use strict";
module.exports=function(configuration,storage){
 const names={clearColor:"Farbe entfernen",tableSet:"Audio Switcher mit beiden LEDs",tableKey:"Audioausgänge bearbeiten",tableLeft:"Ausgabe • links",tableRight:"Ausgabe • rechts",toggleOutput:"Nächster Audioausgang",outputLed:"Ausgabe • links",outputRight:"Ausgabe • rechts"};
 const english={clearColor:"Clear color",tableSet:"Audio Switcher with both LEDs",tableKey:"Edit audio outputs",tableLeft:"Output • left",tableRight:"Output • right",toggleOutput:"Next audio output",outputLed:"Output • left",outputRight:"Output • right"};
 Object.assign(names,{empty:"Kein Gerät ausgewählt",remove:"❌ Entfernen",add:"＋ Gerät auswählen",offline:"Gerät getrennt"});
 Object.assign(english,{empty:"No device selected",remove:"❌ Remove",add:"＋ Select device",offline:"Device disconnected"});
 const translations={en:english,de:names,
   fr:{
     clearColor:"Effacer la couleur",tableSet:"Audio Switcher avec les deux LED",
     tableKey:"Modifier les sorties audio",toggleOutput:"Sortie audio suivante",
     tableLeft:"Sortie • gauche",tableRight:"Sortie • droite",
     empty:"Aucun appareil sélectionné",remove:"❌ Retirer",add:"＋ Choisir un appareil",offline:"Appareil déconnecté"
   },
   pl:{
     clearColor:"Usuń kolor",tableSet:"Audio Switcher z obiema diodami LED",
     tableKey:"Edytuj wyjścia audio",toggleOutput:"Następne wyjście audio",
     tableLeft:"Wyjście • lewa dioda",tableRight:"Wyjście • prawa dioda",
     empty:"Nie wybrano urządzenia",remove:"❌ Usuń",add:"＋ Wybierz urządzenie",offline:"Urządzenie odłączone"
   },
   ja:{
     clearColor:"色を解除",tableSet:"Audio Switcher（左右のLED）",
     tableKey:"オーディオ出力を編集",toggleOutput:"次のオーディオ出力",
     tableLeft:"出力 • 左",tableRight:"出力 • 右",
     empty:"デバイス未選択",remove:"❌ 削除",add:"＋ デバイスを選択",offline:"デバイス未接続"
   }
 };
 translations.en.switchHint="Press to cycle through the selected outputs. Both LEDs show the active output’s color.";
 translations.de.switchHint="Jeder Tastendruck wechselt zum nächsten gewählten Ausgang. Beide LEDs zeigen die Farbe des aktiven Ausgangs.";
 translations.fr.switchHint="Chaque pression passe à la sortie sélectionnée suivante. Les deux LED indiquent la couleur de la sortie active.";
 translations.pl.switchHint="Każde naciśnięcie przełącza na kolejne wybrane wyjście. Obie diody LED pokazują kolor aktywnego wyjścia.";
 translations.ja.switchHint="ボタンを押すたびに、選択した出力が順番に切り替わります。左右のLEDは使用中の出力の色で点灯します。";
 function locale(){
   const raw=String(configuration.getLanguage?.()||"en").trim().toLowerCase();
   const base=raw.split(/[-_]/)[0];
   return {raw,base:Object.hasOwn(translations,base)?base:"en"};
 }
 function tr(key){
   return translations[locale().base][key]??english[key];
 }
 const palette=[
   ["Rot","FF0000","FF2D46"],["Zinnoberrot","FF3800","FF3C2F"],
   ["Orange","FF8000","FF4800"],["Bernstein","FFB800","FFA318"],
   ["Gelb","FFFF00","FFE600"],["Limette","80FF00","AAE135"],
   ["Grün","00FF00","00D66B"],["Mint","00FF80","00C0AB"],
   ["Cyan","00FFFF","00ABC2"],["Azurblau","0080FF","0094DD"],
   ["Blau","0000FF","536BFF"],["Violett","8000FF","873DFF"],
   ["Magenta","FF00FF","C12AD4"],["Pink","FF0080","EA1A95"],

 ].map(([name,value,swatch])=>({label:"\u200B",value:"#"+value,swatch:"#"+swatch,description:name}));
 palette.push({label:"❌",value:"#000000",description:"clearColor"});
 const count=16;
 const field=(kind,i)=>kind+(i>2?"Slot":"")+i;
 for(let i=1;i<=count;i++){
   english[field("device",i)]="Output "+i;
   english[field("color",i)]="Color for output "+i;
   names[field("device",i)]="Ausgang "+i;
   names[field("color",i)]="Farbe für Ausgang "+i;
 }
 const colors=["Red","Vermilion","Orange","Amber","Yellow","Lime","Green","Mint","Cyan","Azure","Blue","Violet","Magenta","Pink"];
 colors.forEach((value,i)=>{
   const key="ledColor"+i;
   names[key]=palette[i].description;
   english[key]=value;
   palette[i].description=key;
 });
 const formats={
   fr:["Sortie ","Couleur de la sortie ",["Rouge","Vermillon","Orange","Ambre","Jaune","Vert citron","Vert","Menthe","Cyan","Azur","Bleu","Violet","Magenta","Rose"]],
   pl:["Wyjście ","Kolor wyjścia ",["Czerwony","Cynobrowy","Pomarańczowy","Bursztynowy","Żółty","Limonkowy","Zielony","Miętowy","Cyjan","Lazurowy","Niebieski","Fioletowy","Magenta","Różowy"]],
   ja:["出力 ","出力 ",["赤","朱色","オレンジ","アンバー","黄","ライム","緑","ミント","シアン","アジュールブルー","青","紫","マゼンタ","ピンク"]]
 };
 for(const [lang,[output,color,labels]] of Object.entries(formats)){
   const t=translations[lang];
   t.outputLed=t.tableLeft;
   t.outputRight=t.tableRight;
   for(let i=1;i<=count;i++){
     t[field("device",i)]=output+i;
     t[field("color",i)]=color+i+(lang==="ja"?" の色":"");
   }
   labels.forEach((value,i)=>{t["ledColor"+i]=value});
 }
 const {raw,base}=locale();
 const dictionaries={...translations};
 if(/^[a-z]{2,3}([-_][a-z0-9]+)*$/.test(raw)) dictionaries[raw]=translations[base];
 configuration.registerI18n(dictionaries);
 function occupied(kind,i){
   const key=field(kind,i);
   const all=[{field:key,truthy:true},{field:key,ne:"none"}];
   if(kind==="color")all.push({field:key,ne:"#000000"});
   return {all};
 }
 // Keep occupied rows and the first free slot visible, even after a middle deletion.
 function visibility(kind,i){
   if(i<=3)return {};
   const earlier=Array.from({length:i-3},(_,n)=>occupied(kind,n+3));
   return {visibleWhen:{any:[occupied(kind,i),{all:earlier}]}};
 }
 const cleanup=[];
 const linux=process.platform==="linux";
 let native=null,busy=false,closed=false,timer,run;
 const listeners=new Set();
 function parsePipeWire(objects){
   const meta=objects.find(o=>o.type==="PipeWire:Interface:Metadata"&&o.props?.["metadata.name"]==="default");
   let sink=meta?.metadata?.find(v=>v.key==="default.audio.sink")?.value;
   if(typeof sink==="string")sink=JSON.parse(sink);
   const rows=[];
   for(const o of objects){
     const p=o.info?.props;
     if(o.type!=="PipeWire:Interface:Node"||p?.["media.class"]!=="Audio/Sink"||!p["node.name"]||!Number.isInteger(o.id))continue;
     const id=p["node.name"];
     rows.push({id,node:o.id,name:p["node.description"]||p["node.nick"]||id,isDefault:id===sink?.name});
   }
   return rows;
 }
 function refresh(){
   if(!run||busy||closed)return;
   busy=true;
   run("/usr/bin/pw-dump",[],{timeout:2000,maxBuffer:8388608},(err,out)=>{
     busy=false;if(closed)return;
     let next=null;
     if(!err)try{const rows=parsePipeWire(JSON.parse(out));if(rows.length)next=rows;}catch{}
     if(err?.code==="ENOENT"){clearInterval(timer);run=null;}
     if(JSON.stringify(next)===JSON.stringify(native))return;
     native=next;for(const f of listeners)f();
   });
 }
 if(linux&&typeof require==="function"&&typeof setInterval==="function"){
   try{
     run=require("child_process").execFile;
     timer=setInterval(refresh,1500);timer.unref?.();refresh();
   }catch{run=null;}
 }
 cleanup.push(()=>{closed=true;if(timer)clearInterval(timer);listeners.clear()});

 function build(keyName,left,right){
   let devices=[],cfg={};
   const lamps=new Map();
   let sdk=[];listeners.add(()=>{sync(sdk);paint()});
   function sync(list){
     if(Array.isArray(list))sdk=list.filter(d=>d?.id!=null&&String(d.deviceType).toLowerCase()!=="microphone");
     devices=native?native.map(d=>{
       const old=sdk.find(s=>s.name===d.id||String(s.id)===d.id);
       return {...d,alias:old&&String(old.id)};
     }):sdk;
   }
   function selected(){
     const result=[];
     for(let i=1;i<=count;i++){
       const id=cfg[field("device",i)];
       if(!id||id==="none"||result.some(r=>r.id===id))continue;
       const device=devices.find(d=>(String(d.id)===id||d.alias===id)&&(linux||d.available!==false));
       if(device&&!result.some(r=>r.id===String(device.id)))result.push({id:String(device.id),node:device.node,i,active:device.isDefault});
     }
     return result;
   }
   const syncKey="pairedColors271_"+keyName;
   let paired={};
   try{paired={...(storage?.get(syncKey)||{})};}catch{}
   function paint(){
     const row=selected().find(x=>x.active);
     const k=row&&field("color",row.i);
     const entries=Array.from(lamps.values());
     const v=k&&(paired[k]??entries.find(x=>x.side===0)?.led.configuration?.[k]??entries[0]?.led.configuration?.[k]);
     const color=/^#[0-9a-f]{6}$/i.test(v)?v:row?.i===1?"#0000FF":row?.i===2?"#00FF00":"#000000";
     for(const {led} of entries)led.set(Array(led.numberOfLeds??1).fill(color));
   }
   const audio=w=>{
     const widget=w.useSystemAvailableDevices(event=>{sync(event?.devices);paint()});
     const enable=s=>{s.useChooseOutputDevice()};
     return process.platform==="linux"?widget.useLinuxSDK(enable):widget.useWindowsSDK(enable);
   };
   const key=audio(configuration.registerKey({name:keyName}));
   const leds=[left,right].map(name=>audio(configuration.registerLedCluster({name})));
   function choices(instance,k,i){
     const current=instance?.configuration?.[k];
     const has=!!current&&current!=="none";
     const label=tr(i<=2?"empty":has?"remove":"add");
     const values=[{value:"none",label}];
     if(instance?.speakers?.length)sync(instance.speakers);
     for(const d of devices)if(linux||d.available!==false)values.push({value:current===d.alias&&current?current:String(d.id),label:d.name||String(d.id)});
     if(has&&!values.some(v=>v.value===current))values.push({value:current,label:tr("offline")});
     return values;
   }
   for(let i=1;i<=count;i++){
     const k=field("device",i),c=field("color",i);
     key.addDropdown({key:k,name:k,...(i===1?{description:"switchHint"}:{}),defaultValue:"none",refreshSourceSeconds:3,source:async x=>choices(x,k,i),...visibility("device",i)});
     for(const lamp of leds){
       lamp.addSegmented({key:c,name:c,defaultValue:i===1?"#0000FF":i===2?"#00FF00":"#000000",...visibility("color",i)},palette.map(option=>({...option})));
     }
   }
   function load(x,p){
     if(x.speakers?.length)sync(x.speakers);
     cfg={...x.configuration,...(p?{[p.key]:p.value}:{})};paint();
   }
   key.registerOnInitializeHandler(x=>load(x)).registerOnConfigurationChangeHandler((p,x)=>load(x,p)).registerOnKeyUpHandler(x=>{
     load(x);const list=selected(),idx=list.findIndex(r=>r.active);
     if(!list.length||(idx===0&&list.length===1))return;
     const target=list[(idx+1)%list.length];
     if(linux&&run&&Number.isInteger(target.node)){
       run("/usr/bin/wpctl",["set-default",String(target.node)],{timeout:2000},()=>refresh());
     }else (linux?x.linux:x.windows).setChooseOutputDevice(target.id);
   });
   leds.forEach((lamp,side)=>{
     function setLamp(led,p){
       if(!devices.length&&led.speakers?.length)sync(led.speakers);
       lamps.set(side+":"+led.id,{side,led});
       if(p&&/^color(?:Slot)?[0-9]+$/.test(p.key)&&/^#[0-9a-f]{6}$/i.test(p.value)){
         paired[p.key]=p.value;
         try{storage?.set(syncKey,{...paired});}catch{}
       }
       paint();
     }
     lamp.registerOnInitializeHandler(x=>setLamp(x))
       .registerOnConfigurationChangeHandler((p,x)=>setLamp(x,p))
       .registerOnDeactivateHandler(id=>lamps.delete(side+":"+id));
   });
   cleanup.push(()=>lamps.clear());
 }
 build("tableKey","tableLeft","tableRight");
 build("toggleOutput","outputLed","outputRight");
 configuration.registerLedKeyLedGroup({name:"tableSet",leftLedWidgetName:"tableLeft",keyWidgetName:"tableKey",rightLedWidgetName:"tableRight"});
 return ()=>cleanup.forEach(fn=>fn());
};

