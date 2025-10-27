import Comments from "@/app/_components/Comments";
import React from "react";

export const metadata = {
  title: "About",
};

const page = () => {
  console.log("About page");
  return (
    <>
      <h1 className="text-center text-2xl">About</h1>
      <Comments />
    </>
  );
};

export default page;
