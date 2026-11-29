const fs=require('node:fs/promises'),path=require('node:path');
module.exports=async function notices(engine,snapshot,output,{signal,onLog}={}){
 const script=path.join(path.dirname(output),'make-app-engine-notices.gd'),destination=path.join(output,'GODOT_LICENSES.txt');
 const source=`extends SceneTree
func _initialize():
	var file = FileAccess.open(OS.get_cmdline_user_args()[0], FileAccess.WRITE)
	if not file:
		quit(2)
		return
	file.store_string(Engine.get_license_text() + "\\n\\nThird-party copyrights and licenses\\n" + JSON.stringify(Engine.get_copyright_info(), "\\t") + "\\n" + JSON.stringify(Engine.get_license_info(), "\\t"))
	file.close()
	quit(0)
`;
 await fs.writeFile(script,source);try{await require('./toolchains.cjs').run(engine,['--headless','--path',snapshot,'--script',script,'--',destination],{signal,onLog,timeout:30000});if(!(await fs.stat(destination)).size)throw Error('Godot license notices were not generated.');}finally{await fs.rm(script,{force:true});}
};
