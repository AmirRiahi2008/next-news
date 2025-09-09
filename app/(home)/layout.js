import '../globals.css'
export async function generateMetadata() {
  return {
    title: "Next News2",
    description: "Learn how to route to different pages.",
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
