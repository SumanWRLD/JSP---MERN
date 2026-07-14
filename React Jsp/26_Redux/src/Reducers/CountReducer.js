let initState = {count:0} ;

function CountReducer(state=initState,action){
    switch(action.type){
        case 'INC':
            return {count:state.count+1}
        case 'DEC':
            return {count:state.count-1}
        case 'RES':
            return {count:0}
        case 'INCBY':
            return {count:state.count+action.payload}
        case 'DECBY':
            return {count:state.count-action.payload}
        default:
            return state ;
    }
}

export default CountReducer; 