import '../styles/globals.css'
import Layout from '../components/Layout'
import '../styles/scss/service.module.scss'

function MyApp({ Component, pageProps }) {
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  )
}

export default MyApp
