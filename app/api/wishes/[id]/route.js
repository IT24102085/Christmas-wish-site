import { NextResponse } from "next/server";
import { getWishes } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// Card eka open karama / gift eka open karama database eke mark karanawa
export async function PATCH(req, { params }) {
  try {
    const { action } = await req.json();
    const update =
      action === "open"
        ? {
            $set: { opened: true, openedAt: new Date() },
            $inc: { openCount: 1 },
          }
        : action === "gift"
        ? { $set: { giftOpened: true, giftOpenedAt: new Date() } }
        : null;

    if (!update) return NextResponse.json({ error: "Bad action" }, { status: 400 });

    const wishes = await getWishes();
    await wishes.updateOne({ _id: params.id }, update, { upsert: true });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
