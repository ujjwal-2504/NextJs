export default async function Views() {
  // await new Promise((resolve) => setTimeout(resolve, 3000));
  console.log("Views Component");

  return (
    <div className="rounded-lg p-6">
      <h1 className="text-2xl font-bold text-fuchsia-600 text-center">
        200k Views
      </h1>
    </div>
  );
}
