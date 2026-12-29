// Optional local inference only. Never send chat messages to a remote inference endpoint.
let model;
self.onmessage=async ({data})=>{
 try{
 if(data.load){
 const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2');
 env.allowLocalModels=false;
 env.backends.onnx.wasm.numThreads=1;
 model=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{device:'wasm',dtype:'q8',progress_callback:p=>{
 if(p.status==='progress'&&p.total>10000000)postMessage({progress:Math.floor(p.progress)})
 }});
 postMessage({ready:true});return
 }
 const out=await model(data.history,{max_new_tokens:200,do_sample:false,repetition_penalty:1.12});
 const reply=out[0].generated_text.at(-1).content.trim();if(!reply)throw Error();
 postMessage({reply})
 }catch{postMessage({failed:true})}
};
