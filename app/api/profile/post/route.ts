import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import { CreatedProfile, createProfile, createUser } from "./schema";
import { success, ZodError } from "zod/v4";
import { createNewProfile } from "./query";


export const POST = async (request: NextRequest) => {

    try {
        const key = request.headers.get('api-key');
        const validKey = process.env.NEXT_API_KEY;
        const isAuthorized = key && validKey && key === validKey;
        if (!isAuthorized) {
            return NextResponse.json({
                success: false,
                message: "UNAUTHORIZED USER",
                statusCode: 500,
            })

        }

        //body
        let body: unknown
        try {
            body = await request.json();
        }
        catch {
            return NextResponse.json({
                success: false,
                error: "Not found"

            }, { status: 400 });
        }


        //validate
        const parsed = createUser.safeParse(body);
        const isValidated = parsed.success;
        const supabase = await createClient();
        let updateProfile: CreatedProfile;

        if (!isValidated) {
            return NextResponse.json({
                success: false,
                error: ZodError,
            })

        }
        const data = parsed.data

        try {
            const { data: AuthUser, error } = await supabase.auth.admin.createUser({
                email: data.email,
                password: data.password,
                email_confirm: true,
                user_metadata: {
                    fName: data.fName,
                    lName: data.lName,
                }

            });


            if (!AuthUser || error) {
                return NextResponse.json({
                    success: false,
                    error: "A user with this email is already exists"
                })

            }

            updateProfile = {
                userId: AuthUser.user.id,
                fName: data.fName,
                lName: data.lName,
                email: data.email,
                mobile_no: data.mobile_no,
            }


            const newProfile = await createNewProfile(updateProfile)
        }
        catch {
            return NextResponse.json({
                success: false,
                error: "AUTH USER-ID CREATION FAILED"
            })
        }



    }
    catch {

        return {
            success: false,
            error: "oopsss something went wrong",
        }



    }
}