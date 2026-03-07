import { Box } from '../atoms/Box'
import { Button } from '../atoms/Button'
import { Typography } from '../atoms/Typography'

export const Banner = () => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      gap={2}
      p={4}
    >
      <Typography variant="h2" fontWeight="bold">
        Connect Musicians Across the US
      </Typography>
      <Typography variant="h6">
        The premier marketplace for performers and musicians. Find talented
        collaborators for your performance or discover exciting gigs in your
        area.
      </Typography>
      <Button variant="contained" color="primary">
        Get Started Free
      </Button>
    </Box>
  )
}
