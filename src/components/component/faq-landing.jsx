import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { motion, AnimatePresence } from "framer-motion";

export function FAQLanding() {
  const faqs = [
    {
      question: "What features does the web app offer?",
      answer: (
        <>
          <p>Our AI-powered web app offers a range of powerful features, including:</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <span className="font-medium">Content Detection:</span> Identify the key topics and themes within your text.
            </li>
            <li>
              <span className="font-medium">Paraphrasing:</span> Rephrase your text while preserving the original meaning.
            </li>
            <li>
              <span className="font-medium">Grammar Checking:</span> Catch and correct grammatical errors in your writing.
            </li>
            <li>
              <span className="font-medium">Plagiarism Detection:</span> Scan your text for any plagiarized content.
            </li>
            <li>
              <span className="font-medium">Summarization:</span> Generate concise summaries of longer texts.
            </li>
            <li>
              <span className="font-medium">Translation:</span> Translate your text into multiple languages.
            </li>
          </ul>
        </>
      ),
    },
    {
      question: "How accurate are the AI-powered features?",
      answer: (
        <>
          <p>Our AI models are trained on vast datasets and continuously updated to ensure high accuracy across all our features.</p>
          <p className="mt-4">While no AI system is perfect, we strive to maintain industry-leading accuracy levels. We recommend always reviewing the output and using our features as a helpful tool, not a replacement for human judgment.</p>
        </>
      ),
    },
    {
      question: "Is the web app secure and private?",
      answer: (
        <>
          <p>Absolutely. We take security and privacy very seriously at our company. All data processed through our web app is encrypted and stored securely.</p>
          <p className="mt-4">Our infrastructure is designed with the highest standards of security in mind, and we regularly audit our systems to ensure compliance with industry best practices.</p>
        </>
      ),
    },
    {
      question: "How much does the web app cost?",
      answer: (
        <>
          <p>We offer a range of pricing plans to suit different needs and budgets. Our basic plan is free and includes access to all core features.</p>
          <p className="mt-4">You can find detailed pricing information on our website. We also offer custom enterprise-level plans for larger organizations.</p>
        </>
      ),
    },
    {
      question: "How do I get started with the web app?",
      answer: (
        <>
          <p>Getting started with our web app is easy! Simply visit our website and sign up for an account.</p>
          <p className="mt-4">If you need any assistance, we have a comprehensive help center with detailed guides and tutorials.</p>
        </>
      ),
    },
  ];

  return (
    <section className="w-[70%] mx-auto py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="space-y-2 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Frequently Asked Questions</h2>
            <p className="text-muted-foreground md:text-xl">
              Get answers to your questions about our AI-powered web app.
            </p>
          </div>
          <Accordion type="single" collapsible className="rounded-lg border">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index + 1}`}>
                <AccordionTrigger className="flex items-center justify-between gap-4 px-6 py-4 text-left font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 pt-0 text-muted-foreground">
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {faq.answer}
                    </motion.div>
                  </AnimatePresence>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

