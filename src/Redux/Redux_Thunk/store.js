import { applyMiddleware, combineReducers, compose, createStore } from "redux";
import reducer from "./reducer";
import { thunk } from "redux-thunk";

export const rootReducer = combineReducers({
    productState: reducer
})

export const devTool = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(rootReducer, devTool(applyMiddleware(thunk)))