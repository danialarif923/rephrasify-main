"use client"
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <li
      className="border-b pb-4 transition-all duration-300 ease-in-out hover:bg-muted hover:shadow-lg hover:scale-[1.02]"
    >
      <div onClick={toggleOpen} className="cursor-pointer text-xl font-bold flex justify-between items-center">
        <h3>{question}</h3>
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ➤
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-muted-foreground mt-2">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

export default function FAQSection({ translatorFAQs }) {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-muted" id="faq">
      <div className="container w-[70%] mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl animate-fade-in">
              AI Translator FAQs
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed animate-fade-in">
              Get answers to the most common questions about our AI translator.
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-1 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <ul className="space-y-4">
              {translatorFAQs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
