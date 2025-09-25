import React from 'react'
import { FETCH_PRODUCT_FAILURE, FETCH_PRODUCT_REQUEST, FETCH_PRODUCT_SUCCESS } from './action';

const initialState = {
    loading: false,
    products: [],
    error: null
}

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_PRODUCT_REQUEST:
            return { ...state, loading: true, error: null }
            break;

        case FETCH_PRODUCT_SUCCESS:
            return { ...state, loading: false, products: action.payload, error: null }
            break;

        case FETCH_PRODUCT_FAILURE:
            return { ...state, loading: false, error: action.payload }
            break;

        default:
            return state
            break;
    }
}

export default reducer
