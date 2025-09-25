import React, { useEffect, useState } from 'react'

const Effect2 = () => {
    const [count, setCount] = useState(0);
    const [mul, setMul] = useState(2);
    const [sub, setSub] = useState(10);

    useEffect(() => {
        console.log("Component Rendering....");

    }, [count, sub])

    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={() => {
                setCount(count + 1)
                console.log("Counter Increment");

            }}>Count</button>

            <h1>Multiply: {mul}</h1>
            <button onClick={() => {
                setMul(mul * 2)
                console.log("Mul Increase");

            }}>Mul</button>


            <h1>Sub: {sub}</h1>
            <button onClick={() => {
                setSub(sub - 2)
                console.log("Sub");

            }}>Sub</button>
        </div>
    )
}

export default Effect2
