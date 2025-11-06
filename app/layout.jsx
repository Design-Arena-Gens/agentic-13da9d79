export const metadata = {
  title: 'GEM Presentation',
  description: 'A concise, interactive presentation about GEM',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
