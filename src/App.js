import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box } from './components/atoms/Box';
import { Banner } from './components/molecules/Banner';
import { Featured } from './components/molecules/Featured';
import { Toolbar } from './components/molecules/Toolbar';
import { DialogContextProvider } from './hooks/DialogContext';
export var App = function () { return (_jsx(DialogContextProvider, { children: _jsx(Box, { width: "100vw", minHeight: "100vh", children: _jsxs(Box, { m: 2, children: [_jsx(Toolbar, {}), _jsx(Banner, {}), _jsx(Featured, {})] }) }) })); };
