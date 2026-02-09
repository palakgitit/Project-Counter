import { useState } from "react";

function StaticCounter (){
    
    const [count, setCount] = useState(0)

    return (
        <>
           
            <div className="bluebox">
                <p className="display">{count}</p>
                <button className="btn" onClick={() => setCount((count) => count + 1 )}>
                 Increment   
                </button>
                <button className="btn"  onClick={() => setCount((count) => count > 0 ?  count -1 : count )}>
                   Decrement
                </button>
            </div>

        </>

    )
}

export default StaticCounter;