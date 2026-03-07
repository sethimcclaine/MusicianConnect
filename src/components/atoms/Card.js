import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
// import FavoriteIcon from '@mui/icons-material/Favorite'
import MoreVertIcon from '@mui/icons-material/MoreVert';
// import ShareIcon from '@mui/icons-material/Share'
import { DialogActions, DialogContent, DialogTitle } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import MUICard from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
// import Collapse from '@mui/material/Collapse'
import { red } from '@mui/material/colors';
import IconButton from '@mui/material/IconButton';
// import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography';
import { Button } from './Button';
import { useDialogContext } from '../../hooks/DialogContext';
export var Card = function (props) {
    var setContent = useDialogContext().setContent;
    var viewDetails = function () {
        setContent(_jsxs(_Fragment, { children: [_jsx(DialogTitle, { children: props.title }), _jsxs(DialogContent, { children: [_jsx(Box, { children: _jsxs(Typography, { variant: "subtitle1", color: "text.secondary", children: ["Date & Time: ", props.date] }) }), _jsx(Box, { children: _jsxs(Typography, { variant: "subtitle1", color: "text.secondary", children: ["Location: ", props.location] }) }), _jsx(Box, { children: _jsxs(Typography, { variant: "subtitle1", color: "text.secondary", children: ["Venue: ", props.location] }) }), _jsx(Box, { children: _jsxs(Typography, { variant: "subtitle1", color: "text.secondary", children: ["Genre: ", props.location] }) }), _jsx(Box, { children: _jsxs(Typography, { variant: "subtitle1", color: "text.secondary", children: ["Payment: ", props.compensation] }) }), _jsxs(Box, { children: [_jsx(Typography, { variant: "subtitle1", color: "text.secondary", children: "Description" }), _jsx(Typography, { variant: "body1", color: "text.primary", sx: { marginTop: 2 }, children: props.description })] }), _jsxs(Box, { children: [_jsx(Typography, { variant: "subtitle1", color: "text.secondary", children: "Instruments/Roles Needed" }), props.needs.map(function (role) { return (_jsxs(Typography, { variant: "body1", color: "text.primary", sx: { marginTop: 2 }, children: ["- ", role] }, role)); })] }), _jsxs(Box, { children: [_jsx(Typography, { variant: "subtitle1", color: "text.secondary", children: "Posted by" }), _jsx(Typography, { variant: "body1", color: "text.primary", sx: { marginTop: 2 }, children: "Billy Bob and tha gang" })] })] }), _jsx(DialogActions, { children: _jsx(Button, { variant: "contained", color: "primary", fullWidth: true, children: "Apply to This Performance" }) })] }));
    };
    return (_jsxs(MUICard, { sx: { maxWidth: 345 }, children: [_jsx(CardHeader, { avatar: _jsx(Avatar, { sx: { bgcolor: red[500] }, "aria-label": "recipe", children: "R" }), action: _jsx(IconButton, { "aria-label": "settings", children: _jsx(MoreVertIcon, {}) }), title: props.title, subheader: "".concat(props.location, " - ").concat(props.date) }), _jsx(CardMedia, { component: "img", height: "194", image: props.img, alt: props.title }), _jsxs(CardContent, { children: [_jsx(Typography, { variant: "body2", sx: { color: 'text.secondary' }, children: props.description }), _jsxs(Box, { display: "flex", marginTop: 2, children: ["Needs: \u00A0", _jsx(Typography, { variant: "body2", sx: { color: 'text.secondary' }, children: props.needs.join(', ') })] }), _jsx(Typography, { color: "green", children: props.compensation })] }), _jsx(CardActions, { disableSpacing: true, children: _jsx(Button, { variant: "contained", color: "secondary", fullWidth: true, onClick: viewDetails, children: "View Details & Apply" }) })] }));
};
