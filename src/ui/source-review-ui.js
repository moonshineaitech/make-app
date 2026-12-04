// Creation-time evidence, never a live claim about a project edited afterward.
(scope=>{
 function describe(review){
  if(!review||review.schemaVersion!==1)return null;
  if(review.status==='changed')return{label:'Source updated during creation',copy:'This app uses the earlier captured files. Rebuild to include newer edits from your project.',notice:true};
  if(review.status==='unknown')return{label:'Source check incomplete',copy:'This app uses the files captured during creation. Large, linked or unreadable folders can limit the check; pause edits before rebuilding.',notice:true};
  if(review.status==='unchanged')return{label:'No source changes detected during creation',copy:'The checked project-file metadata matched when the app was created. Later edits need a new export.',notice:false};
  return null;
 }
 const api=Object.freeze({describe});if(typeof module!=='undefined'&&module.exports)module.exports=api;else scope.makeAppSourceReview=api;
})(globalThis);
