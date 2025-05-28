import { useEffect } from 'react'
import HeroSection from '../components/PrincipalImage'
import CardGallery from '../components/CardGallery'
import { useUser } from '../context/UserContext';


export default function Home() {
  const { account } = useUser();
  const userRole = account?.role || null;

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
  console.log("userRole", userRole);
  return (
    <div>
      <HeroSection />
      {(userRole==="MEMBER") && <CardGallery />}
    </div>
  );
}