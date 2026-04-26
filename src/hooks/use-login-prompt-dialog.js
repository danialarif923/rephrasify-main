'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export function useLoginPromptDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const openDialog = useCallback(() => setIsOpen(true), [])
  const closeDialog = useCallback(() => setIsOpen(false), [])

  const handleLogin = useCallback(() => {
    closeDialog()
    router.push('/login')
  }, [closeDialog, router])

  return {
    isOpen,
    openDialog,
    closeDialog,
    handleLogin,
  }
}