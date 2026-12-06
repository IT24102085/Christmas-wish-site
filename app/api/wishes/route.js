import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { getWishes } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const clean = (v, max) => String(v ?? "").trim().slice(0, max);

// Aluth wish ekak hadanawa
export async function POST(req) {
  try {
    const body = await req.json();
    const toName = clean(body.toName, 40);
    const fromName = clean(body.fromName, 40);
    const message = clean(body.message, 600);

    if (!toName || !message) {
      return NextResponse.json({ error: "Nama saha wish eka oni" }, { status: 400 });
    }

    const id = randomBytes(5).toString("hex"); // eg: a1b2c3d4e5
    const wishes = await getWishes();
    await wishes.insertOne({
      _id: id,
      toName,
      fromName,
      message,
      createdAt: new Date(),
      opened: false,
      openedAt: null,
      giftOpened: false,
    });

    return NextResponse.json({ id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
