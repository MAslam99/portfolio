import { createRoot } from 'react-dom/client'
import './index.css'
import Board from './Board'

createRoot(document.getElementById('root')!).render(
  <div id="board">
    <Board />
  </div>,
)
