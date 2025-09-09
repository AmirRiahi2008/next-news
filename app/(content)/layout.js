import MainHeader from "@/components/main-header";
import '../globals.css';
export async function generateMetadata() {
  return {
    title: "Next News 2",
    description: "Learn how to route to different pages.",
  };
}

export default function NewsLayout({ children }) {
  return (
    <>
    <html lang="en">
      <body>
        <div id="page">
          <MainHeader />
          {children}
        </div>
      </body>
    </html>
    </>
  );
}
