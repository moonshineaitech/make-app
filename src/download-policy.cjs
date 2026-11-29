function origin(value){try{const url=new URL(value);if(!['http:','https:','appdock:'].includes(url.protocol)||!url.host)return null;return url.protocol==='appdock:'?url.protocol+'//'+url.host:url.origin;}catch{return null;}}
function allowed(item,page){const source=origin(item.getInitiatorOrigin?.());return !!item.hasUserGesture?.()&&!!source&&source===origin(page);}
module.exports={allowed};
