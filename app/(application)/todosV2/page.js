const fetchData = async (url) => {
  const response = await fetch(url);
  return await response.json();
};

const urls = [
  "https://jsonplaceholder.typicode.com/todos?_limit=5",
  "https://procodrr.vercel.app/?sleep=2000",
  "https://procodrr.vercel.app/?sleep=3000",
];

export default async function Todos() {
  // const res = await fetch(
  //   "https://jsonplaceholder.typicode.com/todos?_limit=2"
  // );
  // const todos = await res.json();
  // console.log("todos");
  // console.log(todos);

  // const slowRes2s = await fetch("https://procodrr.vercel.app/?sleep=2000");
  // const data1 = await slowRes2s.json();
  // console.log("data1");
  // console.log(data1);

  // const slowRes3s = await fetch("https://procodrr.vercel.app/?sleep=3000");
  // const data2 = await slowRes3s.json();
  // console.log("data2");
  // console.log(data2);

  const [todos, data1, data2] = await Promise.all(
    urls.map((url) => fetchData(url))
  );

  // console.log("Todo Response: ", todos);
  // console.log("Slow Response 2s: ", data1);
  // console.log("Slow Response 3s: ", data2);

  return (
    <div className="p-8">
      <h1 className="text-center text-white text-5xl font-bold mb-8">Todos</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {todos.map(({ title, id, completed, userId }) => {
          return (
            <div className="bg-neutral-800 rounded-lg shadow-lg p-3" key={id}>
              <h2 className="text-xl text-white font-semibold mb-2">{title}</h2>
              <p className="text-gray-300">User ID: {userId}</p>
              <p
                className={`text-sm ${
                  completed ? "text-green-400" : "text-red-400"
                }`}
              >
                Status: {completed ? "Completed" : "Pending"}
              </p>
            </div>
          );
        })}
      </div>

      <div className="text-white bg-fuchsia-950 p-2 my-4 rounded-xl ">
        {JSON.stringify(data1)}
      </div>

      <div className="text-white bg-fuchsia-950 p-2 my-4 rounded-xl ">
        {JSON.stringify(data2)}
      </div>
    </div>
  );
}
