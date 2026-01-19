import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import { ScrollControls, Scroll } from '@react-three/drei'
import { Experience } from './components/Experience'
import { Interface } from './components/Interface'
import { LoadingScreen } from './components/LoadingScreen'
import { Cursor } from './components/Cursor'

function App() {
  const [started, setStarted] = useState(false)

  return (
    <>
      <LoadingScreen started={started} setStarted={setStarted} />
      <Cursor />

      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, toneMappingExposure: 1.5 }}
      >
        <Suspense fallback={null}>
          <ScrollControls pages={5} damping={0.1}>
            <Experience />
            <Scroll html style={{ width: '100%', height: '100%' }}>
              <Interface />
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
    </>
  )
}

export default App
