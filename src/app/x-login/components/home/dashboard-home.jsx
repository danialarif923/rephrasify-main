"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  ActivityIcon,
  BadgeAlertIcon,
  FileIcon,
  HardDriveIcon,
  MemoryStick,
  ServerIcon,
  UsersIcon,
  CpuIcon,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useRouter } from "next/navigation";
import axiosAdminInstance from "@/services/axiosAdminInstance";
import { useAdminToken, useDashboardData } from "@/store/store";
import Loading from "@/components/component/loading";

const COLORS = ["#0088FE", "#00C49F"];

export function DashboardHome() {
  const router = useRouter();
  const { adminToken, setAdminToken } = useAdminToken();
  const { dashboardData, setDashboardData } = useDashboardData();
  useEffect(() => {
    const localAdminToken = localStorage.getItem("x-admin-token");
    if (dashboardData) {
      return;
    }
    const fetchToken = async () => {
      try {
        const response = await axiosAdminInstance.post("/admin/refresh");
        localStorage.setItem("x-admin-token", response.data.token);
        setAdminToken(response.data.token);
      } catch (error) {
        setAdminToken("");
        localStorage.removeItem("x-admin-token");
        router.push("/");
        console.error("Error refreshing token:", error);
      }
    };

    if (localAdminToken && !adminToken) {
      fetchToken();
    } else if (localAdminToken && adminToken) {
      setAdminToken(localAdminToken);
    } else {
      router.push("/");
    }
  }, [adminToken, router, setAdminToken, dashboardData]);

  useEffect(() => {
    if (dashboardData) {
      return;
    }
    if (adminToken) {
      const fetchDashboardData = async () => {
        try {
          const response = await axiosAdminInstance.get("/admin/dashboard");
          setDashboardData(response.data);
        } catch (error) {
          console.error("Error fetching dashboard data:", error);
        }
      };
      fetchDashboardData();
    }
  }, [adminToken, dashboardData, setDashboardData]);

  if (!dashboardData) {
    return <Loading />;
  }

  const {
    total_users_last_30_days,
    total_processed,
    system_usage: { cpu_usage, disk_space, memory_usage },
    usage_trend,
    nofications,
  } = dashboardData;

  const lineChartData = usage_trend.map((entry) => ({
    name: entry.month,
    usage: parseInt(entry.total_requests, 10),
  }));

  const pieChartData = [
    { name: "Used", value: disk_space },
    { name: "Free", value: 100 - disk_space },
  ];

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <UsersIcon className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{total_users_last_30_days}</div>
            <p className="text-xs text-muted-foreground">
              Users in the last 30 days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Files Processed
            </CardTitle>
            <FileIcon className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{total_processed}</div>
            <p className="text-xs text-muted-foreground">
              Files processed total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Server Usage</CardTitle>
            <ServerIcon className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="text-2xl font-bold mt-2">{disk_space}%</div>
            <p className="text-xs text-muted-foreground">Disk space used</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Memory Usage</CardTitle>
            <MemoryStick className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {memory_usage !== "Not available" ? `${memory_usage}%` : "N/A"}
            </div>
            <p className="text-xs text-muted-foreground">
              Current memory usage
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 mt-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <Card className="col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Usage Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="usage"
                    stroke="#8884d8"
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        {/* Notifications and CPU Usage cards side by side */}
        <div
          onClick={() => router.push(`/x-login/dashboard/recent-activities`)}
          className="grid gap-4 col-span-2 md:grid-cols-2 cursor-pointer"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                Notifications
              </CardTitle>
              <ActivityIcon className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {nofications.map((notification) => (
                  <div key={notification.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full">
                      <BadgeAlertIcon className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{notification.model}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(notification.created_at).toLocaleString()}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Action: {notification.action}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">CPU Usage</CardTitle>
              <CpuIcon className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {cpu_usage !== "Not available" ? `${cpu_usage}%` : "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">Current CPU usage</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
