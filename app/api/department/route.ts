import { db } from "@/db";
import { depart } from "@/db/schema";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const key = request.headers.get('api-key');
        const vaildkey = process.env.NEXT_API_KEY;
        const isAuthorized = key && vaildkey && key === vaildkey;
        if (!isAuthorized) {
            return NextResponse.json({
                success: false,
                statusCode: 400,
                message: "UNAUTHERIZED USER"
            })
        }
        const data = await db.select().from(depart);
        return (
            NextResponse.json({
                success: true,
                data
            })
        )
    }
    catch {
        return NextResponse.json({
            success: false,
            statusCode: 500,
            message: "INTERNAL SERVER ERROR"
        })
    }
}