/*
FIX: render hevo.glb – chắc chắn nhìn thấy
*/

import { useGLTF } from '@react-three/drei'

export function ModelXS2(props: any) {
  const { scene } = useGLTF('/models/hevo.glb')

  if (!scene) return null

  return (
    <group {...props}>
      <primitive object={scene} scale={2.3} position={[0, -0.03, 0]} rotation={[0, 0, 0]} />
    </group>
  )
}

useGLTF.preload('/models/hevo.glb')
