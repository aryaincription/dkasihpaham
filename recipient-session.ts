import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "little_detective_access";
function secret() {
  const value = process.env.RECIPIENT_SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("RECIPIENT_SESSION_SECRET must contain at least 32 characters.");
  return new TextEncoder().encode(value);
}
export async function createRecipientSession(recipientId: string) {
  const token = await new SignJWT({ recipientId, purpose: "recipient-access" })
    .setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("2h").sign(secret());
  const jar = await cookies();
  jar.set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 2 });
}
export async function getRecipientId() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.purpose === "recipient-access" && typeof payload.recipientId === "string" ? payload.recipientId : null;
  } catch { return null; }
}
export async function clearRecipientSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}
