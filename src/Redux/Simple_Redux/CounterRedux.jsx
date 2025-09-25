import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Decrement, Increment } from './action';

const CounterRedux = () => {
    const count = useSelector((state) => state.counter);
    const dispatch=useDispatch();
    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={()=>dispatch(Increment())}>Inc</button>
            <button onClick={()=>dispatch(Decrement())}>Dec</button>
        </div>
    )
}

export default CounterRedux
