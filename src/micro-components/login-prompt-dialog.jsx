'use client';
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { LockIcon, XIcon } from 'lucide-react'

export function LoginPromptDialog({
  isOpen,
  onClose,
  onLogin
}) {
  return (
    (<Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-white rounded-2xl shadow-2xl p-6 border-0">
        <DialogHeader className="space-y-4">
          <div
            className="mx-auto bg-gray-100 rounded-full p-3 w-16 h-16 flex items-center justify-center">
            <LockIcon className="h-8 w-8 text-gray-800" />
          </div>
          <DialogTitle className="text-2xl font-bold text-center text-gray-800">Login Required</DialogTitle>
          <DialogDescription className="text-center text-gray-500">
            You need to be logged in to perform this action. Would you like to proceed to the login page?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter
          className="flex flex-col sm:flex-row sm:justify-center space-y-2 sm:space-y-0 sm:space-x-2 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full sm:w-auto border-gray-300 text-gray-700 hover:bg-gray-100">
            Cancel
          </Button>
          <Button
            onClick={onLogin}
            className="w-full sm:w-auto bg-gray-800 text-white hover:bg-gray-700">
            Go to Login
          </Button>
        </DialogFooter>
        
      </DialogContent>
    </Dialog>)
  );
}
