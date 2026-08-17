import { StudioClient } from "./StudioClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "內容管理後台",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <StudioClient />;
}
