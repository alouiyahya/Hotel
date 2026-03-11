import './App.css'
import Form from './components/Form'
import { Route ,Routes} from 'react-router-dom'
import Home from './components/Home'
import Services from './Services'
import Menu from './components/Menu'
import Comments from './components/Comments'

function App() {
  return (
    <> 
      <Menu />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/Form' element={<Form />} />
        <Route path='/Services' element={<Services />} />
        <Route path='/Comments' element={<Comments />} />
      </Routes>
    </>
  )
}

export default App
