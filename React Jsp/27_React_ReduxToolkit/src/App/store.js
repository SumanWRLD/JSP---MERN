import {configureStore} from '@reduxjs/toolkit'
import CountReducer from '../features/CountSlice'

const store = configureStore({
    reducer:{counter:CountReducer}
})

export default store ;