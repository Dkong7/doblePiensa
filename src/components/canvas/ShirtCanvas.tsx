import { Canvas } from '@react-three/fiber';
import { Center, Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
import { ProductModel } from './ProductModel';
import { useStore } from '../../store';

export const ShirtCanvas = () => {
  const { activeProduct } = useStore();

  return (
    <Canvas
      shadows
      // CÁMARA MUCHO MÁS CERCA (Z=1.3) y FOV un poco más cerrado (25) para menos distorsión
      camera={{ position: [0, 0, 1.3], fov: 25 }} 
      gl={{ preserveDrawingBuffer: true, antialias: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.8} />
      <spotLight position={[5, 10, 5]} angle={0.5} penumbra={1} intensity={0.8} castShadow />
      <Environment preset="city" />
      
      <Suspense fallback={null}>
        <Center key={activeProduct}>
          <ProductModel />
        </Center>
      </Suspense>

      {/* Sombra de contacto ajustada para la nueva cercanía */}
      <ContactShadows position={[0, -0.4, 0]} opacity={0.5} scale={5} blur={2} far={1.2} />
      
      <OrbitControls 
        enablePan={false} 
        enableZoom={false} 
        minPolarAngle={Math.PI / 2} 
        maxPolarAngle={Math.PI / 2} 
      />
    </Canvas>
  );
};