import { Component } from "react";

class Child extends Component{
    constructor(){
        super() ;
        console.log('child constructor');
        
    }

    componentDidMount(){
        console.log('child comp did mount');
        
    }

    componentDidUpdate(){
        console.log('child comp did update');
        
    }

    render(){
        console.log('child render');
        return(
            <>
            <h3>Child component</h3>
            </>
        )
    }
}

export default Child ;