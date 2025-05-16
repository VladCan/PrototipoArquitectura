import React from 'react'
import { useNavigate } from 'react-router-dom'

const cards = [
  {
    title: 'Reserva de espacios',
    desc:  'Reserva espacios de distintos tipos para el desarrollo de sus actividades preferidas',
    img:   '/images/homepage/reserva.jpg',
    path:  '/reservas',
  },
  {
    title: 'Academias deportivas',
    desc:  'Inscríbete a academias con espacios de último nivel en modalidades formativas y competitivas',
    img:   '/images/homepage/academias.jpg',
    path:  '/academias',
  },
  {
    title: 'Eventos',
    desc:  'Consigue tu entrada a los festivales, conciertos y charlas que organiza el club.',
    img:   '/images/homepage/eventos.jpg',
    path:  '/eventos',
  },
  {
    title: 'Noticias',
    desc:  'Conoce las principales novedades que llegan a Club Bedrock.',
    img:   '/images/homepage/noticias.jpg',
    path:  '/noticias',
  },
  {
    title: 'Calendario',
    desc:  'Entérate de tus próximas actividades y las del club.',
    img:   '/images/homepage/calendario.jpg',
    path:  '/calendario',
  },
]

export default function CardGallery() {
  const navigate = useNavigate()

  return (
    <section className="card-gallery">
    {cards.map(({ title, desc, img, path }) => {
      const isEvento = path === '/eventos'
      return (
        <div
          key={title}
          onClick={() => navigate(path)}
          className={`card ${isEvento ? 'eventos' : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        >
          <div className="card-content">
            <h2>{title}</h2>
            <p>{desc}</p>
            <button className="btn-brand">ⓘ Ver más</button>
          </div>
        </div>
      )
    })}
  </section>
  )
}
