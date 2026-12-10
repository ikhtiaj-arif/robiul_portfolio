import { getProfile } from "@/data/localize";
import { ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${getProfile("en").name}, ${getProfile("en").designation}`;

export default function OpenGraphImage() {
  return renderOg("en");
}
