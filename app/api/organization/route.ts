import { db } from "@/db";
import { organization } from "@/db/schema";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const key = request.headers.get('api-key');
        const validKey = process.env.NEXT_API_KEY;
        const isAuthorized = key && validKey && key === validKey
        if (!isAuthorized) {
            return NextResponse.json({
                success: false,
                statusCode: 400,
                message: "UUAUTHORIZED USER"

            })
        }
        const data = await db.select().from(organization)
        return NextResponse.json({
            success: true, data
        })
    } catch {
        return NextResponse.json({
            success: false,
            statusCode: 500,
            message: "INTERNAL SERVER ERROR"
        })
    }


}