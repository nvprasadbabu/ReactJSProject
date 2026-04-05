import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Welcome from './Welcome'
import {Button} from './Button'
import {WithJSX, WithoutJSX} from './JsxNonJsx'
import { Profile } from './Profile'
import { PropsExample, PropsDefaultValue, PropsDestructure, 
        PropsWithSpreadOperator, PropsWithRestOperator, PropsJSXasChildren } from './PropsExample'
import ListsAndKeys from './ListsAndKeys'
import ListsWithIndexes from './ListsWithIndexes'
import Stylings from './Stylings'
import StylingsModuleCSS from './StylingsModuleCSS'
import EventHandling from './EventHandling'
import EventHandlingAsProps from './EventHandlingAsProps'

function App() {
  const [count, setCount] = useState(0)

  return (

    <div>
      <EventHandlingAsProps />
      <EventHandling />

      <StylingsModuleCSS />
      <Stylings />
      <ListsWithIndexes />
      <ListsAndKeys />
      <WithJSX />
      <WithoutJSX />
      <Welcome />
      <Button />
      <Profile />
      <p>--------------------------</p>
      <Welcome name="Prasad" age={30} />
      <Welcome name="Anu" age={25} />
      <Welcome name="Lilly" age={10} />
      <p>------------ Props Patterns --------------</p>
      <PropsExample 
        title="iPhone 13 Pro" 
        price={999} 
        inStock={true} 
        categories={["Electronics", "Mobile Phones"]} 
      />
      <PropsDestructure 
        title="Samsung Galaxy S21" 
        price={799} 
        inStock={false} 
        categories={["Electronics", "Mobile Phones"]} 
      />

      <PropsDefaultValue />
      <PropsDefaultValue 
        title="iPad Pro" 
        price={1299} 
       
      />
      <PropsDefaultValue 
        title="MacBook Pro"
      />

      <PropsDefaultValue 
        title="Google Pixel" 
        price={799} 
        inStock={false} 
        categories={["Electronics", "Mobile Phones"]} 
      />

      <PropsWithSpreadOperator 
        title="Sony WH-1000XM4" 
        price={349} 
        inStock={true} 
        categories={["Electronics", "Headphones"]} 
      />

      <PropsWithRestOperator 
        title="Dell XPS 13" 
        price={999} 
        inStock={true} 
        categories={["Electronics", "Laptops"]} 
      />

      <PropsJSXasChildren title="Passing JSX as Children">
        <p>This is a child element passed as JSX to the PropsJSXasChildren component.</p>
        <p>We can render this JSX in the component using props.children.</p>
      </PropsJSXasChildren>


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
      <h1>Vite + React <br/> Hellow World</h1>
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
