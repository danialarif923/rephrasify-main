"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { deleteMessages, getMessages } from "@/services/admin_service";
import { useMessagesStore } from "@/store/store";
import GlobalMessage from "./global-message";
import Loading from "./loading";
import { FaImage, FaSeedling } from "react-icons/fa";

export function Messages() {
  const { messages, setMessages } = useMessagesStore((state) => ({
    messages: state.messages,
    setMessages: state.setMessages,
  }));
  const [sortBy, setSortBy] = useState("date");
  const [filterBy, setFilterBy] = useState("all");
  const [expandedMessageId, setExpandedMessageId] = useState(null);
  const [isDeleted, setIsDeleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setIsLoading(true);
        const data = await getMessages(5); // limit to add pagination

        console.log("Fetched data:", data); // Debug: check the data structure
        setMessages(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };
    console.log(messages.length);

    if (isLoading && messages.length === 0) {
      fetchMessages();
    }
  }, [messages, setMessages, isLoading, setIsLoading]);

  const sortedMessages = useMemo(() => {
    return [...messages].sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.CreatedAt) - new Date(a.CreatedAt);
      } else if (sortBy === "name") {
        return a.Name.localeCompare(b.Name);
      } else if (sortBy === "subject") {
        return a.Message.localeCompare(b.Message);
      }
    });
  }, [messages, sortBy]);

  const filteredMessages = useMemo(() => {
    if (filterBy === "all") {
      return sortedMessages;
    } else {
      return sortedMessages.filter((message) =>
        message.Email.includes(filterBy)
      );
    }
  }, [sortedMessages, filterBy]);

  const handleSort = (value) => {
    setSortBy(value);
  };

  const handleFilter = (value) => {
    setFilterBy(value);
  };

  const handleExpand = (id) => {
    setExpandedMessageId(id === expandedMessageId ? null : id);
  };

  const deteleMessage = async (id) => {
    try {
      const data = await deleteMessages(id); // limit to add pagination
      setIsDeleted(true);
      setTimeout(() => {
        setIsDeleted(false);
      }, 3000);
    } catch (error) {
      console.error("Error deleting message:", error);
    }
  };
  if (!isLoading && messages.length === 0) {
    return (
      <div class="flex flex-col items-center justify-center h-full p-4 bg-background text-foreground">
        <FaSeedling className="w-16 h-16 mb-4 text-gray-300" />
        <h2 class="text-xl font-semibold mb-2">No Messages</h2>
        <p class="text-muted-foreground">
          You have no new messages at the moment. Check back later!
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-6 pt-10 px-0 md:px-8">
      {isDeleted && (
        <GlobalMessage message={"Deleted Successfully"} color="bg-red-500" />
      )}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Messages</h2>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
            <label htmlFor="sort" className=" text-sm font-medium ">
              Sort by:
            </label>
            <Select id="sort" value={sortBy} onValueChange={handleSort}>
              <SelectTrigger>
                <SelectValue />
                <div />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="subject">Message</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <label htmlFor="filter" className="text-sm font-medium">
            Filter by:
          </label>
          <Input
            id="filter"
            type="text"
            placeholder="Filter by email"
            value={filterBy}
            onChange={(e) => handleFilter(e.target.value)}
            className="w-40"
          />
        </div>
      </div>
      <div className="space-y-4">
        {filteredMessages.map((message) => (
          <Collapsible
            key={message.ID}
            open={expandedMessageId === message.ID}
            onOpenChange={() => handleExpand(message.ID)}
            className="border rounded-lg"
          >
            <CollapsibleTrigger asChild>
              <div className="flex items-start p-4 cursor-pointer">
                <Avatar>
                  <AvatarImage
                    src="/images/placeholder-user.jpg"
                    alt={message.Name}
                  />
                  <AvatarFallback>
                    {message.Name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 ml-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{message.Name}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(message.CreatedAt).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {message.Email}
                  </div>
                  <div className="text-base font-medium">
                    {message.Message.substring(0, 25) + "..."}
                  </div>
                </div>
                <div
                  className={`w-5 h-5 text-muted-foreground transition-transform ${
                    expandedMessageId === message.ID ? "rotate-180" : "rotate-0"
                  }`}
                />
                <DeleteIcon
                  onClick={() => {
                    setMessages(messages.filter((m) => m.ID !== message.ID));
                    deteleMessage(message.ID);
                  }}
                  className="ml-4 text-muted-foreground hover:text-destructive"
                />
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent className="p-4 border-t">
              <div className="whitespace-pre-wrap text-sm prose prose-sm prose-p:leading-normal">
                {message.Message}
              </div>
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}

function DeleteIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 5H9l-7 7 7 7h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z" />
      <line x1="18" x2="12" y1="9" y2="15" />
      <line x1="12" x2="18" y1="9" y2="15" />
    </svg>
  );
}
