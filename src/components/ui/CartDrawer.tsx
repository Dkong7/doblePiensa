import { useStore } from '../../store';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

export const CartDrawer = () => {
  const { cart, isCartOpen, toggleCart } = useStore();
  const checkoutUrl = `https://wa.me/573000000000?text=Pedido:${cart.map(i => `${i.product}(${i.variant || 'std'})`)}`;

  return (
    <div className={`fixed inset-y-0 right-0 w-80 bg-[#111] text-white z-50 transform transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'} shadow-2xl p-6 flex flex-col`}>
      <div className="flex justify-between items-center mb-6">
         <h2 className="text-xl font-black uppercase">Tu Carrito</h2>
         <button onClick={toggleCart}><FontAwesomeIcon icon={faTimes}/></button>
      </div>
      <div className="flex-1 overflow-y-auto space-y-3">
         {cart.map((item, i) => (
           <div key={i} className="bg-white/10 p-3 rounded flex justify-between items-center">
              <div>
                 <p className="text-xs font-bold uppercase">{item.product} <span className="text-[9px] opacity-50">({item.variant === 'woman' ? 'M' : 'H'})</span></p>
                 <p className="text-[10px] opacity-70">Talla: {item.size}</p>
              </div>
              <p className="font-bold text-primary">${item.price}</p>
           </div>
         ))}
      </div>
      <a href={checkoutUrl} target="_blank" className="bg-green-500 w-full py-3 mt-4 rounded font-bold uppercase text-xs text-center block hover:bg-green-600">
        <FontAwesomeIcon icon={faWhatsapp} className="mr-2"/> Ordenar
      </a>
    </div>
  );
};