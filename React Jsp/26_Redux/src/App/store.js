import {combineReducers, createStore} from 'redux'
import CountReducer from '../Reducers/CountReducer';
import UserReducer from '../Reducers/UserReducer';

let rootReducer = combineReducers({counter:CountReducer,user:UserReducer}) ;
let store = createStore(rootReducer)

export default store ;