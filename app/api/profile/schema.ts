import { z } from "zod/v4"

export const searchParamsValidate = z.object({
   fName : z.string().optional(),
    lName : z.string().optional(),
    search : z.string().optional()
})

export type SearchParamsValidate = z.infer<typeof searchParamsValidate>