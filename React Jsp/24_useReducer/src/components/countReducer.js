

function countReducer(state,action){
    switch(action.type){
        case 'Inc':{
            return {count:state.count+1}
        }
        case 'Dec':{
            return {count:state.count-1}
        }
        case 'Res':{
            return {count:0}
        }
        case 'IncBy':{
            return {count:state.count+action.payload}
        }
        default :{
            return state ;
        }
    }
}

export default countReducer ;