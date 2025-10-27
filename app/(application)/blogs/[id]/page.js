import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: `Blog: ${id}`,
  };
}

// to stop generating dynamic pages
export const dynamicParams = false; // default: true

// ISR
// export const revalidate = 5;

//SSG
// export async function generateStaticParams() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/todos");

//   const data = await response.json();
//   console.log("data is: ", data);

//   return data.map(({ id }) => ({ id: `${id}` }));

//   // return [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }, { id: "5" }];
// }

async function page({ params }) {
  const { id } = await params;
  console.log(`BlogId: ${id}`);

  // if (Number.isNaN(Number(id))) {
  //   notFound();
  // }

  // another method to check the id is number or not
  // using regex
  if (!/^\d+$/.test(id)) {
    notFound();
  }
  // const response = await fetch("https://jsonplaceholder.typicode.com/todos/2", {
  //   next: { revalidate: 5 },
  // });

  // const data = await response.json();
  // console.log("data is: ", data);
  // console.log(new Date().toLocaleTimeString());

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-4xl">Welcome to our blog {id}</h1>
      <h2 className="text-4xl text-amber-500">
        Date: {new Date().toLocaleTimeString()}
      </h2>
    </div>
  );
}

export default page;
