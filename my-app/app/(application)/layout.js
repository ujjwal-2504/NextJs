export default function RootLayout({ children }) {
  return (
    <>
      <header>
        <h1 className="text-center text-2xl text-amber-600 mx-5 mb-5 p-2 rounded-b-2xl bg-amber-950">
          Welcome to Application
        </h1>
      </header>
      {children}
    </>
  );
}
