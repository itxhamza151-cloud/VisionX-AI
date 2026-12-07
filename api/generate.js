export default async function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed."});
 const token=process.env.REPLICATE_API_TOKEN;
 if(!token)return res.status(503).json({error:"AI generation is not connected yet. Add REPLICATE_API_TOKEN in Vercel environment variables."});
 try{
  const body=req.body||{},prompt=body.prompt,duration=Number(body.duration||5),image=body.image;
  if(typeof prompt!=="string"||prompt.trim().length<8||prompt.length>1200)return res.status(400).json({error:"Enter a prompt between 8 and 1200 characters."});
  if(![5,10].includes(duration))return res.status(400).json({error:"Choose a 5 or 10 second video."});
  let model,input,url;
  if(image){
   if(typeof image!=="string"||!/^data:image\/(png|jpeg|webp);base64,/.test(image)||image.length>7000000)return res.status(400).json({error:"The image must be a PNG, JPG or WEBP file smaller than 5 MB."});
   model="wan-video/wan-2.5-i2v";
   input={prompt:prompt.trim(),image,duration,resolution:"720p",enable_prompt_expansion:true};
  }else{
   model="wan-video/wan-2.5-t2v";
   const sizes={"16:9":"1280*720","9:16":"720*1280","1:1":"960*960"};
   input={prompt:prompt.trim(),size:sizes[body.aspect_ratio]||"1280*720",duration,negative_prompt:"",enable_prompt_expansion:true};
  }
  url="https://api.replicate.com/v1/models/"+model+"/predictions";
  const response=await fetch(url,{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json",Prefer:"wait=1"},body:JSON.stringify({input})});
  const data=await response.json();
  if(!response.ok)return res.status(response.status).json({error:data.detail||data.title||"The AI provider rejected the request. Check your Replicate account and billing."});
  return res.status(200).json({id:data.id,status:data.status});
 }catch(error){return res.status(500).json({error:"Unable to contact the AI video provider."})}
}
