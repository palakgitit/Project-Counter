import { useState, useEffect } from "react";

function DynamicCounter() {
    const [count, setCount] = useState(0);

    function takeNumber() {
        const value = prompt("Enter your number");
        if (value !== null && value !== "") {
            setCount(Number(value));
        }
    }
    useEffect(() => {
        const id = setInterval(() => {
            setCount(c => c >0 ? c -1 : 0);
        }, 1000);

        return () => clearInterval(id); 
    }, []);

    return (
        <div className="bluebox">
            <p className="display">{count}</p>

            <button className="btn" onClick={takeNumber}>
                Set Number
            </button>
            
        </div>
    );
}

export default DynamicCounter;
