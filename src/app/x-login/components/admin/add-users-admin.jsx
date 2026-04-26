"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlusIcon, Pencil, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import axiosAdminInstance from "@/services/axiosAdminInstance";
import { useAdmins } from "@/store/store";
import Loading from "@/components/component/loading";
import GlobalMessage from "@/components/component/global-message";

export function AddUsersAdmin() {
  const { admins, setAdmins } = useAdmins();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const fetchAdmins = async () => {
    try {
      const response = await axiosAdminInstance.get("/admin/all");
      setAdmins(response.data || []);
    } catch (error) {
      console.error("Error fetching admins:", error);
    }
  };
  useEffect(() => {
    // Fetch the list of admins when the component mounts

    if (admins.length === 0) {
      fetchAdmins();
    }
  }, [admins]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const updatedData = {
      name: formData.get("name"),
      email: formData.get("email"),
      role: formData.get("role"),
      password: formData.get("password"),
      password_confirmation: formData.get("password"),
      created_at: new Date().toISOString(),
    };

    try {
      if (editingUser) {
        const response = await axiosAdminInstance.put(
          `/admin/${editingUser.id}/update`,
          updatedData
        );
      } else {
        await axiosAdminInstance.post(`/admin/register`, updatedData);
        admins.push(updatedData);
      }
      setIsDialogOpen(false);
      setEditingUser(null);
      setErrorMessage("");
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "An unexpected error occurred.";
      setErrorMessage(errorMsg);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsDialogOpen(true);
    setErrorMessage(""); // Reset any previous error message
  };

  const handleDelete = async (userId) => {
    try {
      await axiosAdminInstance.delete(`/admin/${userId}/delete`);
      admins.splice(
        admins.findIndex((user) => user.id === userId),
        1
      );
      setAdmins([...admins]);

      setErrorMessage("");
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "An unexpected error occurred.";
      setErrorMessage(errorMsg);
    }
  };

  const handleAddNewUser = () => {
    setEditingUser(null);
    setIsDialogOpen(true);
    setErrorMessage(""); // Reset any previous error message
  };

  if (admins.length === 0) {
    return <Loading color="transparent" />;
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Users & Admins</h1>
          <Button onClick={handleAddNewUser}>
            <PlusIcon className="mr-2 h-4 w-4" />
            Add New User
          </Button>
        </div>
        {errorMessage && <GlobalMessage message={errorMessage} />}{" "}
        {/* Display global error message */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold">Existing Admins</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Joined At</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              {Array.isArray(admins) && admins.length > 0 ? (
                <TableBody>
                  {admins.map((admin) => (
                    <TableRow key={admin.id}>
                      <TableCell className="font-medium">
                        {admin.name}
                      </TableCell>
                      <TableCell>{admin.email}</TableCell>
                      <TableCell>{admin.role}</TableCell>
                      <TableCell>
                        {new Date(admin.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(admin)}
                          >
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Delete</span>
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Are you absolutely sure?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone. This will
                                  permanently delete the user account and remove
                                  their data from our servers.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(admin.id)}
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              ) : (
                <p className="text-lg font-medium text-gray-500">
                  No admins found
                </p>
              )}
            </Table>
          </CardContent>
        </Card>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {editingUser ? "Edit User" : "Add New User"}
            </DialogTitle>
            <DialogDescription>
              {editingUser
                ? "Edit the details of the user."
                : "Enter the details of the new user."}{" "}
              Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  className="col-span-3"
                  required
                  defaultValue={editingUser?.name}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  className="col-span-3"
                  required
                  defaultValue={editingUser?.email}
                />
              </div>
              {!editingUser?.email && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="password" className="text-right">
                    Password
                  </Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    className="col-span-3"
                    required
                  />
                </div>
              )}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="role" className="text-right">
                  Role
                </Label>
                <Select required name="role" defaultValue={editingUser?.role}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent
                    className="z-50" // Ensures the dropdown is above the dialog
                    position="absolute" // Ensure correct positioning relative to parent
                  >
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="super_admin">Super Admin</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Save User</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
