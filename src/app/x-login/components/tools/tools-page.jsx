"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import {
  LanguagesIcon,
  SearchIcon,
  RepeatIcon,
  CheckCircleIcon,
  CopyCheckIcon,
  FileTextIcon,
} from "lucide-react";
import axiosAdminInstance from "@/services/axiosAdminInstance";
import Loading from "@/components/component/loading";
import { useToolsData } from "@/store/store";

// Map tool names to icons
const iconMap = {
  translator: LanguagesIcon,
  ai_detector: SearchIcon,
  paraphraser: RepeatIcon,
  grammar_checker: CheckCircleIcon,
  plagiarism_checker: CopyCheckIcon,
  summarizer: FileTextIcon,
};

const fetchUsageData = async () => {
  const response = await axiosAdminInstance.get("/admin/usage-analysis");

  return response.data;
};

const AnimatedNumber = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayValue(value);
    }, 100);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {displayValue.toLocaleString()}
    </motion.span>
  );
};

const ToolCard = ({ tool }) => {
  const Icon = iconMap[tool.key] || SearchIcon;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{tool.name}</CardTitle>
        <Icon className="w-4 h-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          <AnimatedNumber value={tool.usage} />
        </div>
        <p className="text-xs text-muted-foreground">Total usage</p>
        <div className="h-[200px] mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={tool.data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#8884d8"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export function Tools() {
  const { toolsData, setToolsData } = useToolsData();

  useEffect(() => {
    fetchUsageData()
      .then((data) => {
        // Transform API response to match the component's format
        const transformedData = Object.keys(data).map((key) => {
          const weeklyData = data[key].weekly_usage;
          return {
            key,
            name: key
              .replace(/_/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase()), // Format the name
            usage: data[key].total_request_count,
            data: Object.keys(weeklyData).map((day) => ({
              name: day,
              value: weeklyData[day],
            })),
          };
        });
        setToolsData(transformedData);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, [setToolsData]);
  if (toolsData.length === 0) {
    return <Loading color="transparent" />;
  }
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Tools</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {toolsData.map((tool) => (
          <ToolCard key={tool.key} tool={tool} />
        ))}
      </div>
    </div>
  );
}
