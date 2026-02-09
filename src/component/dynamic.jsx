import { useState, useEffect } from "react";

function DynamicCounter() {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);

    function takeNumber() {
        const value = prompt("Enter time mm:ss");
        if (!value) return;

        const [m, s] = value.split(":").map(Number);
        if (!isNaN(m) && !isNaN(s)) {
            setCount(m * 60 + s);
            setStarted(true);
        }
    }

    useEffect(() => {
        const id = setInterval(() => {
            setCount(c => c > 0 ? c - 1 : 0);
        }, 1000);

        return () => clearInterval(id);
    }, []);

    const minutes = Math.floor(count / 60);
    const seconds = count % 60;
    const display =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

    return (
        <div className="bluebox">
            <p className="display">
                {count === 0 && started ? "OUT!" : display}
            </p>

            <button className="btn" onClick={takeNumber}>
                Set Time
            </button>
        </div>
    );
}

export default DynamicCounter;
