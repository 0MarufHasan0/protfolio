import "./globals.css";

export const metadata = {
  title: "MD Maruf Hasan | Junior Frontend Web Developer Portfolio",
  description: "Interactive and dynamic frontend web developer portfolio for MD Maruf Hasan. Built with Next.js, Tailwind CSS, and MongoDB.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" />
      </head>
      <body className="bg-background text-on-background selection:bg-primary-container selection:text-on-primary overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
