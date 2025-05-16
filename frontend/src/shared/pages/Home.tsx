import React, { useEffect, useState } from 'react';
import HeroSection from '../components/PrincipalImage';
import CardGallery from '../components/CardGallery';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check de login (puedes mejorar esto con validación de token si quieres)
    const accountStr = localStorage.getItem("account");
    if (accountStr) {
      setIsLoggedIn(true);
    }

    // Healthcheck (opcional, lo dejas si te sirve)
    fetch('http://localhost:3000/auth/healthcheck')
      .then(response => {
        if (!response.ok) throw new Error('Error en la respuesta del servidor');
        return response.text();
      })
      .then(data => {
        console.log('Healthcheck OK:', data);
      })
      .catch(error => {
        console.error('Error llamando a healthcheck:', error);
      });
  }, []);

  return (
    <div>
      <HeroSection />
      {isLoggedIn && <CardGallery />}
    </div>
  );
}
