import React from 'react'
import { useState ,useEffect} from 'react'

function App() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
   fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json()) // تبدیل پاسخ به JSON
      .then((data) => setPosts(data)) // ذخیره داده‌ها در state
      .catch((error) => console.error("خطا در گرفتن داده:", error));
  }, []);

  
  return (
    <div style={{ padding: "20px" }}>
      <h1>لیست پست‌ها</h1>
      <ul>
        {posts.slice(0, 10).map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App