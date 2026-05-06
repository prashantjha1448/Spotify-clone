
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from "react-redux"
import Store from './app/store.jsx'
import { RouterProvider } from 'react-router-dom'
import { router } from './Routes/AppRouters.jsx'

createRoot(document.getElementById('root')).render(
  
    <Provider store={Store}>
        <RouterProvider router={router}/>
        
    </Provider>
  
)
