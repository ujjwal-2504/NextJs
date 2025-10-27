export default function Loading({ text = "" }) {
  return (
    <div className="flex items-center justify-center h-32">
      {text}
      <div className="bg-transparent border-4 border-t-amber-300 border-l-lime-400 border-b-lime-400 border-r-transparent rounded-full w-8 h-8 m-3 animate-spin"></div>
    </div>
  );
}
