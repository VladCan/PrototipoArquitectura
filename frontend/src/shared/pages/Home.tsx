import React, { useEffect } from 'react'
import HeroSection from '../components/PrincipalImage'
import CardGallery from '../components/CardGallery'
export default function Home() {
  useEffect(() => {
    fetch('http://localhost:3000/auth/healthcheck')
      .then(response => {
        if (!response.ok) {
          throw new Error('Error en la respuesta del servidor')
        }
        return response.text() // o .json() si esperas JSON
      })
      .then(data => {
        console.log('Healthcheck OK:', data)
      })
      .catch(error => {
        console.error('Error llamando a healthcheck:', error)
      })
  }, [])
  return (
    <div>
      <HeroSection />
      <CardGallery />
    </div>
  )
}
