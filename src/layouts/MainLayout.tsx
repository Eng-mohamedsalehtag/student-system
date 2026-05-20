import Navbar from "../components/Navbar";
import Footer from "../components/footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>{children}</div>
      <Footer />
    </>
  );
}
