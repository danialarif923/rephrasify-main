"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import axiosAdminInstance from "@/services/axiosAdminInstance";
import { useTickets } from "@/store/store";
import Loading from "@/components/component/loading";

// Function to fetch tickets from the API with pagination
const fetchTickets = async (offset = 0) => {
  const response = await axiosAdminInstance.get(
    `/admin/tickets?offset=${offset}`
  );
  return response.data;
};

export function AdminSupport() {
  const { tickets, setTickets } = useTickets();
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isResponseDialogOpen, setIsResponseDialogOpen] = useState(false);
  const [status, setStatus] = useState("open");
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadTickets(currentPage);
  }, [currentPage, setTickets]);

  const loadTickets = async (page) => {
    setLoading(true);
    try {
      const offset = page * 10; // Assuming 10 tickets per page
      const data = await fetchTickets(offset);
      setTickets(data);

      // If the number of tickets returned is less than the page size, no more pages exist
      setHasMore(data.length === 10);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket);
    setIsResponseDialogOpen(false);
  };

  const handleResponseClick = (ticket) => {
    setSelectedTicket(ticket);
    setIsResponseDialogOpen(true);
  };

  const handleResponseDialogClose = () => {
    setIsResponseDialogOpen(false);
    setSelectedTicket(null);
  };

  const handleStatusUpdate = (status) => {
    setStatus(status);
  };

  const handleResponseSubmit = async (e) => {
    e.preventDefault();
    try {
      const responseText = e.target.elements.response.value;
      await axiosAdminInstance.post(
        `/admin/tickets/${selectedTicket.id}/respond`,
        {
          response: responseText,
          status: status,
        }
      );

      setSelectedTicket(null);
      setIsResponseDialogOpen(false);
      loadTickets(currentPage);
    } catch (error) {
      console.error("Error submitting response:", error);
    }
  };

  const handleNextPage = () => {
    if (hasMore) setCurrentPage((prev) => prev + 1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 0) setCurrentPage((prev) => prev - 1);
  };

  if (!tickets || loading) {
    return <Loading color="transparent" />;
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 p-6 md:p-8 lg:p-10">
        <h2 className="text-xl font-bold mb-4">Existing Issues</h2>
        <Card className="w-full">
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Ticket ID</TableHead>
                <TableHead>Area</TableHead>
                <TableHead>Urgency</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow
                  key={ticket.id}
                  onClick={() => handleTicketClick(ticket)}
                  className="cursor-pointer hover:bg-muted"
                >
                  <TableCell>
                    <Link href="#" className="font-medium" prefetch={false}>
                      #{ticket.id}
                    </Link>
                  </TableCell>
                  <TableCell>{ticket.issue_area}</TableCell>
                  <TableCell>{ticket.urgency}</TableCell>
                  <TableCell>{ticket.subject}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`${
                        ticket.status.toLowerCase() === "open"
                          ? "bg-red-500 text-red-50"
                          : ticket.status.toLowerCase() === "in_progress"
                          ? "bg-yellow-500 text-yellow-50"
                          : "bg-green-500 text-green-50"
                      }`}
                    >
                      {ticket.status.replace("_", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleResponseClick(ticket);
                      }}
                    >
                      Respond
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <div className="flex justify-between mt-4">
          <Button
            variant="outline"
            onClick={handlePreviousPage}
            disabled={currentPage === 0}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            onClick={handleNextPage}
            disabled={!hasMore}
          >
            Next
          </Button>
        </div>
      </div>

      {selectedTicket && (
        <Dialog open onOpenChange={(open) => !open && setSelectedTicket(null)}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Ticket #{selectedTicket.id}</DialogTitle>
              <DialogDescription>
                <p>Area: {selectedTicket.issue_area}</p>
                <p>Urgency: {selectedTicket.urgency}</p>
                <p>Subject: {selectedTicket.subject}</p>
                <p>Status: {selectedTicket.status}</p>
                <p>Description: {selectedTicket.description}</p>
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              {selectedTicket.responses?.length > 0 ? (
                selectedTicket.responses.map((response) => (
                  <div key={response.id} className="mb-4">
                    <p>
                      <strong>{response.role}</strong>: {response.response}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(response.created_at).toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <p>No responses yet.</p>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}

      <Dialog
        open={isResponseDialogOpen}
        onOpenChange={handleResponseDialogClose}
      >
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Respond to Ticket #{selectedTicket?.id}</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <form onSubmit={handleResponseSubmit}>
              <div className="grid gap-4">
                <Textarea
                  placeholder="Enter your response"
                  name="response"
                  required
                />
                <Select
                  defaultValue={selectedTicket?.status}
                  onValueChange={handleStatusUpdate}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Update status" />
                  </SelectTrigger>
                  <SelectContent className="z-50">
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={handleResponseDialogClose}>
                  Cancel
                </Button>
                <Button type="submit">Submit</Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
