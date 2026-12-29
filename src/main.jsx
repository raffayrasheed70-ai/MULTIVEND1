import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/app.css'
import {Store} from './context/Store'
import App from './App'
createRoot(document.getElementById('root')).render(<BrowserRouter><Store><App/></Store></BrowserRouter>)
