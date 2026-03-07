// @ts-expect-error its fine...
import MCIcon from '../../assets/MCIcon.png'
import { Box } from '../atoms/Box'
import { Button } from '../atoms/Button'
import { Typography } from '../atoms/Typography'
export const Toolbar = () => {
  return (
    <Box
      sx={{
        position: 'fixed',
        width: '100%',
        top: 0,
        left: 0,
        display: 'flex',
        justifyContent: 'space-between',
        bgcolor: 'white',
      }}
    >
      <Box display="flex" alignItems="center" gap={1}>
        <img
          height="40"
          src={MCIcon}
          className="Musician Connect Logo"
          alt="Musician Connect logo"
        />
        <Typography color="black" fontWeight="bold">
          MusicianConnect
        </Typography>
      </Box>
      <Box display="flex" alignItems="center" gap={1} p={1}>
        <Button variant="text" color="secondary">
          Home
        </Button>
        <Button variant="text" color="secondary">
          My Applications
        </Button>
        <Button variant="text" color="secondary">
          Profile
        </Button>
        <Button variant="contained" color="primary">
          Create Performance
        </Button>
      </Box>
    </Box>
  )
}
