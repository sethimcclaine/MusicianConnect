import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// @ts-expect-error its fine...
import MCIcon from '../../assets/MCIcon.png';
import { Box } from '../atoms/Box';
import { Button } from '../atoms/Button';
import { Typography } from '../atoms/Typography';
export var Toolbar = function () {
    return (_jsxs(Box, { sx: {
            position: 'fixed',
            width: '100%',
            top: 0,
            left: 0,
            display: 'flex',
            justifyContent: 'space-between',
            bgcolor: 'white',
        }, children: [_jsxs(Box, { display: "flex", alignItems: "center", gap: 1, children: [_jsx("img", { height: "40", src: MCIcon, className: "Musician Connect Logo", alt: "Musician Connect logo" }), _jsx(Typography, { color: "black", fontWeight: "bold", children: "MusicianConnect" })] }), _jsxs(Box, { display: "flex", alignItems: "center", gap: 1, p: 1, children: [_jsx(Button, { variant: "text", color: "secondary", children: "Home" }), _jsx(Button, { variant: "text", color: "secondary", children: "My Applications" }), _jsx(Button, { variant: "text", color: "secondary", children: "Profile" }), _jsx(Button, { variant: "contained", color: "primary", children: "Create Performance" })] })] }));
};
