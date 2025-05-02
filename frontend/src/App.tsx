<<<<<<< HEAD
//import { ThemeProvider } from "./components/ui/theme-provider";
//import { ModeToggle } from "./components/ui/mode-toggle";
import {LoginForm } from "./components/ui/login-form";
=======
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ui/theme-provider';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
>>>>>>> origin

import Home       from './pages/Home';
import Reservas   from './pages/Reservas';
import Academias  from './pages/Academias';
import Eventos    from './pages/Eventos';
import Noticias   from './pages/Noticias';
import Calendario from './pages/Calendario';

export default function App() {
  return (
<<<<<<< HEAD
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  )
}
export default App;
=======
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      {/* 1) contenedor flex-col ocupa toda la pantalla */}
      <div className="flex flex-col min-h-screen">
        {/* 2) Navbar arriba */}
        <Router>
          <Navbar />

          {/* 3) Main que crece */}
          <main className="flex-1">
            <Routes>
              <Route path="/"           element={<Home       />} />
              <Route path="/reservas"   element={<Reservas   />} />
              <Route path="/academias"  element={<Academias  />} />
              <Route path="/eventos"    element={<Eventos    />} />
              <Route path="/noticias"   element={<Noticias   />} />
              <Route path="/calendario" element={<Calendario />} />
            </Routes>
          </main>

          {/* 4) Footer SIEMPRE al fondo */}
          <Footer />
        </Router>
      </div>
    </ThemeProvider>
  );
}
>>>>>>> origin
