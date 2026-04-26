import LayoutWrapper from "@/components/component/layout-wrapper";
import { WritingTools } from "@/app/testing/components/writing-tools";
import { WriterTestimonials } from "./components/writer-testimonials";
import { MoneyBack } from "./components/money-back";
import { CleartextFeatures } from "./components/cleartext-feature";
import { ClearTextStats } from "./components/cleartext-stats";

export default function LoggedInLanding() {
  return (
    <div className="mt-14 md:mt-20">
      <WritingTools />
      <CleartextFeatures />
      <WriterTestimonials />
      <ClearTextStats />
      <MoneyBack />
    </div>
  );
}
