import { permanentRedirect } from "next/navigation";

export default function LegacyCapcutRedirectPage() {
  permanentRedirect("/blog/09");
}
