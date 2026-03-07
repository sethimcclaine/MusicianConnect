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
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Dialog as MuiDialog, DialogActions as MuiDialogActions, DialogContent as MuiDialogContent, DialogTitle as MuiDialogTitle, DialogContentText as MuiDialogContentText, } from '@mui/material';
import { Box } from './Box';
export var Dialog = function (_a) {
    var children = _a.children, props = __rest(_a, ["children"]);
    return _jsx(MuiDialog, __assign({}, props, { children: children }));
};
var background = 'linear-gradient(180deg, #333 0%, #eee 100%)';
export var DialogTitle = function (_a) {
    var children = _a.children, sx = _a.sx, props = __rest(_a, ["children", "sx"]);
    return (_jsx(MuiDialogTitle, __assign({ sx: __assign({ background: background }, sx) }, props, { children: children })));
};
export var DialogContent = function (_a) {
    var children = _a.children, props = __rest(_a, ["children"]);
    return (_jsx(MuiDialogContent, __assign({}, props, { children: children })));
};
export var DialogActions = function (_a) {
    var children = _a.children;
    return (_jsx(MuiDialogActions, { children: children }));
};
export var DialogContentText = function (_a) {
    var children = _a.children;
    return (_jsx(MuiDialogContentText, { children: children }));
};
export var DialogLayoutWrapper = function (_a) {
    var id = _a.id, _b = _a.title, title = _b === void 0 ? 'SketchPro™' : _b, children = _a.children, actions = _a.actions;
    return (_jsxs(_Fragment, { children: [_jsx(DialogTitle, { id: "".concat(id, "-title"), children: title }), _jsx(DialogContent, { id: id, children: _jsx(Box, { pt: 4, children: children }) }), _jsx(DialogActions, { id: "".concat(id, "-actions"), children: actions })] }));
};
