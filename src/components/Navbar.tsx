import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../hooks/useTheme';
import { useStore } from '../store'; // <--- IMPORTANTE: Conectar el Store

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { toggleCart, cart } = useStore(); // Traemos la acción y el estado

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/90 dark:bg-white/90 backdrop-blur-xl border-b border-white/10 dark:border-black/10 transition-colors duration-300 h-24">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        
        {/* Logo Impactante */}
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.location.reload()}>
          <img 
            src="/icono.svg" 
            className="h-14 w-14 object-contain group-hover:scale-110 transition-transform duration-500" 
            alt="Logo Doble Piensa" 
          />
          <div className="flex flex-col">
            <span className="text-white dark:text-black font-black tracking-tighter text-3xl uppercase leading-none">
              Doble <span className="text-primary italic">Piensa</span>
            </span>
            {/* Slogan eliminado */}
          </div>
        </div>

        {/* Controles de Sistema */}
        <div className="flex items-center gap-6">
          {/* Botón de Tema */}
          <button 
            onClick={toggleTheme} 
            className="w-10 h-10 rounded-full bg-white/10 dark:bg-black/5 flex items-center justify-center hover:bg-primary hover:text-black transition-all text-gray-400 dark:text-gray-600"
          >
            <FontAwesomeIcon icon={theme === 'dark' ? faSun : faMoon} />
          </button>

          {/* Carrito Funcional */}
          <button 
            onClick={toggleCart} 
            className="relative w-10 h-10 flex items-center justify-center text-gray-400 dark:text-gray-600 hover:text-primary transition-colors"
          >
            <FontAwesomeIcon icon={faShoppingCart} className="text-2xl" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-black text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full shadow-lg shadow-primary/20 animate-bounce">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};