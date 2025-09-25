import React from 'react'
import { Dec, Inc } from './action';

const initialState = {
    counter: 0
}
const reducer = (state = initialState, action) => {
    switch (action.type) {
        case Inc:
            return { ...state, counter: state.counter + 1 }
            break;

        case Dec:
            return { ...state, counter: state.counter - 1 }
            break;

        default:
            return state
            break;
    }
}

export default reducer
