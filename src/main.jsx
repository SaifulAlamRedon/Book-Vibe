import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './routes/Route'
import BookProvider from './context/BookContext'
import { ToastContainer } from 'react-toastify'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BookProvider>
      <RouterProvider router={router} />
     <ToastContainer />
    </BookProvider>
  </StrictMode>,
)
