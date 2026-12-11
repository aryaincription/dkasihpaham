import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { createRecipientSession } from "@/lib/recipient-session";

export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const pin = typeof body.pin === "string" ? body.pin : "";
    if (!/^\d{7}$/.test(pin)) return NextResponse.json({error:"Invalid code."},{status:400});
    const db = supabaseAdmin();
    const {data: recipients,error} = await db.from("recipients").select("id,pin_hash,is_active").eq("is_active",true);
    if (error) throw error;
    let match: {id:string}|null = null;
    for (const recipient of recipients ?? []) {
      if (await bcrypt.compare(pin,recipient.pin_hash)) { match={id:recipient.id}; break; }
    }
    if (!match) return NextResponse.json({error:"Invalid code."},{status:401});
    await createRecipientSession(match.id);
    return NextResponse.json({ok:true});
  } catch (error) {
    console.error("Unlock error:",error);
    return NextResponse.json({error:"Something went wrong. Please try again."},{status:500});
  }
}
