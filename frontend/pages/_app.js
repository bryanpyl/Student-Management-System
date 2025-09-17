import { AuthProvider } from '../context/AuthContext'
import '../styles/globals.css'

// Main application component
function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  )
}

export default MyApp