import { db } from "@/db";
import { profile } from "@/db/schema";

import { and, eq, ilike } from "drizzle-orm";

export type GetProfile = {
    fName: string;
    lName: string;
    search: string;
}

export async function getProfile({ fName, lName, search }: GetProfile) {

    const filter = [];
    if (fName) {
        filter.push(eq(profile.fname, fName));
    }

    if (lName) {
        filter.push(eq(profile.lname, lName));
    }
    if (search) {
        filter.push(ilike(profile.fname, `%${search}%`));
    }

   const query = db.select({
  fName: profile.fname,
  lName: profile.lname,
}).from(profile);

if (filter.length) {
  query.where(and(...filter));
}

const result = await query;
return result;
}

