import { Navbar } from './components/Navbar';
import { ShirtCanvas } from './components/canvas/ShirtCanvas';
import { LeftPanel } from './components/panels/LeftPanel';
import { RightPanel } from './components/panels/RightPanel';
import { CartDrawer } from './components/ui/CartDrawer';

function App() {
  return (
    <div className="flex flex-col h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 overflow-hidden">
      <Navbar /> 
      
      {/* LAYOUT PRINCIPAL */}
      <div className="flex-1 flex flex-col md:flex-row pt-20 h-full overflow-hidden">
        
        {/* IZQUIERDA: Inventario */}
        <LeftPanel />

        {/* CENTRO: 3D */}
        <main className="w-full md:w-[60%] relative bg-[var(--bg-primary)] flex flex-col">
           <div className="flex-1 relative">
             <ShirtCanvas />
           </div>
           
           <footer className="h-10 border-t border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-center justify-center text-[9px] uppercase tracking-widest text-[var(--text-secondary)]">
              Desarrollado por <a href="https://www.thisiswillowtree.com" target="_blank" className="ml-1 font-bold hover:text-primary">WillowTreeMedia</a>
           </footer>
        </main>

        {/* DERECHA: Personalización */}
        <RightPanel />
      </div>

      {/* OVERLAY */}
      <CartDrawer />
    </div>
  );
}

export default App;