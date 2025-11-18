import './App.css';
import Routers from './Components/Routers';
import { useMediaQuery } from '@chakra-ui/react'


function App() {


 
    const [isLargerThanHD, isDisplayingInBrowser] = useMediaQuery([
      '(min-width: 1920px)',
      '(display-mode: browser)',
    ])
  return (
    <>




        <Routers/>  
    </>
  );
}

export default App;
