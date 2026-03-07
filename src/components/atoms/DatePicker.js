import { jsx as _jsx } from "react/jsx-runtime";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker as MUIDatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
export var DatePicker = function (_a) {
    var label = _a.label, value = _a.value, onChange = _a.onChange;
    return (_jsx(LocalizationProvider, { dateAdapter: AdapterDayjs, children: _jsx(MUIDatePicker, { label: label, value: value ? dayjs(value) : null, onChange: function (date) {
                onChange(date ? date.toISOString() : '');
            } }) }));
};
