import './globals.css';

export const metadata = {
  title: 'Next.js Tailwind Store',
  description: 'E-commerce product store',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
