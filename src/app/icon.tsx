import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  const imagePath = join(process.cwd(), "public", "images", "casual.jpg");
  const imageData = readFileSync(imagePath);
  const base64Image = `data:image/jpeg;base64,${imageData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          borderRadius: "50%",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={base64Image}
          alt="Favicon"
          style={{
            width: "160%",
            height: "160%",
            objectFit: "cover",
            objectPosition: "center 20%",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
