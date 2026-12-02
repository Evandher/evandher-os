import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Settings",
  "Customize your Evandher OS desktop.",
  "/settings",
);
export default function Settings() {
  return <h1>Desktop settings</h1>;
}
