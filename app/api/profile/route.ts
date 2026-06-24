import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { profile } from "@/db/schema/user/profile";
import { searchParamsValidate } from "./schema";
import { ZodError } from "zod/v4";
import { getProfile } from "./query";
import { timestamp } from "drizzle-orm/gel-core";

export async function GET(request : NextRequest) {
    const requestId = crypto.randomUUID();
  const startTime = Date.now();
 try{


      // const key = request.headers.get('api-key');
      // const validKey = process.env.NEXT_API_KEY;
      // const isAuthorized = key && validKey && key === validKey;
      // if(!isAuthorized){
      //   return NextResponse.json({
      //     success : false,
      //     message : "UNAUTHORIZED USER",
      //     statusCode : 500,
      //   })
      // } 

      const {searchParams} = new URL(request.url);
      const rawParams ={
        fName : searchParams.get("fName")|| "",
        lName : searchParams.get("lName") || "",
        search : searchParams.get("search") || ""
      }

      const validatedParams = searchParamsValidate.parse(rawParams);
      if(!validatedParams){
          return NextResponse.json({
            success : false,
            message : "VALIDATION FAILED",
            error : ZodError
          },
        {
          status : 400
        })   
      }
   {
    const data = await getProfile({fName : rawParams.fName,
      lName : rawParams.lName,
      search : rawParams.search,
    })

    return NextResponse.json({
      success: true,
      data,
    });
  } }
catch (error) {
  console.error(error);

  return NextResponse.json({
    success: false,
    message: "INTERNAL SERVER ERROR",
    error: error instanceof Error ? error.message : "Unknown Error",
    reqId : requestId,
    time : startTime,
  }, {
    status: 500
  });
}
  }

