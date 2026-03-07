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
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Box } from '../atoms/Box';
import { Card } from '../atoms/Card';
import { DatePicker } from '../atoms/DatePicker';
import { Select } from '../atoms/Select';
import { TextField } from '../atoms/TextField';
import { Typography } from '../atoms/Typography';
var STATES = [
    { label: 'Alabama', value: 'AL' },
    { label: 'Alaska', value: 'AK' },
    { label: 'Arizona', value: 'AZ' },
];
var INSTRUMENTS = [
    { label: 'Guitar', value: 'guitar' },
    { label: 'Piano', value: 'piano' },
    { label: 'Drums', value: 'drums' },
];
var PERFORMANCES = [
    {
        id: 1,
        img: 'https://media.istockphoto.com/id/1806011581/photo/overjoyed-happy-young-people-dancing-jumping-and-singing-during-concert-of-favorite-group.jpg?s=612x612&w=0&k=20&c=cMFdhX403-yKneupEN-VWSfFdy6UWf1H0zqo6QBChP4=',
        title: 'Jazz Night at Blue Note',
        date: 'Dec 15, 2025',
        location: 'New York, NY',
        description: 'Looking for talented musicians for an intimate jazz evening. Smooth jazz standards and som original compositions. All instruments welcome, especially saxophone and double bass. Join us for a night of soulful music and great vibes!',
        needs: ['Saxophonist', 'Double Bassist', 'Pianist'],
        compensation: '$200 - $300 per musician',
    },
    {
        id: 2,
        img: 'https://thumbs.dreamstime.com/b/rock-concert-large-group-happy-people-enjoying-clapping-raised-up-hands-blue-lights-stage-new-year-celebration-46521228.jpg',
        title: 'Rock Concert Extravaganza',
        date: 'Jan 20, 2026',
        location: 'Los Angeles, CA',
        description: 'High-energy rock concert looking for guitarists, drummers, and vocalists. We want to create an unforgettable night of classic and modern rock hits. If you have a passion for rock music and want to be part of an epic show, let’s connect!',
        needs: ['Lead Guitarist', 'Drummer', 'Vocalist'],
        compensation: '$400 - $500 per musician',
    },
];
var Filter = function () {
    var _a = useState(''), searchTerm = _a[0], setSearchTerm = _a[1];
    var _b = useState(''), state = _b[0], setState = _b[1];
    var _c = useState(''), instrument = _c[0], setInstrument = _c[1];
    var _d = useState(''), fromDate = _d[0], setFromDate = _d[1];
    var _e = useState(''), toDate = _e[0], setToDate = _e[1];
    return (_jsxs(Box, { children: [_jsx(TextField, { label: "Search Performances", placeholder: "Keyword, genre, or venue...", variant: "outlined", value: searchTerm, onChange: function (e) { return setSearchTerm(e.target.value); } }), _jsx(Select, { label: "State", value: state, options: STATES, onChange: setState }), _jsx(Select, { label: "Instrument", value: instrument, options: INSTRUMENTS, onChange: setInstrument }), _jsx(DatePicker, { label: "From Date", value: fromDate, onChange: setFromDate }), _jsx(DatePicker, { label: "To Date", value: toDate, onChange: setToDate })] }));
};
export var Featured = function () {
    return (_jsxs(Box, { children: [_jsx(Typography, { variant: "h4", children: "Featured Performances" }), _jsx(Typography, { children: "Discover opportunities to collaborate with talented musicians across the United States" }), _jsx(Filter, {}), _jsx(Box, { display: "flex", flexWrap: "wrap", gap: 2, marginTop: 2, children: PERFORMANCES.map(function (performance) { return (_jsx(Card, __assign({}, performance), performance.id)); }) })] }));
};
