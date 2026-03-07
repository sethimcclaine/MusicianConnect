import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker as MUIDatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'

export const DatePicker = ({
  label,
  value,
  onChange,
}: {
  label?: string
  value: string
  onChange: (value: string) => void
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <MUIDatePicker
        label={label}
        value={value ? dayjs(value) : null}
        onChange={(date: Dayjs | null) => {
          onChange(date ? date.toISOString() : '')
        }}
      />
    </LocalizationProvider>
  )
}
