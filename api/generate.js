export default async function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed."});
 const token=process.env.REPLICATE_API_TOKEN,version=process.env.REPLICATE_MODEL_VERSION;
 if(!token||!version)return res.status(503).json({error:"AI generation is not connected yet. Add REPLICATE_API_TOKEN and a compatible REPLICATE_MODEL_VERSION in Vercel environment variables."});
 try{const body=req.body||{},prompt=body.prompt,aspect_ratio=body.aspect_ratio||"16:9",duration=Number(body.duration||5),image=body.image;
 if(typeof prompt!=="string"||prompt.trim().length<8||prompt.length>1200)return res.status(400).json({error:"Enter a prompt between 8 and 1200 characters."});
 if(image&&(typeof image!=="string"||!/^data:image\/(png|jpeg|webp);base64,/.test(image)||image.length>7000000))return res.status(400).json({error:"The image must be a PNG, JPG or WEBP file smaller than 5 MB."});
 const input={prompt:prompt.trim(),aspect_ratio,duration};if(image)input.image=image;
 const response=await fetch("https://api.replicate.com/v1/predictions",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json",Prefer:"wait=1"},body:JSON.stringify({version,input})});
 const data=await response.json();if(!response.ok)return res.status(response.status).json({error:data.detail||data.title||"The AI provider rejected the request. Check the selected model's input fields."});
 return res.status(200).json({id:data.id,status:data.status});
 }catch(error){return res.status(500).json({error:"Unable to contact the AI video provider."})}
}