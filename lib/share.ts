export async function shareCard(text:string,share:boolean){
 const c=document.createElement('canvas');c.width=1080;c.height=1080;
 const x=c.getContext('2d');if(!x)throw Error('Canvas unavailable');
 x.fillStyle='#101010';x.fillRect(0,0,1080,1080);x.fillStyle='#ff521b';x.fillRect(0,0,1080,18);x.font='bold 64px sans-serif';x.fillText('ROAST.ME',70,120);
 function wrap(size:number){x!.font='bold '+size+'px sans-serif';const out:string[]=[];for(const paragraph of text.split('\n')){if(!paragraph.trim()){out.push('');continue}let line='';for(const word of paragraph.split(/\s+/)){if(line&&x!.measureText(line+' '+word).width>940){out.push(line);line=word}else line+=(line?' ':'')+word}out.push(line)}return out}
 let size=40,lines=wrap(size);while(size>18&&lines.length*size*1.3>720){size-=2;lines=wrap(size)}
 const step=size*1.3;let y=210;x.fillStyle='#fff';for(const line of lines){x.fillText(line,70,y,940);y+=step}
 x.fillStyle='#ff521b';x.font='bold 26px sans-serif';x.fillText('YOU ASKED FOR HONESTY.',70,1010);
 const blob=await new Promise<Blob>((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('PNG failed'))));const file=new File([blob],'roast-me.png',{type:'image/png'});
 if(share&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e instanceof Error&&e.name==='AbortError')return;}}
 const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
