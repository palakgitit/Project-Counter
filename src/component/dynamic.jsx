import { useState, useEffect } from "react";

function DynamicCounter() {
    const [count, setCount] = useState(0); // count value for counter
    const [started, setStarted] = useState(false); // default value for counter


    // Purpose: In order to make our value customizable 
    function takeNumber() {
        const value = prompt("Enter time mm:ss");
        if (!value) return;

        const [m, s] = value.split(":").map(Number);
        if (!isNaN(m) && !isNaN(s)) {
            setCount(m * 60 + s);
            setStarted(true);
        }
    }

    //  count value  decrease only when count value is more than 0. 
    useEffect(() => {
        const id = setInterval(() => {
            setCount(c => c > 0 ? c - 1 : 0);
        }, 1000); // change can be made to number > less number = more speed

        return () => clearInterval(id); // stop the running interval using its id
    }, []);

    const minutes = Math.floor(count / 60);
    const seconds = count % 60;
    
    // Purpose: for Converting minutes and seconds into mm:ss format.
    // padStart adds a 0 in front if the number has only one digit (5 → 05)
    const display =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

    return (
        <div className="bluebox">
            <p className="display">
                {count === 0 && started ? "OUT!" : display}
            </p>
            {/* As customization increase. */}
            <button className="btn" onClick={takeNumber}>
                Set Time
            </button>
        </div>
    );
}

export default DynamicCounter;
