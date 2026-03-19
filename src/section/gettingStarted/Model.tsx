/*
FIX: render hevo.glb – chắc chắn nhìn thấy
*/

import { useGLTF } from '@react-three/drei'

export function Model(props: any) {
  const { scene } = useGLTF('/models/hevo.glb')

  if (!scene) {
    console.warn('Model: Scene not loaded')
    return null
  }

  console.log('Model: Scene loaded successfully')

  return (
    <group {...props}>
      <primitive object={scene} scale={3.25} position={[0, -1, 0]} rotation={[0, 0, 0]} />
    </group>
  )
}

useGLTF.preload('/models/hevo.glb')
