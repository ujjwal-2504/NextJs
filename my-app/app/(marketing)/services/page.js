import { cookies } from "next/headers";
import Link from "next/link";

// this should be a static page but we are making it dynamic forcefully
// export const dynamic = "force-dynamic";
// export const dynamic = "auto";
// export const dynamic = "force-static";
// export const dynamic = "error";

export default async function Services({ searchParams }) {
  // const search = await searchParams;
  // console.log(search);
  const myCookies = await cookies();
  console.log(myCookies);

  console.log("Running Services component");
  return (
    <div className="text-center">
      {" "}
      <h1 className="text-4xl">Servies</h1>
      <Link href="services/webDev">webDev</Link> <br />
      <Link href="services/CloudComputing">CloudComputing</Link>
    </div>
  );
}
