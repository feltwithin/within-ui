import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { Workbench } from './Workbench'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Workbench />
  </StrictMode>,
)
