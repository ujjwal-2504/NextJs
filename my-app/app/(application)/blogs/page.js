import React, { Suspense } from "react";
import Link from "next/link";
import Views from "@/app/_components/Views";
import Likes from "@/app/_components/Likes";
import Comments from "@/app/_components/Comments";
import Loading from "@/app/_components/Loading";

// export const metadata = {
//   title: "Blog",
// };

async function page({ params, searchParams }) {
  console.log("Blog page");
  return (
    <div className="flex flex-col items-center p-6 rounded-lg shadow-md">
      <h1 className="text-4xl font-bold mb-4">Welcome to the Blog Page</h1>
      {/* <ol className="flex gap-4 w-full max-w-md justify-evenly ">
        <li>
          <Link
            className="bg-amber-400 text-black p-3 rounded-xl"
            href="/blogs/1"
          >
            Blog 1
          </Link>
        </li>
        <li>
          <Link
            className="bg-amber-400 text-black p-3 rounded-xl"
            href="/blogs/2"
          >
            Blog 2
          </Link>
        </li>
        <li>
          <Link
            className="bg-amber-400 text-black p-3 rounded-xl"
            href="/blogs/3"
          >
            Blog 3
          </Link>
        </li>
      </ol> */}
      <div className="mt-6 space-y-4 w-full max-w-md">
        {/* <Suspense fallback={<Loading text="Views" />}>
          <Views />
        </Suspense> */}
        {/* <Suspense fallback={<Loading text="Comments" />}>
          <Comments />
        </Suspense> */}
        <Views />
        <Likes />
        <Comments />
      </div>
    </div>
  );
}

export default page;
