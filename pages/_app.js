import '../styles/globals.css'
import { ThemeProvider } from '../utils/theme'
export default function App({ Component, pageProps }){ return (<ThemeProvider><Component {...pageProps} /></ThemeProvider>) }
