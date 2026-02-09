import { useState } from 'react'
import StaticCounter from './component/static.jsx'
import DynamicCounter from './component/dynamic.jsx'
import './App.css'

function App() {

   return(

    <>

       <div className="container" >
         <h1>My Counter</h1>
          <div className="row">
           <div className="col-6">
             <StaticCounter />
           </div>
           <div className="col-6">
             <DynamicCounter />
           </div>
           
          </div>
       </div >
    </>
   )
}

export default App;
