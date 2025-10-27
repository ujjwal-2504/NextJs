"use client";
import { useState } from "react";
export default function Comments() {
  // const [date, setDate] = useState(Date.now());

  // await new Promise((resolve) => setTimeout(resolve, 9000));
  console.log("Comments component");

  // if (typeof window === "undefined") {
  //   return (
  //     <div className="bg-amber-400 p-4 rounded-lg shadow-md text-center">
  //       <h2 className="text-xl font-semibold text-gray-300">Comments</h2>
  //       <p className="text-gray-100">500 Comments Server</p>
  //     </div>
  //   );
  // }
  // return(
  //   <div className="bg-fuchsia-900 p-4 rounded-lg shadow-md text-center">
  //     <h2 className="text-xl font-semibold text-gray-300">Comments</h2>
  //     <p className="text-gray-100">500 Comments client {Math.random()}</p>
  //   </div>
  // );
  // return (
  //   <div>
  //     <p className="text-gray-100">500 Comments client {Math.random()}</p>
  //   </div>
  // );
  return (
    <div>
      <p className="text-gray-100">500 Comments client</p>
    </div>
  );
}
