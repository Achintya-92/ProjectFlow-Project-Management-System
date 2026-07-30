import "./index.css";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {UserProvider} from "./user/userContext";
createRoot(document.getElementById('root')).render(
     <UserProvider>
       <App />
     </UserProvider>
);
