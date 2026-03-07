// import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
// import FavoriteIcon from '@mui/icons-material/Favorite'
import MoreVertIcon from '@mui/icons-material/MoreVert'
// import ShareIcon from '@mui/icons-material/Share'
import { DialogActions, DialogContent, DialogTitle } from '@mui/material'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import MUICard from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import CardMedia from '@mui/material/CardMedia'
// import Collapse from '@mui/material/Collapse'
import { red } from '@mui/material/colors'
import IconButton from '@mui/material/IconButton'
// import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'

import { Button } from './Button'
import { useDialogContext } from '../../hooks/DialogContext'

type cardProps = {
  img: string
  title: string
  date: string
  location: string
  description: string
  needs: string[]
  compensation: string
}

export const Card = (props: cardProps) => {
  const { setContent } = useDialogContext()
  const viewDetails = () => {
    setContent(
      <>
        <DialogTitle>{props.title}</DialogTitle>
        <DialogContent>
          <Box>
            <Typography variant="subtitle1" color="text.secondary">
              Date & Time: {props.date}
            </Typography>
          </Box>
          <Box>
            <Typography variant="subtitle1" color="text.secondary">
              Location: {props.location}
            </Typography>
          </Box>
          <Box>
            <Typography variant="subtitle1" color="text.secondary">
              Venue: {props.location}
            </Typography>
          </Box>
          <Box>
            <Typography variant="subtitle1" color="text.secondary">
              Genre: {props.location}
            </Typography>
          </Box>
          <Box>
            <Typography variant="subtitle1" color="text.secondary">
              Payment: {props.compensation}
            </Typography>
          </Box>
          <Box>
            <Typography variant="subtitle1" color="text.secondary">
              Description
            </Typography>
            <Typography
              variant="body1"
              color="text.primary"
              sx={{ marginTop: 2 }}
            >
              {props.description}
            </Typography>
          </Box>
          <Box>
            <Typography variant="subtitle1" color="text.secondary">
              Instruments/Roles Needed
            </Typography>
            {props.needs.map((role) => (
              <Typography
                key={role}
                variant="body1"
                color="text.primary"
                sx={{ marginTop: 2 }}
              >
                - {role}
              </Typography>
            ))}
          </Box>
          <Box>
            <Typography variant="subtitle1" color="text.secondary">
              Posted by
            </Typography>
            <Typography
              variant="body1"
              color="text.primary"
              sx={{ marginTop: 2 }}
            >
              Billy Bob and tha gang
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button variant="contained" color="primary" fullWidth>
            Apply to This Performance
          </Button>
        </DialogActions>
      </>
    )
  }
  return (
    <MUICard sx={{ maxWidth: 345 }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
            R
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title={props.title}
        subheader={`${props.location} - ${props.date}`}
      />
      <CardMedia
        component="img"
        height="194"
        image={props.img}
        alt={props.title}
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {props.description}
        </Typography>
        <Box display="flex" marginTop={2}>
          Needs: &nbsp;
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {props.needs.join(', ')}
          </Typography>
        </Box>
        <Typography color="green">{props.compensation}</Typography>
      </CardContent>
      <CardActions disableSpacing>
        <Button
          variant="contained"
          color="secondary"
          fullWidth
          onClick={viewDetails}
        >
          View Details & Apply
        </Button>
        {/* <IconButton aria-label="add to favorites">
          <FavoriteIcon />
        </IconButton>
        <IconButton aria-label="share">
          <ShareIcon />
        </IconButton> */}
        {/* <ExpandMore
          expand={expanded}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show more"
        >
          <ExpandMoreIcon />
        </ExpandMore> */}
      </CardActions>
      {/* <Collapse in={true} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography sx={{ marginBottom: 2 }}>Method:</Typography>
          <Typography sx={{ marginBottom: 2 }}>
            Heat 1/2 cup of the broth in a pot until simmering, add saffron and
            set aside for 10 minutes.
          </Typography>
          <Typography sx={{ marginBottom: 2 }}>
            Heat oil in a (14- to 16-inch) paella pan or a large, deep skillet
            over medium-high heat. Add chicken, shrimp and chorizo, and cook,
            stirring occasionally until lightly browned, 6 to 8 minutes.
            Transfer shrimp to a large plate and set aside, leaving chicken and
            chorizo in the pan. Add pimentón, bay leaves, garlic, tomatoes,
            onion, salt and pepper, and cook, stirring often until thickened and
            fragrant, about 10 minutes. Add saffron broth and remaining 4 1/2
            cups chicken broth; bring to a boil.
          </Typography>
          <Typography sx={{ marginBottom: 2 }}>
            Add rice and stir very gently to distribute. Top with artichokes and
            peppers, and cook without stirring, until most of the liquid is
            absorbed, 15 to 18 minutes. Reduce heat to medium-low, add reserved
            shrimp and mussels, tucking them down into the rice, and cook again
            without stirring, until mussels have opened and rice is just tender,
            5 to 7 minutes more. (Discard any mussels that don&apos;t open.)
          </Typography>
          <Typography>
            Set aside off of the heat to let rest for 10 minutes, and then
            serve.
          </Typography>
        </CardContent>
      </Collapse> */}
    </MUICard>
  )
}
