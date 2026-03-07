import React, { useCallback, useState } from 'react'

import { DialogContext, type DialogContextType } from './DialogContext'
import { Dialog } from '../../components/atoms/Dialog'
import { Typography } from '../../components/atoms/Typography'

interface DialogContextProviderProps {
  children: React.ReactNode
}
const DEFAULT_CONTENT = <Typography>No dialog content</Typography>
export const DialogContextProvider = ({
  children,
}: DialogContextProviderProps) => {
  const [open, setOpen] = useState(false)
  const [content, _setContent] = useState<React.ReactElement>(DEFAULT_CONTENT)
  const [attributes, setAttributes] = useState<{
    backdropClickDisabled?: boolean
    escapeKeyDownDisabled?: boolean
  }>({})
  const setContent = useCallback<DialogContextType['setContent']>(
    (newContent, attributes) => {
      setOpen(true)
      _setContent(newContent)
      setAttributes(attributes || {})
    },
    []
  )

  return (
    <DialogContext.Provider
      value={{
        open,
        close: (_event, reason) => {
          if (
            (attributes?.backdropClickDisabled && reason === 'backdropClick') ||
            (attributes?.escapeKeyDownDisabled && reason === 'escapeKeyDown')
          ) {
            return
          }
          setOpen(false)
        },
        content,
        setContent,
      }}
    >
      {children}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        data-testid="sketch-dialog"
      >
        {content}
      </Dialog>
    </DialogContext.Provider>
  )
}
