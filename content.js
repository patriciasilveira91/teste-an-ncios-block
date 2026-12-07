"use strict";
(()=>{if(window.__videoGrabInstalled)return;window.__videoGrabInstalled=true;
 const MP4_EXT=/\.mp4(?:$|[?#])/i,HLS_DASH=/\.(m3u8|mpd)(?:$|[?#])/i;
 function absolute(raw){try{const u=new URL(raw,location.href);return ["http:","https:"].includes(u.protocol)?u.href:null;}catch{return null;}}
 function collect(){
  const found=new Map();
  const add=(raw,label)=>{const url=absolute(raw);if(!url||HLS_DASH.test(url)||!MP4_EXT.test(url))return;
   if(!found.has(url))found.set(url,{url,filename:decodeURIComponent(url.split("/").pop().split("?")[0])||"video.mp4",label:label||"Vídeo MP4",type:"video/mp4"});};
  document.querySelectorAll("video").forEach((video,index)=>{add(video.currentSrc||video.src,"Vídeo "+(index+1));video.querySelectorAll("source").forEach(source=>add(source.src,"Fonte MP4 do vídeo "+(index+1)));});
  document.querySelectorAll("a[href], source[src]").forEach((el,index)=>add(el.href||el.src,el.getAttribute("download")||el.textContent.trim().slice(0,60)||("Arquivo MP4 "+(index+1))));
  return {pageTitle:document.title,pageUrl:location.href,videos:Array.from(found.values())};
 }
 chrome.runtime.onMessage.addListener((message,_sender,sendResponse)=>{if(message?.type==="VIDEOGRAB_SCAN")sendResponse({ok:true,...collect()});});
})();