"use client";

import { useState, useEffect, useMemo } from "react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  FilterIcon,
  ListOrderedIcon,
  PlusIcon,
  WebcamIcon,
} from "lucide-react";
import { useToken } from "@/store/store"; // Import the token hook to get the token
import axiosInstance from "@/services/axiosInstance";
import Loading from "@/components/component/loading";

export function Tickets() {
  const { token } = useToken(); // Use token from store
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ key: "id", order: "asc" });
  const [filter, setFilter] = useState({
    area: "all",
    urgency: "all",
  });
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const [showCreateTicketDialog, setShowCreateTicketDialog] = useState(false);
  const [showTicketResponseDialog, setShowTicketResponseDialog] =
    useState(false);
  const [showTicketDetailDialog, setShowTicketDetailDialog] = useState(false);
  const [currentTicket, setCurrentTicket] = useState(null);
  const [newTicket, setNewTicket] = useState({
    subject: "",
    description: "",
    issue_area: "Billing",
    urgency: "High",
  });

  useEffect(() => {
    // Fetch tickets from API
    const fetchTickets = async () => {
      if (!token) return; // Ensure token exists
      try {
        setLoading(true); // Start loading
        const response = await axiosInstance.get("/users/tickets");
        setTickets(response.data); // Set tickets from API response
        setLoading(false); // Stop loading
      } catch (err) {
        console.error("Error fetching tickets:", err);
        setError("Failed to fetch tickets. Please try again later.");
        setLoading(false); // Stop loading
      }
    };

    fetchTickets();
  }, [token]);

  const handleSearch = (e) => setSearch(e.target.value);
  const handleSort = (key) => {
    if (sort.key === key) {
      setSort({ key, order: sort.order === "asc" ? "desc" : "asc" });
    } else {
      setSort({ key, order: "asc" });
    }
  };
  const handleFilterArea = (area) => setFilter((prev) => ({ ...prev, area }));
  const handleFilterUrgency = (urgency) =>
    setFilter((prev) => ({ ...prev, urgency }));

  // Handle new ticket submission
  const handleSubmitTicket = async (e) => {
    e.preventDefault();
    if (!token) return; // Ensure the token is available
    try {
      const response = await axiosInstance.post(
        "/users/tickets",
        {
          issue_area: newTicket.issue_area,
          urgency: newTicket.urgency,
          subject: newTicket.subject,
          description: newTicket.description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      // Update tickets with the newly created ticket
      setTickets([...tickets, response.data]);
      // Close the dialog and reset the form
      setShowCreateTicketDialog(false);
      setNewTicket({
        subject: "",
        description: "",
        issue_area: "Billing",
        urgency: "High",
      });
    } catch (err) {
      console.error("Error creating ticket:", err);
      setError("Failed to create a ticket. Please try again.");
    }
  };

  const filteredTickets = useMemo(() => {
    return tickets
      .filter((ticket) => {
        const searchValue = search.toLowerCase();
        return (
          ticket.id?.toString()?.toLowerCase()?.includes(searchValue) ||
          "" ||
          ticket.issue_area?.toLowerCase()?.includes(searchValue) ||
          "" ||
          ticket.urgency?.toLowerCase()?.includes(searchValue) ||
          "" ||
          ticket.subject?.toLowerCase()?.includes(searchValue) ||
          "" ||
          ticket.description?.toLowerCase()?.includes(searchValue) ||
          ""
        );
      })
      .filter((ticket) => {
        if (filter.area === "all") return true;
        return ticket.issue_area?.toLowerCase() === filter.area.toLowerCase();
      })
      .filter((ticket) => {
        if (filter.urgency === "all") return true;
        return ticket.urgency?.toLowerCase() === filter.urgency.toLowerCase();
      })
      .sort((a, b) => {
        if (sort.order === "asc") {
          return a[sort.key] > b[sort.key] ? 1 : -1;
        } else {
          return a[sort.key] < b[sort.key] ? 1 : -1;
        }
      });
  }, [tickets, search, sort, filter]);
  if (loading) {
    return <Loading />; // Loading message
  }

  if (error) {
    return <p className="text-red-500">{error}</p>; // Error message
  }

  return (
    <div className="container mx-auto py-8 px-4 md:px-6 md:mt-20">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-center sm:text-left">
          View Tickets
        </h1>
        <p className="text-muted-foreground text-center sm:text-left">
          View and manage all your tickets, including responses from our team.
        </p>
      </div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <Input
            placeholder="Search tickets..."
            value={search}
            onChange={handleSearch}
            className="w-full"
          />
        </div>
        <div className="flex items-center gap-2 justify-center sm:justify-start">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <FilterIcon className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Filter by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={filter.area === "all"}
                onCheckedChange={() => handleFilterArea("all")}
              >
                All Areas
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filter.area === "billing"}
                onCheckedChange={() => handleFilterArea("billing")}
              >
                Billing
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filter.area === "account"}
                onCheckedChange={() => handleFilterArea("account")}
              >
                Account
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filter.area === "support"}
                onCheckedChange={() => handleFilterArea("support")}
              >
                Support
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={filter.urgency === "all"}
                onCheckedChange={() => handleFilterUrgency("all")}
              >
                All Urgencies
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filter.urgency === "high"}
                onCheckedChange={() => handleFilterUrgency("high")}
              >
                High
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filter.urgency === "medium"}
                onCheckedChange={() => handleFilterUrgency("medium")}
              >
                Medium
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filter.urgency === "low"}
                onCheckedChange={() => handleFilterUrgency("low")}
              >
                Low
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <ListOrderedIcon className="w-4 h-4 mr-2" />
                Sort
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={sort.key}>
                <DropdownMenuRadioItem
                  value="id"
                  onValueChange={() => handleSort("id")}
                >
                  Ticket ID
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem
                  value="issue_area"
                  onValueChange={() => handleSort("issue_area")}
                >
                  Area
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem
                  value="urgency"
                  onValueChange={() => handleSort("urgency")}
                >
                  Urgency
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem
                  value="subject"
                  onValueChange={() => handleSort("subject")}
                >
                  Subject
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTickets.map((ticket) => (
          <Card key={ticket.id} className="cursor-pointer">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      ticket.urgency.toLowerCase() === "high"
                        ? "destructive"
                        : ticket.urgency.toLowerCase() === "medium"
                        ? "warning"
                        : "secondary"
                    }
                  >
                    {ticket.urgency}
                  </Badge>
                  <Badge
                    className={
                      ticket.status.toLowerCase() === "open"
                        ? "bg-red-500"
                        : ticket.status.toLowerCase() === "closed"
                        ? "bg-green-900"
                        : "bg-yellow-500"
                    }
                  >
                    {ticket.status === "in_progress"
                      ? "In Progress"
                      : ticket.status}
                  </Badge>
                  <div className="text-sm font-medium">{ticket.issue_area}</div>
                </div>
                <div className="text-sm font-medium">{ticket.id}</div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <div className="text-lg font-semibold">{ticket.subject}</div>
                <p className="text-muted-foreground line-clamp-2">
                  {ticket.description}
                </p>
                {ticket.responses.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <WebcamIcon className="w-4 h-4" />
                    <span>
                      {ticket.responses.length} response
                      {ticket.responses.length > 1 ? "s" : ""}
                    </span>
                    <Button
                      variant="link"
                      className="ml-auto"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentTicket(ticket);
                        setShowTicketResponseDialog(true);
                      }}
                    >
                      View Responses
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant="link"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentTicket(ticket);
                  setShowTicketDetailDialog(true);
                }}
              >
                View Ticket
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <div className="mt-6 flex justify-center sm:justify-end">
        <Button
          className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          onClick={() => setShowCreateTicketDialog(true)}
        >
          <PlusIcon className="w-4 h-4" />
          Create Ticket
        </Button>
      </div>

      {/* Create Ticket Dialog */}
      <Dialog
        open={showCreateTicketDialog}
        onOpenChange={() => setShowCreateTicketDialog(false)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create a New Ticket</DialogTitle>
            <DialogDescription>
              Fill out the form below to create a new support ticket.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitTicket}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="Enter the ticket subject"
                  value={newTicket.subject}
                  onChange={(e) =>
                    setNewTicket({ ...newTicket, subject: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Provide a detailed description of the issue"
                  className="min-h-[120px]"
                  value={newTicket.description}
                  onChange={(e) =>
                    setNewTicket({ ...newTicket, description: e.target.value })
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="area">Area</Label>
                <Select
                  value={newTicket.issue_area}
                  onValueChange={(value) =>
                    setNewTicket({ ...newTicket, issue_area: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select an area" />
                  </SelectTrigger>
                  <SelectContent className="z-[100]">
                    <SelectItem value="billing">Billing</SelectItem>
                    <SelectItem value="account">Account</SelectItem>
                    <SelectItem value="team">Team</SelectItem>
                    <SelectItem value="deployments">Deployments</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="urgency">Urgency</Label>
                <Select
                  value={newTicket.urgency}
                  onValueChange={(value) =>
                    setNewTicket({ ...newTicket, urgency: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select urgency" />
                  </SelectTrigger>
                  <SelectContent className="z-[100]">
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Submit Ticket</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Ticket Response Dialog */}
      <Dialog
        open={showTicketResponseDialog}
        onOpenChange={() => setShowTicketResponseDialog(false)}
      >
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Ticket Responses</DialogTitle>
            <DialogDescription>
              View all responses for ticket {currentTicket?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {currentTicket?.responses.map((response) => (
              <div key={response.id} className="border-b pb-4">
                <p className="font-semibold">Response by {response.role}</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(response.created_at).toLocaleString()}
                </p>
                <p className="mt-2">{response.response}</p>
              </div>
            ))}
            {currentTicket?.responses.length === 0 && (
              <p>No responses yet for this ticket.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Ticket Detail Dialog */}
      <Dialog
        open={showTicketDetailDialog}
        onOpenChange={() => setShowTicketDetailDialog(false)}
      >
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Ticket Details</DialogTitle>
            <DialogDescription>
              View details for ticket {currentTicket?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div>
              <h3 className="font-semibold">Subject</h3>
              <p>{currentTicket?.subject}</p>
            </div>
            <div>
              <h3 className="font-semibold">Description</h3>
              <p>{currentTicket?.description}</p>
            </div>
            <div>
              <h3 className="font-semibold">Area</h3>
              <p>{currentTicket?.issue_area}</p>
            </div>
            <div>
              <h3 className="font-semibold">Urgency</h3>
              <p>{currentTicket?.urgency}</p>
            </div>
            <div>
              <h3 className="font-semibold">Responses</h3>
              <p>{currentTicket?.responses.length || 0}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
