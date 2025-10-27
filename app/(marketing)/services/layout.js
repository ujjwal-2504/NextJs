export const metadata = {
  title: "Services",
};

export default function ServiceLayout({ children }) {
  return (
    <>
      <h1>Service Header</h1>
      {children}
      <h1>Service Footer</h1>
    </>
  );
}
