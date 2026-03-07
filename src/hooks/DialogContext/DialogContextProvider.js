import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useState } from 'react';
import { DialogContext } from './DialogContext';
import { Dialog } from '../../components/atoms/Dialog';
import { Typography } from '../../components/atoms/Typography';
var DEFAULT_CONTENT = _jsx(Typography, { children: "No dialog content" });
export var DialogContextProvider = function (_a) {
    var children = _a.children;
    var _b = useState(false), open = _b[0], setOpen = _b[1];
    var _c = useState(DEFAULT_CONTENT), content = _c[0], _setContent = _c[1];
    var _d = useState({}), attributes = _d[0], setAttributes = _d[1];
    var setContent = useCallback(function (newContent, attributes) {
        setOpen(true);
        _setContent(newContent);
        setAttributes(attributes || {});
    }, []);
    return (_jsxs(DialogContext.Provider, { value: {
            open: open,
            close: function (_event, reason) {
                if (((attributes === null || attributes === void 0 ? void 0 : attributes.backdropClickDisabled) && reason === 'backdropClick') ||
                    ((attributes === null || attributes === void 0 ? void 0 : attributes.escapeKeyDownDisabled) && reason === 'escapeKeyDown')) {
                    return;
                }
                setOpen(false);
            },
            content: content,
            setContent: setContent,
        }, children: [children, _jsx(Dialog, { open: open, onClose: function () { return setOpen(false); }, "data-testid": "sketch-dialog", children: content })] }));
};
