import { useState } from "react";

export default function AdminPanel() {
  const [paintings, setPaintings] = useState([
    { title: "لوحة 1", imageUrl: "/painting1.jpg" },
    { title: "لوحة 2", imageUrl: "/painting2.jpg" },
  ]);

  const addPainting = () => {
    const newTitle = prompt("ادخل اسم اللوحة:");
    const newUrl = prompt("ادخل رابط الصورة:");
    if (newTitle && newUrl) {
      setPaintings([...paintings, { title: newTitle, imageUrl: newUrl }]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={addPainting}>➕ اضافة لوحة</button>
      <ul>
        {paintings.map((p, i) => (
          <li key={i}>{p.title} - <img src={p.imageUrl} alt={p.title} width="100" /></li>
        ))}
      </ul>
    </div>
  );
}
