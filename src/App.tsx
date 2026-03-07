import { Box } from './components/atoms/Box'
import { Banner } from './components/molecules/Banner'
import { Featured } from './components/molecules/Featured'
import { Toolbar } from './components/molecules/Toolbar'
import { DialogContextProvider } from './hooks/DialogContext'

export const App = () => (
  <DialogContextProvider>
    <Box width="100vw" minHeight="100vh">
      <Box m={2}>
        <Toolbar />
        <Banner />
        <Featured />
      </Box>
    </Box>
  </DialogContextProvider>
)
