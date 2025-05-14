import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ui/theme-provider';
import Navbar from './shared/components/NavBar';
import Footer from './shared/components/Footer';

import Home from './shared/pages/Home';
import Reservas from './modules/member/reservation/pages/Reservas';
import NuevaReserva from "./modules/member/reservation/pages/NuevaReserva";
import Academias from './modules/member/academy/pages/Academias';
import Eventos from './modules/member/events/pages/Eventos';
import Noticias from './modules/member/news/pages/news';
import Calendario from './modules/member/calendary/pages/Calendario';
import Login from './shared/pages/Login';
import Register from './shared/pages/Register';
import DetalleEvento from './modules/member/events/pages/DetalleEvento';
import InscripcionEvento from './modules/member/events/pages/InscripcionEvento';
import PagoInscripcionEvento from './modules/member/events/pages/PagoInscripcionEvento';
import DashboardEvent from './modules/employee/event/pages/dashboard';
import NuevoEvento from './modules/employee/event/pages/nuevoEvento';
import EventosEvent from './modules/employee/event/pages/eventos';
import RequestsPage from './modules/employee/membership/pages/requests';
import FamiliesPage from './modules/employee/membership/pages/families';
import RequestDetailPage from './modules/employee/membership/pages/requestDetail';
import SuspensionFormPage from './modules/employee/membership-suspension/pages/form';
import SuspensionIndex from './modules/employee/membership-suspension/pages/index';
import { Input } from './components/ui/input';

export default function App() {
  // TODO: (para todos los de frontend)
  // - Al final, agregar state navigation o local/session storage para tener flujos
  //   de usuario más seguros (esto hará que no se tenga que hacer tantas validaciones)
  // => Temporalmente: solo datos en el path de la URL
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
              {/*<Route path="/academias" element={<Academias />} />*/}
              <Route path="/eventos" element={<Eventos />} />
              <Route path="/eventos/detalle/:id" element={<DetalleEvento />} />
              <Route path="/eventos/inscripcion/:id" element={<InscripcionEvento />} />
              <Route path="/eventos/pago/:id" element={<PagoInscripcionEvento />} />
              <Route path="/noticias" element={<Noticias />} />
              <Route path="/calendario" element={<Calendario />} />
              <Route path="/employee-event/dashboard" element={<DashboardEvent />} />
              <Route path="/employee-event/nuevo-evento" element={<NuevoEvento />} />
              <Route path="/employee-event/eventos" element={<EventosEvent />} />
              <Route path="/employee-membership/solicitud" element={<RequestsPage />} />
              <Route path="/employee-membership/familiares" element={<FamiliesPage />} />
              <Route path="/employee-membership/detalles" element={<RequestDetailPage />} />
              <Route path="/employee-membership/form" element={<SuspensionFormPage />} />
              <Route path="/employee-membership/indice" element={<SuspensionIndex />} />
            </Routes>
          </main>

          {/* 4) Footer SIEMPRE al fondo */}
          <Footer />
        </Router>
        <form action="http://localhost:3000/files/upload" method="POST" encType="multipart/form-data">
          <label htmlFor="file">Selecciona un archivo:</label>
          <Input type="file" name="file" id="file" required/>
          <button type="submit">Subir archivo</button>
        </form>
      </div>
    </ThemeProvider>
  );
}
/*
<form action="http://localhost:3000/files/upload" method="POST" encType="multipart/form-data">
          <label htmlFor="file">Selecciona un archivo:</label>
          <Input type="file" name="file" id="file" required/>
          <button type="submit">Subir archivo</button>
        </form>
*/
