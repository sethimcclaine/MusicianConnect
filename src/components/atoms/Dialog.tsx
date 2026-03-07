import {
  Dialog as MuiDialog,
  DialogActions as MuiDialogActions,
  DialogContent as MuiDialogContent,
  type DialogProps as MuiDialogProps,
  DialogTitle as MuiDialogTitle,
  DialogContentText as MuiDialogContentText,
  type DialogContentTextProps,
  type DialogActionsProps,
  type DialogContentProps,
  type DialogTitleProps,
} from '@mui/material'
import React from 'react'

import { Box } from './Box'

export const Dialog = ({ children, ...props }: MuiDialogProps) => {
  return <MuiDialog {...props}>{children}</MuiDialog>
}

const background = 'linear-gradient(180deg, #333 0%, #eee 100%)'

export const DialogTitle = ({ children, sx, ...props }: DialogTitleProps) => (
  <MuiDialogTitle sx={{ background, ...sx }} {...props}>
    {children}
  </MuiDialogTitle>
)
export const DialogContent = ({ children, ...props }: DialogContentProps) => (
  <MuiDialogContent {...props}>{children}</MuiDialogContent>
)
export const DialogActions = ({ children }: DialogActionsProps) => (
  <MuiDialogActions>{children}</MuiDialogActions>
)
export const DialogContentText = ({ children }: DialogContentTextProps) => (
  <MuiDialogContentText>{children}</MuiDialogContentText>
)

interface DialogLayoutProps {
  id?: string
  title?: string
  children: React.ReactNode
  actions: React.ReactNode[]
}

export const DialogLayoutWrapper = ({
  id,
  title = 'SketchPro™',
  children,
  actions,
}: DialogLayoutProps) => {
  return (
    <>
      <DialogTitle id={`${id}-title`}>{title}</DialogTitle>
      <DialogContent id={id}>
        <Box pt={4}>{children}</Box>
      </DialogContent>
      <DialogActions id={`${id}-actions`}>{actions}</DialogActions>
    </>
  )
}
