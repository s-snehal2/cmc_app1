
import z, { infer } from "zod/v4";


export const createUser = z.object({
    userId : z.uuid(),
   fName : z.string().min(2, "FName should have atleast 2 character"),
   lName : z.string().min(2, "LName should have atleast 2 character"),
   email : z.email().min(1 ,"Email should not empty"),
   mobile_no : z.number(),
   password : z.string()

})

export const createProfile = z.object({
    userId : z.uuid(),
   fName : z.string().min(2, "FName should have atleast 2 character"),
   lName : z.string().min(2, "LName should have atleast 2 character"),
   email : z.email().min(1 ,"Email should not empty"),
   mobile_no : z.number(),
   

})

export type CreatedUser = z.infer<typeof createUser>
export type CreatedProfile = z.infer<typeof createProfile>
