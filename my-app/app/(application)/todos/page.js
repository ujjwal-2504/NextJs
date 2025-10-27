import SlowComp2s from "@/app/_components/SlowComp2s";
import SlowComp3s from "@/app/_components/SlowComp3s";
import TodoItems from "@/app/_components/TodoItems";
import { Suspense } from "react";
import LoadingTodos from "./loading";

export default async function Todos() {
  return (
    <div className="p-8">
      <h1 className="text-center text-white text-5xl font-bold mb-8">Todos</h1>
      <Suspense fallback={<LoadingTodos />}>
        <TodoItems />
      </Suspense>
      <br />
      <Suspense fallback="Loading... data1">
        <SlowComp2s />
      </Suspense>
      <br />
      <Suspense fallback="Loading... data2">
        <SlowComp3s />
      </Suspense>
    </div>
  );
}
