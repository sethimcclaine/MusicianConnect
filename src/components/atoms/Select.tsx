import {
  FormControl,
  InputLabel,
  Select as MUISelect,
  type SelectProps as MUISelectProps,
  MenuItem,
} from '@mui/material'

export interface OptionProps {
  label: string
  value: string
}
export type SelectProps = Omit<MUISelectProps, 'onChange'> & {
  onChange?: (val: string) => void
  options: OptionProps[]
}

export const Select = ({ options, onChange, value, ...props }: SelectProps) => {
  return (
    <FormControl>
      <InputLabel>{props.label}</InputLabel>
      <MUISelect
        {...props}
        sx={{
          width: 160,
          ...props.sx,
        }}
        onChange={(e) => onChange?.(e.target.value as string)}
        value={options && options.length > 0 && value ? value : ''}
      >
        {options.map((option: OptionProps) => (
          <MenuItem
            key={option.value}
            data-testid={`select-option-${option.value}`}
            {...option}
          >
            {option.label}
          </MenuItem>
        ))}
      </MUISelect>
    </FormControl>
  )
}
