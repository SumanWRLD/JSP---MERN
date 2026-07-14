import { Children, Component } from "react";
import Child from "./Child";

class Parent extends Component{
    constructor(){
        super() ;
        this.state ={count:0} ;
        console.log('Parent constructor');
    }

    handleChange = ()=>{
        this.setState(prev => {count:prev.count+1});
        console.log(this.state.count);
        
}
    componentDidMount(){
        console.log('Parent comp did mount');
    }

    componentDidUpdate(){
        console.log('Parent comp did update');
        
    }

    render(){
        console.log('Parent render');
        return(
            <>
            <h3>Parent Component</h3>
            <h5>
                count:{this.state.count}
            </h5>
            <button onClick={this.handleChange}>Change</button>
            <Child />
            <Child />
            </>
            
        )
    }
}

export default Parent ;