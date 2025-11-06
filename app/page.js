"use client";
import { useEffect, useState } from "react";
import axios from "axios";



export default function Home() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");


  useEffect(() => {
    axios.get("http://localhost:3000/api/v1/posts")

    .then((res) => {
      const data = res.data;
    
      // Eğer data array değilse array'e çevir
      setPosts(Array.isArray(data) ? data : []);
    })
    
      .catch((err) => {
        console.log("API Hatası:", err);
      });
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>📌 Blog Yazıları</h1>
      <form onSubmit={(e) => {
  e.preventDefault();
  axios.post("http://localhost:3000/api/v1/posts", {
    post: { title, body }
  })
  .then(() => {
    alert("Yazı başarıyla eklendi 🎉");
    setTitle("");
    setBody("");
    window.location.reload();
  })
  .catch((err) => console.log("Ekleme Hatası:", err));
}}>

  <input 
    type="text" 
    placeholder="Başlık" 
    value={title} 
    onChange={(e) => setTitle(e.target.value)}
    style={{ width: "300px", padding: "8px", marginRight: "10px" }}
  />

  <input 
    type="text" 
    placeholder="İçerik" 
    value={body} 
    onChange={(e) => setBody(e.target.value)}
    style={{ width: "300px", padding: "8px", marginRight: "10px" }}
  />

  <button type="submit" style={{ padding: "8px 16px" }}>
    Ekle
  </button>

</form>

<hr />

      
      <hr />

      {posts.length === 0 && <p>Yükleniyor...</p>}

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            marginBottom: "25px",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "6px",
          }}
        >
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
