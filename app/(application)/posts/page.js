"use client";
import { useState, useEffect } from "react";

export default function page() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPost() {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=20"
      );
      const data = await res.json();
      setPosts(data);
    }

    fetchPost();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-center text-white text-5xl font-bold mb-8">Posts</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map(({ title, id, body, userId }) => {
          return (
            <div className="bg-neutral-800 rounded-lg shadow-lg p-3" key={id}>
              <h2 className="text-xl text-white font-semibold mb-2">{title}</h2>
              <p className="text-gray-300 mb-4">{body}</p>
              <p className="text-gray-500">User ID: {userId}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
