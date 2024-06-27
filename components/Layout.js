import Link from 'next/link'
import Image from 'next/image'


export default function Layout({ children }) {
  console.log({children})
  return (
    <div className="layout">
      <header>
        <Link href="/">
          <Image
            src="/beachLogo.png"
            width="100" 
            height="100"
          />
        </Link>
        <ul class="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/rooms">Rooms</a></li>
        </ul>
      </header>

      <div className="page-content">
        { children }
      </div>

      <footer>
        <p>Copyright &copy; 2024 BEACHRESORT</p>
      </footer>
    </div>
  )
}