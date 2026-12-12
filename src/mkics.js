const e=require('./engine.js');
const ICON={salud:'💧',fe:'🙏',pareja:'💛',comida:'🥗',trabajo:'💼',ejercicio:'🚶‍♀️',estudio:'📚',ocio:'🎨',autocuidado:'🧖‍♀️',hogar:'🏠',finanzas:'💰',familia:'👨‍👩‍👧'};
const pad=n=>(n<10?'0':'')+n, dt=(ds,h)=>{const H=Math.floor(h),M=Math.round((h-H)*60);return ds.replace(/-/g,'')+'T'+pad(H)+pad(M)+'00'};
const q=s=>s.replace(/[,;]/g,'\\$&');
const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MiNuevaVida//ES','CALSCALE:GREGORIAN','X-WR-CALNAME:Mi vida','REFRESH-INTERVAL;VALUE=DURATION:P1D','X-PUBLISHED-TTL:P1D'];
let d=e.parse(process.argv[2]),n=+process.argv[3];
for(let i=0;i<n;i++){const ds=e.iso(e.addDays(d,i));for(const x of e.dayPlan(ds)){if(!x.alert||x.cat==='trabajo')continue;
 L.push('BEGIN:VEVENT','UID:'+ds+'-'+x.id+'@mivida','DTSTAMP:20261210T000000Z','DTSTART:'+dt(ds,x.t),'DTEND:'+dt(ds,x.end||x.t+0.25),'SUMMARY:'+q(ICON[x.cat]+' '+x.title));
 if(x.note)L.push('DESCRIPTION:'+q(x.note));
 L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+q(x.title),'TRIGGER:-PT0M','END:VALARM','END:VEVENT')}}
L.push('END:VCALENDAR');process.stdout.write(L.join('\r\n'));
