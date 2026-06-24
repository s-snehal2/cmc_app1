
import { db } from "@/db";
import { profile } from "@/db/schema";
import { CreatedProfile } from "./schema";


export const createNewProfile = async ({data}:{data : CreatedProfile})=>{
try{
    
    const [userProfile] = await db.insert(profile).values({
        
            authId: data.userId,
            fname: data.fName,
            lname: data.lName,
            email: data.email,
            mobile_no: data.mobile_no,
          
    }).onConflictDoNothing()
    return userProfile;
}
catch{
    return {
        success : false,
        error : "oopsss something went wrong"
    }
}
}

