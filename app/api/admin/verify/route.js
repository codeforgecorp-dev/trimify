import { NextResponse } from "next/server";
import { cookies } from "next/headers";
export async function GET() {
    try{
      
        const cookieStore = await cookies(); // no await
        const token = cookieStore.get("admin_token")?.value;
    
        
        if(token){
            return NextResponse.json({success:true,message:"Admin Authorized"})
        }else{
            return NextResponse.json({error:404,message:"Invalid Login"})
        }
        
        
    }catch(err){
      
        return NextResponse.json({error:200}) 
    }
}
