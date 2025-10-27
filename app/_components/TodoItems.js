export default async function () {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=2"
  );
  const todos = await res.json();

  return (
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
  );
}
