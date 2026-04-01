import './App.css'
import Header from './components/Header'
import Container from './components/Container'
import Footer from './components/Footer'
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#e4bd94 ',   // your custom color
    },
    secondary: {
      main: '#4caf50',
    },
    text: {
      primary: '#000000',  // main text
      secondary: '#555555' // secondary text
    }
  },
});

function App() {

  return (
    <ThemeProvider theme={theme}>
    <div class="app">
    <header>
        <Header />
    </header>
    <main>
        <Container />
    </main>
    <footer>
        <Footer />
    </footer>
    </div>
    </ThemeProvider>
  )
}

export default App
