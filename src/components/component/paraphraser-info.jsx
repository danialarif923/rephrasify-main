'use client'

import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Pencil, Users, Zap } from "lucide-react";
import { motion } from 'framer-motion';

export function ParaphrasingToolInfo() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  const handleScroll = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Check if the element is partially in view
      if (rect.top < windowHeight && rect.bottom > 0) {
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
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
      transition={{ duration: 0.5 }}
      className="w-full md:w-[70%] mx-auto overflow-hidden m-4 md:m-10 mb-10"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-gray-800">Elevate Your Writing</CardTitle>
          <CardDescription className="text-gray-600">
            Precision and creativity at your fingertips
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <p className="text-gray-700 leading-relaxed">
            Our paraphrasing tool is designed to elevate your writing with precision and creativity. Whether you're
            working on an academic paper, business communication, or casual content, the Smart Text Enhancer offers
            tailored improvements to your text.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <FeatureCard
              icon={<Brain className="h-6 w-6 text-purple-500" />}
              title="Advanced AI Algorithms"
              description="Combines cutting-edge AI technology for intelligent text enhancement" />
            <FeatureCard
              icon={<Pencil className="h-6 w-6 text-pink-500" />}
              title="Customizable Features"
              description="Tailor improvements to fit your specific needs and preferences" />
            <FeatureCard
              icon={<Zap className="h-6 w-6 text-yellow-500" />}
              title="Comprehensive Refinement"
              description="Enhances grammar, vocabulary, and tone for polished writing" />
            <FeatureCard
              icon={<Users className="h-6 w-6 text-blue-500" />}
              title="Context-Aware"
              description="Adapts to any context or audience for optimal communication" />
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="secondary">Academic</Badge>
            <Badge variant="secondary">Business</Badge>
            <Badge variant="secondary">Creative</Badge>
            <Badge variant="secondary">AI-Powered</Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <Card>
      <CardContent className="p-4 flex items-start space-x-4">
        <div className="flex-shrink-0">{icon}</div>
        <div>
          <h3 className="font-semibold text-gray-800">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
