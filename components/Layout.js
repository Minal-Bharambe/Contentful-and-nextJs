import Link from 'next/link'
import Image from 'next/image'

const currentYear = new Date().getFullYear();

export default function Layout({ children }) {
  console.log({children})
  return (
    <div className="layout">
      <header>
        <Link href="/">
          <a>
            <Image
              src="/beachLogo.png"
              width="100" 
              height="100"
              />
          </a>
        </Link>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/rooms">Rooms</a></li>
        </ul>
      </header>

      <div className="page-content">
        { children }
      </div>

      <footer>
        <p>Copyright &copy; {currentYear} BEACHRESORT</p>
      </footer>
    </div>
  )
}