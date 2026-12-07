// Keep the first failing diagnostic as well as the tail of verbose output.
function create(){
 let first='',tail='',pending='',capturing=false;
 return{
  write(value){const text=String(value);tail=(tail+text).slice(-14000);pending+=text;const lines=pending.split(/\r?\n/);pending=lines.pop().slice(-4000);for(const line of lines){if(!capturing&&/\berror\b|exception|fatal|\bTS\d{4}\b|error\[E\d{4}\]/i.test(line))capturing=true;if(capturing&&first.length<6000)first=(first+line+'\n').slice(0,6000);}},
  snapshot(){if(!first||tail.includes(first.trim()))return tail;return first+'\n[Recent output]\n'+tail;}
 };
}
module.exports={create};
