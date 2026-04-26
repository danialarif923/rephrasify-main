"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ActivityIcon, ArrowRightIcon, ArrowLeftIcon } from "lucide-react";
import axiosAdminInstance from "@/services/axiosAdminInstance";

export default function RecentActivityPage() {
  const [activities, setActivities] = useState([]);
  const [offset, setOffset] = useState(0);
  const limit = 10;

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await axiosAdminInstance.get(
          `/admin/recent-activites?offset=${offset}`
        );
        setActivities(response.data);
      } catch (error) {
        console.error("Error fetching recent activities:", error);
      }
    };

    fetchActivities();
  }, [offset]);

  const handleNext = () => {
    setOffset((prevOffset) => prevOffset + limit);
  };

  const handlePrevious = () => {
    if (offset > 0) {
      setOffset((prevOffset) => prevOffset - limit);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
        <Button variant="outline">
          Filter
          <ArrowRightIcon className="ml-2 h-4 w-4" />
        </Button>
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xl font-bold">Activity Feed</CardTitle>
          <ActivityIcon className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>
                    {activity.user_id + "-" + activity.id}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {activity.model}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {activity.message}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(activity.created_at).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-between mt-4">
        <Button
          onClick={handlePrevious}
          disabled={offset === 0}
          className="flex items-center"
        >
          <ArrowLeftIcon className="mr-2 h-4 w-4" />
          Previous
        </Button>
        <Button onClick={handleNext} className="flex items-center">
          Next
          <ArrowRightIcon className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
