import { Header } from "@/components/component/header";
import { Footer } from "./footer";

export default function LayoutWrapper({
  children,
  showHeader = true,
  showFooter = true,
  showNavBar = true,
}) {
  return (
    <div className="flex flex-col min-h-screen  ">
      {showHeader && <Header />}
      {children}
      {showFooter && <Footer />}
    </div>
  );
}
