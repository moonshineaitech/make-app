// Keep the gzip format understood by existing exported-app receivers.
const profiles=Object.freeze({
 fast:Object.freeze({profile:'fast',level:1,label:'Faster creation'}),
 balanced:Object.freeze({profile:'balanced',level:6,label:'Balanced'}),
 compact:Object.freeze({profile:'compact',level:9,label:'Maximum compression'})
});
function select(value='balanced'){
 if(typeof value!=='string'||!Object.hasOwn(profiles,value))throw Error('Choose balanced, fast or compact compression.');
 return profiles[value];
}
module.exports={select,profiles};
