import { useState } from 'react';
import { useStore } from '../../store';
import { products, designCategories } from '../../data/constants';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudUploadAlt, faChevronDown } from '@fortawesome/free-solid-svg-icons';

export const LeftPanel = () => {
  const { activeProduct, setActiveProduct, setLogoDecal, variant, setVariant } = useStore();
  const [openCategory, setOpenCategory] = useState<string | null>('Originals');

  return (
    <aside className="w-full md:w-[20%] bg-[var(--bg-secondary)] border-r border-[var(--border-color)] flex flex-col z-20 overflow-y-auto">
      <div className="p-5">
        
        {/* HEADER PRODUCTO + TOGGLE GENERO */}
        <div className="flex justify-between items-end mb-3">
           <h3 className="text-xs font-bold uppercase tracking-widest opacity-60">Producto Base</h3>
           
           {/* AQUÍ ESTÁ EL CAMBIO: Agregamos 'long_sleeve' al array */}
           {['shirt', 'hoodie', 'long_sleeve'].includes(activeProduct) && (
             <div className="flex bg-[var(--bg-primary)] p-1 rounded border border-[var(--border-color)]">
               <button 
                 onClick={() => setVariant('man')} 
                 className={`px-3 py-1 text-[9px] font-bold uppercase rounded transition-all ${variant === 'man' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-400'}`}
               >
                 Hombre
               </button>
               <button 
                 onClick={() => setVariant('woman')} 
                 className={`px-3 py-1 text-[9px] font-bold uppercase rounded transition-all ${variant === 'woman' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-400'}`}
               >
                 Mujer
               </button>
             </div>
           )}
        </div>

        {/* GRID PRODUCTOS */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {products.map(p => (
            <button 
              key={p.id} onClick={() => setActiveProduct(p.id)}
              className={`py-3 text-[10px] font-bold uppercase border rounded-lg transition-all ${activeProduct === p.id ? 'bg-primary text-black border-primary shadow-md' : 'border-[var(--border-color)] hover:border-primary bg-[var(--bg-primary)]'}`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* UPLOAD & CATEGORIAS */}
        <h3 className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-4">Diseños</h3>
        <label className="flex items-center justify-center gap-2 w-full p-3 border border-dashed border-[var(--border-color)] rounded-lg cursor-pointer hover:bg-primary/10 mb-4 bg-[var(--bg-primary)]">
           <FontAwesomeIcon icon={faCloudUploadAlt} className="text-gray-400" />
           <span className="text-[10px] font-bold uppercase">Subir Imagen</span>
           <input type="file" className="hidden" accept="image/*" onChange={(e) => {
              if(e.target.files?.[0]) {
                 const reader = new FileReader();
                 reader.onload = (ev) => setLogoDecal(ev.target?.result as string);
                 reader.readAsDataURL(e.target.files[0]);
              }
           }} />
        </label>

        <div className="space-y-1">
          {designCategories.map((cat) => (
            <div key={cat.name} className="border-b border-[var(--border-color)]">
              <button onClick={() => setOpenCategory(openCategory === cat.name ? null : cat.name)} className="w-full flex justify-between items-center py-3 px-2 hover:bg-[var(--bg-primary)]">
                <span className="text-[10px] font-bold uppercase">{cat.name}</span>
                <FontAwesomeIcon icon={faChevronDown} className={`text-[10px] ${openCategory === cat.name ? 'rotate-180' : ''} opacity-50`}/>
              </button>
              {openCategory === cat.name && (
                <div className="p-2 grid grid-cols-3 gap-2 bg-[var(--bg-primary)]">
                  {cat.icons.map((icon, idx) => (
                    <button key={idx} onClick={() => setLogoDecal(icon)} className="border border-transparent hover:border-primary rounded p-1"><img src={icon} className="w-full" /></button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};