import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ui/theme-provider';
import Navbar from './shared/components/NavBar';
import Footer from './shared/components/Footer';

import Home from './shared/pages/Home';
import Reservas from './modules/member/reservation/pages/Reservas';
import NuevaReserva from "./modules/member/reservation/pages/NuevaReserva";
import InfoEspacio from "./modules/member/reservation/pages/InfoEspacio";
import Academias from './modules/member/academy/pages/Academias';
import Eventos from './modules/member/events/pages/Eventos';
import Noticias from './modules/member/news/pages/news';
import Calendario from './modules/member/calendary/pages/Calendario';
import NuevoEspacio from './modules/employee/event/pages/crearEspacio';
import Login from './shared/pages/Login';
import Register from './shared/pages/Register';

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      {/* 1) contenedor flex-col ocupa toda la pantalla */}
      <div className="flex flex-col min-h-screen">
        {/* 2) Navbar arriba */}
        <Router>
          <Navbar />

          {/* 3) Main que crece */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/reservas" element={<Reservas />} />
              <Route path="/reservas/nueva" element={<NuevaReserva />} />
              <Route path="/reservas/detalles" element={<InfoEspacio />} />
              <Route path="/academias" element={<Academias />} />
              <Route path="/eventos" element={<Eventos />} />
              <Route path="/noticias" element={<Noticias />} />
              <Route path="/calendario" element={<Calendario />} />
              <Route path="/espacios/crear" element={<NuevoEspacio />} />
            </Routes>
          </main>

          {/* 4) Footer SIEMPRE al fondo */}
          <Footer />
        </Router>
      </div>
    </ThemeProvider>
  );
}
