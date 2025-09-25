import React, { useState } from 'react'

const useCounter = () => {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
        console.log("Counter Increment");

    }

    const decrement = () => {
        setCount(count - 1);
        console.log("Counter Decrement");

    }

    return [count, increment, decrement]
}

export default useCounter
