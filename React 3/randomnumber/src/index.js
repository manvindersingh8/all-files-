import React from "react";
import './style.css'
import ReactDOM from 'react-dom/client'
import App from "./app";
import {BrowserRouter} from 'react-router-dom'
import {Provider} from 'react-redux'
import configureStore from "./store/configueStore";
const store=configureStore()
const root=ReactDOM.createRoot(document.getElementById('root'))

root.render(
    <BrowserRouter>
        <Provider store={store}>
            <App/>
        </Provider>
    </BrowserRouter>
)
