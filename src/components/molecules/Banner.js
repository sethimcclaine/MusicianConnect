import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box } from '../atoms/Box';
import { Button } from '../atoms/Button';
import { Typography } from '../atoms/Typography';
export var Banner = function () {
    return (_jsxs(Box, { display: "flex", flexDirection: "column", alignItems: "center", gap: 2, p: 4, children: [_jsx(Typography, { variant: "h2", fontWeight: "bold", children: "Connect Musicians Across the US" }), _jsx(Typography, { variant: "h6", children: "The premier marketplace for performers and musicians. Find talented collaborators for your performance or discover exciting gigs in your area." }), _jsx(Button, { variant: "contained", color: "primary", children: "Get Started Free" })] }));
};
