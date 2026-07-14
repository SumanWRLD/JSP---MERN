import React from 'react'

function WithMessage(RefCompo) {
  return function EnhancedCompo(props){
    if(props.isLogin){
        return (
        <>
        <div className="container">
            <h4>successfully loged in</h4>
        <h2>Welcome message added by HOC</h2>
        <RefCompo {...props}/>
        </div>
        </>
    )
    }
    else{
        return(
            <div className="container">
                <h2>Plese log in to continue</h2>
            </div>
        )
    }
  }
}

export default WithMessage