import type React from 'react'
import { createContext, useContext } from 'react'

export interface DialogContextType {
  open: boolean
  close: (event?: React.MouseEvent<HTMLButtonElement>, reason?: string) => void
  content: React.ReactElement
  setContent: (
    content: React.ReactElement,
    attributes?: {
      backdropClickDisabled?: boolean
      escapeKeyDownDisabled?: boolean
    }
  ) => void
}

export const DialogContext = createContext<DialogContextType | undefined>(
  undefined
)

export const useDialogContext = (): DialogContextType => {
  const context = useContext(DialogContext)
  if (context === undefined) {
    throw new Error(
      'useDialogContext must be used within a DialogContextProvider'
    )
  }
  return context
}
