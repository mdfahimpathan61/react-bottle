
import { Suspense } from 'react'
import './App.css'
import Bottles from './component/bottles/Bottles'

function App() {

  const bottlesPromise = fetch('bottles.json').then(res => res.json())
  

  return (
    <>
      <Suspense fallback={<h2>Bottles are loading!!.............</h2>}>
              <Bottles bottlesPromise = {bottlesPromise}></Bottles>
      </Suspense>
    
    </>
  )
}

export default App
