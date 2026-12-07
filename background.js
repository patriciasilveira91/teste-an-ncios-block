"use strict";
const ALLOWED_PROTOCOLS=new Set(["http:","https:"]);
const VIDEO_EXT=/\.(mp4|webm|mov|m4v|ogv)(?:$|[?#])/i;
function safeFilename(url,suggested){
 const clean=(suggested||"").replace(/[\\/:*?"<>|]/g,"_").trim();
 if(clean&&/\.(mp4|webm|mov|m4v|ogv)$/i.test(clean))return clean;
 try{const name=decodeURIComponent(new URL(url).pathname.split("/").pop()||"video.mp4");return name.includes(".")?name:name+".mp4";}catch{return "video.mp4";}
}
chrome.runtime.onMessage.addListener((message,sender,sendResponse)=>{
 if(message?.type!=="VIDEOGRAB_DOWNLOAD")return;
 try{
  const url=new URL(message.url);
  if(!ALLOWED_PROTOCOLS.has(url.protocol))throw new Error("Somente links HTTP ou HTTPS podem ser baixados.");
  if(!VIDEO_EXT.test(url.href))throw new Error("Este link não parece ser um arquivo de vídeo direto compatível.");
  chrome.downloads.download({url:url.href,filename:safeFilename(url.href,message.filename),saveAs:true},downloadId=>{
   if(chrome.runtime.lastError)sendResponse({ok:false,error:chrome.runtime.lastError.message});
   else sendResponse({ok:true,downloadId});
  });
 }catch(error){sendResponse({ok:false,error:error.message||"Não foi possível iniciar o download."});}
 return true;
});