"use client";
import { useState } from "react";

export default function Likes() {
  // await new Promise((resolve) => setTimeout(resolve, 6000));

  const [likeCount, setLikeCount] = useState(0);
  console.log("Like Component");
  return (
    <>
      <button
        onClick={() => {
          setLikeCount((prev) => prev + 1);
        }}
        className="flex items-center justify-center bg-fuchsia-800 text-white font-bold py-2 px-4 rounded-lg shadow-lg"
      >
        <span>{likeCount} Likes</span>
      </button>
    </>
  );
}
