import './Navbar.scss'
import { useEffect, useState } from 'react'
import { GitHub, Linkedin, Mail, Menu, X } from 'react-feather'
import Logo from '../assets/images/logo.png'
import Resume from '../assets/Fatima_Khan_Resume.pdf'

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fatimakay/', Icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/fatimakay', Icon: GitHub },
  { label: 'Email', href: 'mailto:fatima.k215@gmail.com', Icon: Mail },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(null)

  // Highlight the link of the section currently on screen.
  useEffect(() => {
    const observers = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)
      .map((el) => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActiveSection(el.id)
          },
          { threshold: 0.4 }
        )
        observer.observe(el)
        return observer
      })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar-top">
      <nav className="navbar-inner" aria-label="Main">
        <a className="navbar-logo" href="#homepage" onClick={closeMenu}>
          <img src={Logo} alt="Fatima Khan, back to top" />
        </a>

        <button
          type="button"
          className="navbar-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div id="navbar-menu" className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <ul className="navbar-links">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={activeSection === id ? 'active' : undefined}
                  aria-current={activeSection === id ? 'true' : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a className="navbar-resume" href={Resume} target="_blank" rel="noreferrer">
                Resume
              </a>
            </li>
          </ul>

          <ul className="navbar-social">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
