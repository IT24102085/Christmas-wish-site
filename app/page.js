import WishExperience from "@/components/WishExperience";
import { wish } from "@/lib/wishConfig";

export default function Home() {
  return <WishExperience id="main" {...wish} />;
}
