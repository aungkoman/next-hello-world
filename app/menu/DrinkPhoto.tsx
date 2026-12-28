import Image from "next/image";

// Frame the photo at the bottom of the two-page spread. All prices are rendered as searchable text.
export default function DrinkPhoto() {
  return (
    <div
      style={{
        marginBottom: "clamp(16px, 2vw, 24px)",
        borderRadius: "clamp(14px, 2vw, 24px)",
        overflow: "hidden",
        aspectRatio: "3.15",
        position: "relative",
        background: "#fae5d0",
      }}
    >
      <Image
        src="/food/drinks.webp"
        alt=""
        fill
        sizes="(max-width: 1340px) 90vw, 1200px"
        style={{ objectFit: "cover", objectPosition: "center bottom" }}
      />
    </div>
  );
}
