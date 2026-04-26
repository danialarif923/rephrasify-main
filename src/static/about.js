import {
  BarChart,
  CheckCircle,
  Eye,
  Lightbulb,
  Lock,
  MessageCircle,
  Users,
  Zap,
} from "lucide-react";

const values = [
  {
    icon: <Lightbulb className="h-8 w-8 text-blue-600" />,
    title: "Innovation",
    description:
      "We constantly push the boundaries of AI in writing, improving our tools to serve your evolving needs.",
  },
  {
    icon: <Users className="h-8 w-8 text-blue-600" />,
    title: "Accessibility",
    description:
      "We believe everyone should have access to high-quality writing tools, regardless of expertise.",
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-blue-600" />,
    title: "Accuracy",
    description:
      "Our AI tools are designed to provide results you can trust, ensuring precision in your writing.",
  },
  {
    icon: <Lock className="h-8 w-8 text-blue-600" />,
    title: "Security & Privacy",
    description:
      "We treat every document with utmost confidentiality, ensuring your work remains private and secure.",
  },
  {
    icon: <MessageCircle className="h-8 w-8 text-blue-600" />,
    title: "Customer Focus",
    description:
      "We value user feedback and are constantly evolving based on their needs, with dedicated support.",
  },
];

const reasons = [
  {
    icon: <Zap className="h-8 w-8 text-blue-600" />,
    title: "Comprehensive Suite",
    description:
      "Our tools cover all aspects of writing, from grammar to paraphrasing, plagiarism detection, and more. It's all in one place.",
  },
  {
    icon: <Eye className="h-8 w-8 text-blue-600" />,
    title: "Easy to Use",
    description:
      "With an intuitive interface and a smooth workflow, you can start improving your content in just a few clicks.",
  },
  {
    icon: <BarChart className="h-8 w-8 text-blue-600" />,
    title: "Fast & Reliable",
    description:
      " AI Plagiarism Checker And Refiner delivers results quickly, without compromising on accuracy.",
  },
  {
    icon: <Users className="h-8 w-8 text-blue-600" />,
    title: "Customizable Solutions",
    description:
      "We offer different levels of services depending on your needs, from casual users to professional writers and businesses.",
  },
  {
    icon: <MessageCircle className="h-8 w-8 text-blue-600" />,
    title: "24/7 Support",
    description:
      "Our dedicated support team is always available to answer your questions and provide assistance whenever needed.",
  },
];

export { values, reasons };
