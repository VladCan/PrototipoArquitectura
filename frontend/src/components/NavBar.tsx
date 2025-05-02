import React from 'react'
import { Link } from 'react-router-dom'
import { ModeToggle } from './ui/mode-toggle'

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">Club Bedrock</Link>
      <ul>
        <li><Link to="/reservas">Reservas</Link></li>
        <li><Link to="/academias">Academias</Link></li>
        <li><Link to="/eventos">Eventos</Link></li>
        <li><Link to="/noticias">Noticias</Link></li>
        <li><Link to="/calendario">Calendario</Link></li>
      </ul>
      <ModeToggle />
    </nav>
  )
}