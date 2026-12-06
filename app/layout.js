import "./globals.css";

export const metadata = {
  title: "Merry Christmas 🎄",
  description: "A special Christmas wish just for you",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
