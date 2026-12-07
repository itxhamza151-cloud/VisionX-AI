export default async function handler(req,res){
 if(req.method!=="GET")return res.status(405).json({error:"Method not allowed."});
 const token=process.env.REPLICATE_API_TOKEN,id=req.query.id;
 if(!token)return res.status(503).json({error:"AI provider is not configured."});
 if(typeof id!=="string"||!/^[a-f0-9-]{10,}$/i.test(id))return res.status(400).json({error:"A valid generation ID is required."});
 try{const response=await fetch("https://api.replicate.com/v1/predictions/"+encodeURIComponent(id),{headers:{Authorization:"Bearer "+token}});
 const data=await response.json();if(!response.ok)return res.status(response.status).json({error:data.detail||"Could not retrieve generation status."});
 return res.status(200).json({status:data.status,output:data.output,error:data.error});
 }catch(error){return res.status(500).json({error:"Unable to contact the AI video provider."})}
}