import {createStore,combineReducers} from 'redux'
import numberReducer from './numberReducer'

const configureStore=()=>{
    const store=createStore(combineReducers({
        number:numberReducer
    }))
    return store
}
export default configureStore