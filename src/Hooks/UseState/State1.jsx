import React, { useState } from 'react'

const State1 = () => {
    const [count, setCount] = useState(0);

    const Increment = () => {
        setCount(count + 1);
        console.log(`Counter Increment`);
        
    }

     const Decrement = () => {
        setCount(count - 1);
        console.log(`Counter Decrement`);
        
    }


    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={()=>Increment()}>Inc</button>
            <button onClick={()=>Decrement()}>Dec</button>
        </div>
    )
}

export default State1
