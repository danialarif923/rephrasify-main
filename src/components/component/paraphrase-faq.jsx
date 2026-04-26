"use client"
import { useEffect, useRef, useState } from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { motion } from 'framer-motion';

const faqData = [
  {
    value: "what-is-paraphrasing",
    question: "What is paraphrasing?",
    answer: "Paraphrasing is the act of restating a passage of text in your own words while preserving the original meaning. It involves rephrasing the content in a clear and concise manner, without directly quoting the source material."
  },
  {
    value: "paraphrasing-vs-summarizing",
    question: "What's the difference between paraphrasing and summarizing?",
    answer: "The main difference between paraphrasing and summarizing is the level of detail. Paraphrasing involves restating a passage while preserving the original meaning and level of detail, whereas summarizing condenses the key points into a more concise form."
  },
  {
    value: "benefits-of-paraphrasing",
    question: "What are the benefits of using a paraphrasing tool?",
    answer: (
      <>
        Using a paraphrasing tool like QuillBot offers several benefits for academic writers:
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li>- Helps you rephrase content in your own words to avoid plagiarism</li>
          <li>- Improves the clarity and conciseness of your writing by rephrasing complex passages</li>
          <li>- Saves time by quickly generating paraphrased versions of source material</li>
          <li>- Provides a thesaurus-like feature to expand your vocabulary and word choice</li>
        </ul>
      </>
    )
  },
  {
    value: "what-can-be-paraphrased",
    question: "What types of text can be paraphrased?",
    answer: (
      <>
        A wide variety of text can be paraphrased, including:
        <ul className="mt-4 space-y-2 text-muted-foreground">
          <li>- Academic articles and research papers</li>
          <li>- Textbooks and course materials</li>
          <li>- News articles and blog posts</li>
          <li>- Instructional manuals and how-to guides</li>
          <li>- Passages from books, novels, and other literary works</li>
        </ul>
        The key is to rephrase the content in a way that maintains the original meaning and intent, while putting it into your own words.
      </>
    )
  }
];

export function ParaphraseFaq() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  const handleScroll = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Check if the element is in view
      if (rect.top >= 0 && rect.bottom <= windowHeight) {
        setInView(true);
      } else {
        setInView(false);
      }
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
      <div className="mx-auto max-w-3xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Paraphrasing Tool for Academic Writers
            </h1>
            <p className="mt-4 text-muted-foreground">
              Get the answers to your questions about how paraphrasing tool can help improve your academic writing.
            </p>
          </div>
          <Accordion type="single" collapsible>
            {faqData.map(({ value, question, answer }) => (
              <AccordionItem key={value} value={value}>
                <AccordionTrigger className="text-lg font-medium text-left">{question}</AccordionTrigger>
                <AccordionContent>
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-muted-foreground">{answer}</p>
                  </motion.div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </div>
  );
}
