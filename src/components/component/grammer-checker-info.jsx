import Link from "next/link";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import Image from "next/image";

export function GrammerCheckerInfo() {
  return (
    <div className="flex flex-col min-h-[100dvh] justify-center ">
      <main className="flex-1">
        <section
          className="w-full py-12 md:py-24 lg:py-32 bg-muted "
          id="features"
        >
          <div className="container w-[70%] mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center ">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Powerful Features to Elevate Your Writing
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our grammar checker goes beyond basic spell-checking,
                  providing comprehensive support to help you write with
                  confidence.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl  items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <ul className="grid gap-6">
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold">Error Detection</h3>
                      <p className="text-muted-foreground">
                        Our advanced algorithms identify a wide range of
                        grammar, spelling, and punctuation errors to help you
                        write flawlessly.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold">
                        Contextual Suggestions
                      </h3>
                      <p className="text-muted-foreground">
                        Get smart, context-aware suggestions to improve your
                        writing and enhance clarity.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold">
                        Integration Capabilities
                      </h3>
                      <p className="text-muted-foreground">
                        Seamlessly integrate our grammar checker into your
                        favorite writing tools and platforms, ensuring
                        consistent quality across all your content.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <Image
                src="/grammer/grammer-mag.svg"
                alt="Grammar Checker Features"
                width={400}
                height={400}
                className="mx-auto w-full h-auto overflow-hidden rounded-xl object-contain sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
        <section
          className="py-12 md:py-24 lg:py-32 w-[70%] mx-auto"
          id="testimonials"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  What Our Users Say
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Hear from real users about how our grammar checker has
                  transformed their writing experience.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <div className="grid gap-4 rounded-lg border p-6">
                  <div className="flex items-center space-x-4">
                    <Avatar>
                      <AvatarImage
                        src="/images/placeholder-user.jpg"
                        alt="User Avatar"
                      />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium leading-none">
                        John Doe
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Marketing Manager
                      </p>
                    </div>
                  </div>
                  <blockquote className="text-muted-foreground">
                    "This grammar checker has been a game-changer for my
                    writing. It catches errors I would have never noticed and
                    provides helpful suggestions to improve my work. Highly
                    recommended!"
                  </blockquote>
                </div>
                <div className="grid gap-4 rounded-lg border p-6">
                  <div className="flex items-center space-x-4">
                    <Avatar>
                      <AvatarImage
                        src="/images/placeholder-user.jpg"
                        alt="User Avatar"
                      />
                      <AvatarFallback>SA</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium leading-none">
                        Sarah Anderson
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Content Writer
                      </p>
                    </div>
                  </div>
                  <blockquote className="text-muted-foreground">
                    "I've tried several grammar checkers, but this one is by far
                    the most accurate and comprehensive. It's a must-have tool
                    for anyone who wants to elevate their writing."
                  </blockquote>
                </div>
              </div>
              <Image
                src="/grammer/testimonios.svg"
                width={500}
                height={800}
                alt="Grammar Checker Testimonials"
                className="mx-auto w-full h-auto object-contain rounded-xl lg:order-last"
              />
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted" id="faq">
          <div className="container w-[70%] mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Frequently Asked Questions
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Get answers to the most common questions about our grammar
                  checker.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <Accordion type="single" collapsible>
                  <AccordionItem value="item-1">
                    <AccordionTrigger>
                      <h3 className="text-xl font-bold">
                        How accurate is the grammar checker?
                      </h3>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Our grammar checker uses advanced AI and natural
                        language processing algorithms to provide highly
                        accurate error detection and suggestions. We
                        continuously improve our models to ensure the best
                        possible accuracy.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>
                      <h3 className="text-xl font-bold">
                        Can I use the grammar checker on any type of document?
                      </h3>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Yes, our grammar checker supports a wide range of
                        document types, including emails, articles, essays,
                        reports, and more. It can be used for both personal and
                        professional writing.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>
                      <h3 className="text-xl font-bold">
                        Is there a free trial or a free version available?
                      </h3>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        Yes, we offer a free trial of our premium grammar
                        checker so you can experience the full capabilities
                        before committing to a subscription. We also have a
                        limited free version available for basic grammar and
                        spelling checks.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger>
                      <h3 className="text-xl font-bold">
                        How do I integrate the grammar checker into my workflow?
                      </h3>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">
                        We provide easy-to-use integrations for popular writing
                        platforms and tools, such as Google Docs, Microsoft
                        Word, and web browsers. You can also access the grammar
                        checker through our web-based platform or API. Our
                        support team is available to help you set up the
                        integration seamlessly.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
              <Image
                src="/grammer/faq.svg"
                alt="Grammar Checker Features"
                width={500}
                height={800}
                className="mx-auto w-full h-auto overflow-hidden rounded-xl object-contain sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
