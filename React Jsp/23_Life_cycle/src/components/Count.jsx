import React, { Component } from 'react'
class Count extends Component {
    constructor(){
        super(); 
        this.state = {count:0}
    }

        componentDidMount(){
        this.state.interval = setInterval(() => {
            this.setState(prev => ({count:prev.count+1}));
            console.log(this.state.count);
        }, 1000);
    }

        componentWillUnmount(){
            console.log('component unmount');
            clearInterval(this.state.interval)
        }
    render() {
        return (
            <>
                <h1 className='text-center'>{this.state.count}</h1>
            </>
        )
    }
}


export default Count ;