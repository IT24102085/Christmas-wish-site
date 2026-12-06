import { notFound } from "next/navigation";
import { getWishes } from "@/lib/mongodb";
import WishExperience from "@/components/WishExperience";

export const dynamic = "force-dynamic";

export default async function WishPage({ params }) {
  const wishes = await getWishes();
  const wish = await wishes.findOne({ _id: params.id });
  if (!wish) notFound();

  return (
    <WishExperience
      id={wish._id}
      toName={wish.toName}
      fromName={wish.fromName}
      message={wish.message}
    />
  );
}
