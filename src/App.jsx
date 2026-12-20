import Accueil from './page/Accueil';
import Catalogue from './page/Catalogue';
import Contact from './page/Contact';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import DetailsProduit from './page/DetailsProduit';
import Formulaire from './formulaire/Formulaire';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-[#0F172A] text-white px-8 py-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <a href="#" className="text-[#10B981] font-bold text-lg tracking-tight">
               MonApp
            </a>
          <div className="flex items-center gap-6 text-xl text-slate-300 ">
              <Link to="/" className='hover:text-[#10B981]'>Accueil</Link>
              <Link to="/catalogue" className='hover:text-[#10B981]'>Catalogue</Link>
              <Link to="/contact" className='hover:text-[#10B981]'>Contact</Link>
          </div>
          </div>
        </nav>
        <main className='w-full max-w-5xl mx-auto px-3 py-10'>
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/catalogue/:id" element={<DetailsProduit />} />
            <Route path="/nouvel-article" element={<Formulaire />} /> 
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}


