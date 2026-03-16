import {createStore} from 'redux'
const intialState={
    count:0
}

function reducer(state=intialState,action){
    switch(action.type){
        case 'INCREMENT':
        return {count:state.count+1}
        case 'DECREMENT':
            return {count:state.count-1}
        case 'RESET':
            return {count:0}
        case 'INCREASEBY':
            return {count:state.count+action.payload}
        default:
            return state
    }
}

const store=createStore(reducer)
export default store