import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Product",
};

const page = () => {
  return (
    <div className="text-center text-2xl">
      Product
      <div>
        <Link href="/product/collection">Collection</Link>
      </div>
    </div>
  );
};

export default page;
