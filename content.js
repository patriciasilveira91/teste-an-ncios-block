"use strict";
(()=>{if(window.__videoGrabInstalled)return;window.__videoGrabInstalled=true;
 const VIDEO_EXT=/\.(mp4|webm|mov|m4v|ogv)(?:$|[?#])/i,HLS_DASH=/\.(m3u8|mpd)(?:$|[?#])/i;
 function absolute(raw){try{const u=new URL(raw,location.href);return ["http:","https:"].includes(u.protocol)?u.href:null;}catch{return null;}}
 function collect(){
  const found=new Map();
  const add=(raw,label,type)=>{const url=absolute(raw);if(!url||HLS_DASH.test(url))return;if(!VIDEO_EXT.test(url)&&!/^video\//i.test(type||""))return;
   if(!found.has(url))found.set(url,{url,filename:decodeURIComponent(url.split("/").pop().split("?")[0])||"video",label:label||"Vídeo encontrado",type:type||"Arquivo de vídeo"});};
  document.querySelectorAll("video").forEach((video,index)=>{add(video.currentSrc||video.src,video.getAttribute("aria-label")||("Vídeo "+(index+1)),"");video.querySelectorAll("source").forEach(source=>add(source.src,"Fonte do vídeo "+(index+1),source.type));});
  document.querySelectorAll("a[href], source[src]").forEach((el,index)=>add(el.href||el.src,el.getAttribute("download")||el.textContent.trim().slice(0,60)||("Arquivo "+(index+1)),el.type||""));
  return {pageTitle:document.title,pageUrl:location.href,videos:Array.from(found.values())};
 }
 chrome.runtime.onMessage.addListener((message,_sender,sendResponse)=>{if(message?.type==="VIDEOGRAB_SCAN")sendResponse({ok:true,...collect()});});
})();