import { useEffect } from 'react'
import HeroSection from '../components/PrincipalImage'
import CardGallery from '../components/CardGallery'
import { useUser } from '../components/UserContext';


export default function Home() {
  const { role: userRole } = useUser();

  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/healthcheck`)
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
  console.log("userRole", userRole);
  return (
    <div>
      <HeroSection />
      {(userRole==="MEMBER") && <CardGallery />}
    </div>
  );
}