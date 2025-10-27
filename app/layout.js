import "./globals.css";
import Navbar from "./_components/Navbar";

export const metadata = {
  title: {
    template: "%s : Technical Agency",
    default: "Technical Agency",
  },
  description: "Hello ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
