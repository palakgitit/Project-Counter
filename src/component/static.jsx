import { useState, useEffect } from "react"; 

function StaticCounter() { 

    const [count, setCount] = useState(0); // stores seconds passed
    const [limit, setLimit] = useState(0); // stores target seconds

    // ask user for limit time in mm:ss
    function takeTime() {
        const v = prompt("Enter limit mm:ss"); 
        if (!v) return; // stop if empty

        const [m, s] = v.split(":").map(Number); // split minutes and seconds
        if (!isNaN(m) && !isNaN(s)) { // checking for valid numbers
            setCount(0); // reset the counter
            setLimit(m * 60 + s); // to get total seconds
        }
    }

    useEffect(() => {
        if (!limit) return; // run only if limit set

        const id = setInterval(() => {
            setCount(c => c < limit ? c + 1 : c); // increment until limit
        }, 1000);

        return () => clearInterval(id); 
    }, [limit]);

    // convert seconds to mm:ss format
    const m = Math.floor(count / 60);
    const s = count % 60;
    const display =
        String(m).padStart(2, "0") + ":" +
        String(s).padStart(2, "0");

    return (
        <div className="bluebox">
            <p className="display">
                {count === limit && limit ? "🪄" : display}
            </p>

            <button className="btn" onClick={takeTime}>
                Set Time
            </button>
        </div>
    );
}

export default StaticCounter; // export component
