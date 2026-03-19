/*
FIX: render hevo.glb – chắc chắn nhìn thấy
*/

import { useGLTF } from '@react-three/drei'

export function ModelMD(props: any) {
  const { scene } = useGLTF('/models/hevo.glb')

  if (!scene) return null

  return (
    <group {...props}>
      <primitive object={scene} scale={2} position={[0, -1, 0]} rotation={[0, 0, 0]} />
    </group>
  )
}

useGLTF.preload('/models/hevo.glb')
