import React from 'react'
import useCounter from './useCounter'

const CounterCustom = () => {
    const [count, increment, decrement] = useCounter();
    
    return (
        <div>
          <h1>Counter: {count}</h1>
          <button onClick={increment}>Inc</button>
          <button onClick={decrement}>Dec</button>
        </div>
    )
}

export default CounterCustom
