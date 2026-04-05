import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Counter } from './Counter'
import UseStateDemo from './UseStateDemo'
import SharingStateValue from './SharingStateValue'
import ProductCart from './ProductCart'
import { CounterwithReducer } from './CounterwithReducer'
import UseReducerDemo from './UseReducerDemo'
import ShoppingCart from './ShoppingCartwithReducer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>State Management in React</h1>
      
      <ShoppingCart />
      <UseReducerDemo />
      <CounterwithReducer />
      <ProductCart />
      
      <Counter />
      <UseStateDemo />
      <SharingStateValue />




    </div>






    /* <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </> */
  )
}

export default App
