import { useState } from 'react'

import { Box } from '../atoms/Box'
import { Card } from '../atoms/Card'
import { DatePicker } from '../atoms/DatePicker'
import { Select } from '../atoms/Select'
import { TextField } from '../atoms/TextField'
import { Typography } from '../atoms/Typography'

const STATES = [
  { label: 'Alabama', value: 'AL' },
  { label: 'Alaska', value: 'AK' },
  { label: 'Arizona', value: 'AZ' },
]

const INSTRUMENTS = [
  { label: 'Guitar', value: 'guitar' },
  { label: 'Piano', value: 'piano' },
  { label: 'Drums', value: 'drums' },
]

const PERFORMANCES = [
  {
    id: 1,
    img: 'https://media.istockphoto.com/id/1806011581/photo/overjoyed-happy-young-people-dancing-jumping-and-singing-during-concert-of-favorite-group.jpg?s=612x612&w=0&k=20&c=cMFdhX403-yKneupEN-VWSfFdy6UWf1H0zqo6QBChP4=',
    title: 'Jazz Night at Blue Note',
    date: 'Dec 15, 2025',
    location: 'New York, NY',
    description:
      'Looking for talented musicians for an intimate jazz evening. Smooth jazz standards and som original compositions. All instruments welcome, especially saxophone and double bass. Join us for a night of soulful music and great vibes!',
    needs: ['Saxophonist', 'Double Bassist', 'Pianist'],
    compensation: '$200 - $300 per musician',
  },
  {
    id: 2,
    img: 'https://thumbs.dreamstime.com/b/rock-concert-large-group-happy-people-enjoying-clapping-raised-up-hands-blue-lights-stage-new-year-celebration-46521228.jpg',
    title: 'Rock Concert Extravaganza',
    date: 'Jan 20, 2026',
    location: 'Los Angeles, CA',
    description:
      'High-energy rock concert looking for guitarists, drummers, and vocalists. We want to create an unforgettable night of classic and modern rock hits. If you have a passion for rock music and want to be part of an epic show, let’s connect!',
    needs: ['Lead Guitarist', 'Drummer', 'Vocalist'],
    compensation: '$400 - $500 per musician',
  },
]

const Filter = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [state, setState] = useState('')
  const [instrument, setInstrument] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')

  return (
    <Box>
      <TextField
        label="Search Performances"
        placeholder="Keyword, genre, or venue..."
        variant="outlined"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <Select
        label="State"
        value={state}
        options={STATES}
        onChange={setState}
      />
      <Select
        label="Instrument"
        value={instrument}
        options={INSTRUMENTS}
        onChange={setInstrument}
      />
      <DatePicker label="From Date" value={fromDate} onChange={setFromDate} />
      <DatePicker label="To Date" value={toDate} onChange={setToDate} />
    </Box>
  )
}

export const Featured = () => {
  return (
    <Box>
      <Typography variant="h4">Featured Performances</Typography>
      <Typography>
        Discover opportunities to collaborate with talented musicians across the
        United States
      </Typography>
      <Filter />
      <Box display="flex" flexWrap="wrap" gap={2} marginTop={2}>
        {PERFORMANCES.map((performance) => (
          <Card key={performance.id} {...performance} />
        ))}
      </Box>
    </Box>
  )
}
