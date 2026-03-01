import { createRoot } from 'react-dom/client'
import './index.css'
import Context from './components/Context.jsx'
import Routers from './components/RouterComponents/Routers.jsx'
import SongContext from './components/SongContext.jsx'

createRoot(document.getElementById('root')).render(
  <SongContext>
    <Context>
       <Routers/>
    </Context>
  </SongContext>
)
