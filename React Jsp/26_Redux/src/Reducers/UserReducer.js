let initUser = {name: 'Suman',age:21} ;


function UserReducer(state= initUser,action){
    switch(action.type){
        case 'CHANGE':
            return {...state,name:'Max'} ;
        default:
            return state ;
    }
}

export default UserReducer ;