import React from 'react'

export default function PrincipalImage() {
  // ruta relativa dentro de public/images/
  const imageUrl = '/images/homepage/foto.jpg'

  return (
    <section className="photo">
      <div className="overlay">
        <p>Bienvenido a</p>
        <h1>Club Bedrock</h1>
        <p>&quot;Un lugar para tu hogar&quot;</p>
      </div>
    </section>
  )
}
