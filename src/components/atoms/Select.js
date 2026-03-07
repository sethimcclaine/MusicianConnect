var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { FormControl, InputLabel, Select as MUISelect, MenuItem, } from '@mui/material';
export var Select = function (_a) {
    var options = _a.options, onChange = _a.onChange, value = _a.value, props = __rest(_a, ["options", "onChange", "value"]);
    return (_jsxs(FormControl, { children: [_jsx(InputLabel, { children: props.label }), _jsx(MUISelect, __assign({}, props, { sx: __assign({ width: 160 }, props.sx), onChange: function (e) { return onChange === null || onChange === void 0 ? void 0 : onChange(e.target.value); }, value: options && options.length > 0 && value ? value : '', children: options.map(function (option) { return (_jsx(MenuItem, __assign({ "data-testid": "select-option-".concat(option.value) }, option, { children: option.label }), option.value)); }) }))] }));
};
