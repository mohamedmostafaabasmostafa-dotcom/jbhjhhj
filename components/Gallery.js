import Image from "next/image";

const images = [
  { src: "/painting1.jpg", title: "لوحة 1" },
  { src: "/painting2.jpg", title: "لوحة 2" },
];

export default function Gallery() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", padding: "20px" }}>
      {images.map((img, index) => (
        <div key={index} style={{ textAlign: "center" }}>
          <Image src={img.src} alt={img.title} width={400} height={300} />
          <p>{img.title}</p>
        </div>
      ))}
    </div>
  );
}
