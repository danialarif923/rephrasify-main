"use client";
import React, { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DownloadIcon,
  FileIcon,
  FilterIcon,
  ImportIcon,
  TrashIcon,
} from "lucide-react";
import {
  getListJsonDataFromLocalStorage,
  storeJsonDataInLocalStorage,
} from "@/lib/local_storage";
import { generatePDF } from "@/services/pdf-service";

export function SavedReports() {
  const [savedReports, setSavedReports] = useState([]);

  useEffect(() => {
    // Fetch the saved data from localStorage when the component mounts
    let fetchSavedReports = async () => {
      const reports = await getListJsonDataFromLocalStorage("plagiarism_data");
      console.log(reports);

      setSavedReports(reports);
    };
    fetchSavedReports();
  }, []);

  const handleDeleteReport = (reportIndex) => {
    // Remove the specific report by its index
    const updatedReports = savedReports.filter(
      (_, index) => index !== reportIndex
    );

    // Update state and localStorage
    setSavedReports(updatedReports);
    storeJsonDataInLocalStorage("plagiarism_data", updatedReports);
  };

  const handleDownloadReport = async (reportIndex) => {
    // Get the specific report by its index
    const report = savedReports[reportIndex];

    await generatePDF(report);
  };

  return (
    <section className="min-h-[80dvh] w-[95%] md:w-[75%] mx-auto py-6 sm:py-8 md:py-10 mt-20 md:mt-20">
      <div className="container grid gap-6 px-4 md:px-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Saved Reports
            </h2>
            <p className="text-muted-foreground">
              View and export your previous analysis results.
            </p>
          </div>
          <div className=" flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1">
                  <FilterIcon className="h-4 w-4" />
                  <span className="sr-only sm:not-sr-only">Filter</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>All</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>
                  Last 30 days
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>
                  Last 6 months
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Last year</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="overflow-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[400px]">Report</TableHead>
                <TableHead>URL</TableHead>
                <TableHead>Uniqueness</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {savedReports.length > 0 ? (
                savedReports.map((report, reportIndex) => (
                  <TableRow key={reportIndex}>
                    {/* First detail's query */}
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <FileIcon className="h-4 w-4 shrink-0" />
                        {/* Use the first detail's query */}
                        Query:{" "}
                        {report.details && report.details.length > 0
                          ? report.details[0].query.substring(0, 30)
                          : "N/A"}
                      </div>
                    </TableCell>

                    {/* Report Source Link */}
                    <TableCell>
                      {report.sources && report.sources.length > 0
                        ? report.sources[0].link
                        : "N/A"}
                    </TableCell>

                    {/* Report Source Percentage */}
                    <TableCell>
                      <Badge variant="outline">
                        {report.sources && report.sources.length > 0
                          ? report.unique_percentage + "%"
                          : "N/A"}
                      </Badge>
                    </TableCell>

                    {/* Actions: Download and Delete */}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDownloadReport(reportIndex)}
                        >
                          <DownloadIcon className="h-4 w-4" />
                          <span className="sr-only">Download</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteReport(reportIndex)}
                        >
                          <TrashIcon className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan="4" className="text-center">
                    No saved reports available.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
