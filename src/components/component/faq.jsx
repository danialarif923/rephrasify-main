import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

export function FAQ() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32  bg-primary-foreground">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl">
              Get answers to the most common questions about our AI Detector
              App.
            </p>
          </div>
          <div className="space-y-4">
            <Collapsible>
              <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 text-left bg-background rounded-md shadow-sm hover:bg-muted transition-colors duration-300 ease-in-out">
                <h3 className="text-lg font-medium">
                  What is the AI Detector App?
                </h3>
                <div className="h-5 w-5 text-muted-foreground transition-transform duration-300 ease-in-out" />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-4 py-3 text-muted-foreground">
                The AI Detector App is a powerful tool that uses advanced
                machine learning algorithms to detect and identify the presence
                of artificial intelligence in online content. It helps users
                identify AI-generated text, images, and other media, enabling
                them to make more informed decisions about the authenticity and
                reliability of the information they encounter online.
              </CollapsibleContent>
            </Collapsible>
            <Collapsible>
              <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 text-left bg-background rounded-md shadow-sm hover:bg-muted transition-colors">
                <h3 className="text-lg font-medium">
                  How does the AI Detector App work?
                </h3>
                <div className="h-5 w-5 text-muted-foreground" />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-4 py-3 text-muted-foreground">
                The AI Detector App uses a combination of natural language
                processing, computer vision, and other advanced AI techniques to
                analyze the content you provide. It looks for patterns and
                characteristics that are indicative of AI-generated content,
                such as unnatural language, lack of coherence, and
                inconsistencies in style or tone. The app then provides a
                detailed report on the likelihood of the content being
                AI-generated, along with explanations and evidence to support
                its findings.
              </CollapsibleContent>
            </Collapsible>
            <Collapsible>
              <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 text-left bg-background rounded-md shadow-sm hover:bg-muted transition-colors">
                <h3 className="text-lg font-medium">
                  What are the key features of the AI Detector App?
                </h3>
                <div className="h-5 w-5 text-muted-foreground" />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-4 py-3 text-muted-foreground">
                <ul className="space-y-2 list-disc pl-6">
                  <li>
                    Detects AI-generated text, images, and other media with high
                    accuracy
                  </li>
                  <li>
                    Provides detailed reports on the likelihood of content being
                    AI-generated, with explanations and evidence
                  </li>
                  <li>
                    Supports a wide range of content types, including articles,
                    social media posts, and online forums
                  </li>
                  <li>
                    Offers real-time analysis and alerts to help users stay
                    informed about the authenticity of the content they
                    encounter
                  </li>
                  <li>
                    Easy-to-use interface with intuitive controls and
                    customizable settings
                  </li>
                </ul>
              </CollapsibleContent>
            </Collapsible>
            <Collapsible>
              <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 text-left bg-background rounded-md shadow-sm hover:bg-muted transition-colors">
                <h3 className="text-lg font-medium">
                  How can the AI Detector App be used?
                </h3>
                <div className="h-5 w-5 text-muted-foreground" />
              </CollapsibleTrigger>
              <CollapsibleContent className="px-4 py-3 text-muted-foreground">
                The AI Detector App can be used in a variety of contexts to help
                users identify and verify the authenticity of online content.
                Some common use cases include:
                <ul className="space-y-2 list-disc pl-6 mt-4">
                  <li>
                    Fact-checking and verifying the credibility of news articles
                    and social media posts
                  </li>
                  <li>
                    Detecting AI-generated content in online forums and
                    discussion boards
                  </li>
                  <li>
                    Identifying AI-generated images and other media used in
                    marketing or advertising campaigns
                  </li>
                  <li>
                    Assisting researchers and academics in analyzing the
                    prevalence of AI-generated content in their fields
                  </li>
                  <li>
                    Helping individuals make more informed decisions about the
                    information they consume online
                  </li>
                </ul>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </div>
    </section>
  );
}
