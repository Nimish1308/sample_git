import React from 'react'
import { configureStore, createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
    name: 'counter',
    initialState: {
        value: 100
    },
    reducers: {
        increment: (state) => { state.value += 1 },
        decrement: (state) => { state.value -= 1 }
    }
})

export const { increment, decrement } = counterSlice.actions;

export const store = configureStore({
    reducer: {
        counter: counterSlice.reducer
    }

    // reducer: counterSlice.reducer

})

export default counterSlice
