import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#103f43", color: "#f7f8f6", fontSize: 28, borderRadius: 12 }}>
        {profile.monogram.en}
      </div>
    ),
    size,
  );
}
