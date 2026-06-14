import { useGLTF, Decal, useTexture, Center } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import { useStore } from '../../store';
import * as THREE from 'three';

export const ProductModel = () => {
  const { color, logoDecal, activeProduct, variant, decalScale, logoPos } = useStore();
  
  const getFileName = () => {
    if (activeProduct === 'shirt') return variant === 'woman' ? 'shirt_woman' : 'shirt_male';
    if (activeProduct === 'hoodie') return variant === 'woman' ? 'hoodieFemale' : 'hoodieMale';
    if (activeProduct === 'long_sleeve') return variant === 'woman' ? 'shirt_female_long' : 'shirt_male_long';
    if (activeProduct === 'bag') return 'bolsa';
    if (activeProduct === 'hardcover') return 'hardCover';
    return activeProduct;
  };

  const fileName = getFileName();
  const { nodes, materials } = useGLTF(`/models/${fileName}.glb`) as any;
  const logoTexture = useTexture(logoDecal);

  const MODEL_SETTINGS: any = {
    shirt_male:   { scale: 0.85, decalBase: [0, 0.04, 0.15], rotation: [0, 0, 0] }, 
    shirt_woman:  { scale: 0.62, decalBase: [0, 0.04, 0.15], rotation: [0, 0, 0] },
    shirt_male_long:   { scale: 0.85, decalBase: [0, 0.04, 0.15], rotation: [0, 0, 0] }, 
    shirt_female_long: { scale: 0.62, decalBase: [0, 0.04, 0.15], rotation: [0, 0, 0] },
    hoodieMale:   { scale: 0.6, decalBase: [0, 0.08, 0.15], rotation: [0, 0, 0] }, 
    hoodieFemale: { scale: 0.6, decalBase: [0, 0.08, 0.15], rotation: [0, 0, 0] },
    cap:    { scale: 1.1, decalBase: [0, 0.14, 0.15], rotation: [-0.4, 0, 0] }, 
    mug:    { scale: 0.6, decalBase: [0, -0.1, 0.35], rotation: [0, 0, 0] }, 
    bottle: { scale: 0.85, decalBase: [0, 0.15, 0.12], rotation: [0, 0, 0] },
    bag: { scale: 1.0, decalBase: [0, -0.05, 0.2], rotation: [0, 0, 0] },
    hardcover: { scale: 1.3, decalBase: [0, 0, 0.15], rotation: [0, 0, 0] }
  };

  const settings = MODEL_SETTINGS[fileName] || MODEL_SETTINGS.shirt_male;

  const meshName = Object.keys(nodes).find((key) => nodes[key].type === 'Mesh') || Object.keys(nodes)[0];
  const targetGeometry = nodes[meshName]?.geometry;
  const materialName = Object.keys(materials)[0];
  const targetMaterial = materials[materialName] as THREE.MeshStandardMaterial;

  useFrame((_, delta) => {
    if (targetMaterial) {
      targetMaterial.metalness = 0.1;
      targetMaterial.roughness = 0.6;
      easing.dampC(targetMaterial.color, new THREE.Color(color), 0.25, delta);
    }
  });

  if (!targetGeometry) return null;

  return (
    <group scale={settings.scale}> 
      <Center>
        <mesh 
          geometry={targetGeometry} 
          material={targetMaterial} 
          dispose={null}
        >
          <Decal 
            position={[
              settings.decalBase[0] + logoPos[0], 
              settings.decalBase[1] + logoPos[1], 
              settings.decalBase[2]
            ]} 
            rotation={settings.rotation} 
            scale={decalScale} 
            map={logoTexture}
            map-anisotropy={16}
            {...({ 
              polygonOffset: true, 
              polygonOffsetFactor: -10,
              depthTest: true,
              depthWrite: false 
            } as any)}
          />
        </mesh>
      </Center>
    </group>
  );
};

useGLTF.preload('/models/shirt_male.glb');
useGLTF.preload('/models/shirt_woman.glb');
useGLTF.preload('/models/shirt_male_long.glb');
useGLTF.preload('/models/shirt_female_long.glb');
useGLTF.preload('/models/hoodieMale.glb');
useGLTF.preload('/models/hoodieFemale.glb');
useGLTF.preload('/models/cap.glb');
useGLTF.preload('/models/mug.glb');
useGLTF.preload('/models/bottle.glb');
useGLTF.preload('/models/bolsa.glb');
useGLTF.preload('/models/hardCover.glb');