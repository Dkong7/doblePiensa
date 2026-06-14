import { useState } from 'react';
import { useStore } from '../../store';
import { products } from '../../data/constants';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowsAlt } from '@fortawesome/free-solid-svg-icons';

export const RightPanel = () => {
  const { 
    color, setColor, activeProduct, decalScale, setDecalScale, 
    logoPos, setLogoPos, addToCart, toggleCart, cart, variant 
  } = useStore();
  
  const [selectedSize, setSelectedSize] = useState('M');
  const currentProductData = products.find(p => p.id === activeProduct);

  const handleAddToCart = () => {
    addToCart({
      id: Math.random().toString(36).substr(2, 9),
      product: activeProduct,
      variant: variant, // Incluimos si es hombre/mujer
      color: color,
      decal: 'Custom',
      size: selectedSize,
      price: currentProductData ? currentProductData.price : 0
    });
  };

  return (
    <aside className="w-full md:w-[20%] bg-[var(--bg-secondary)] border-l border-[var(--border-color)] flex flex-col z-20 p-5 overflow-y-auto">
      
      {/* COLOR PICKER */}
      <div className="mb-6">
        <h3 className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-3">Color Material</h3>
        <div className="flex flex-wrap gap-2">
         {['#80fa63', '#ffffff', '#1a1a1a', '#ff4d4d', '#3b82f6', '#facc15'].map(c => (
           <button key={c} onClick={() => setColor(c)} style={{backgroundColor: c}} className="w-6 h-6 rounded-full border border-gray-300 shadow-sm hover:scale-110 transition-transform" />
         ))}
        </div>
      </div>

      {/* TRANSFORMACIONES */}
      <div className="mb-6 space-y-4 bg-[var(--bg-primary)] p-3 rounded-lg border border-[var(--border-color)]">
         <h3 className="text-[10px] font-black uppercase tracking-widest opacity-50 flex items-center gap-2"><FontAwesomeIcon icon={faArrowsAlt}/> Ajustar</h3>
         
         <div className="space-y-1">
            <div className="flex justify-between text-[9px] font-bold uppercase opacity-60"><span>Escala</span></div>
            <input type="range" min="0.05" max="0.6" step="0.01" value={decalScale} onChange={(e) => setDecalScale(parseFloat(e.target.value))} className="w-full" />
         </div>
         <div className="space-y-1">
            <div className="flex justify-between text-[9px] font-bold uppercase opacity-60"><span>Horizontal</span></div>
            <input type="range" min="-0.2" max="0.2" step="0.01" value={logoPos[0]} onChange={(e) => setLogoPos([parseFloat(e.target.value), logoPos[1]])} className="w-full" />
         </div>
         <div className="space-y-1">
            <div className="flex justify-between text-[9px] font-bold uppercase opacity-60"><span>Vertical</span></div>
            <input type="range" min="-0.3" max="0.3" step="0.01" value={logoPos[1]} onChange={(e) => setLogoPos([logoPos[0], parseFloat(e.target.value)])} className="w-full" />
         </div>
      </div>

      {/* FOOTER ACCIONES */}
      <div className="mt-auto pt-4 border-t border-[var(--border-color)]">
         <div className="flex justify-between items-center mb-2">
           <span className="text-xs font-bold">Total:</span>
           <span className="text-xl font-black text-primary">${currentProductData?.price}</span>
         </div>
         <div className="flex gap-2 mb-3">
            <select className="bg-[var(--bg-primary)] text-xs font-bold px-2 rounded border border-[var(--border-color)] h-10" value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
              <option>S</option><option>M</option><option>L</option><option>XL</option>
            </select>
            <button onClick={handleAddToCart} className="flex-1 bg-primary text-black h-10 font-black uppercase text-xs tracking-widest hover:brightness-110 transition-all rounded shadow-lg shadow-primary/20">
              Añadir
            </button>
         </div>
         <button onClick={toggleCart} className="w-full border border-[var(--border-color)] text-[10px] font-bold uppercase py-2 hover:bg-[var(--bg-primary)]">
           Ver Carrito ({cart.length})
         </button>
      </div>
    </aside>
  );
};