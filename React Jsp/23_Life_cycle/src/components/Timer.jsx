import { Component } from "react";
import Count from "./Count";

class Timer extends Component {
    constructor() {
        super();
        this.state = { show: true, value: 0 }
    }

    toggleShow = () => {
        this.setState(prev => ({ show: !this.state.show }))
        console.log(this.state.show);
    }


    render() {
        return (
            <>
                <div className="row mt-5">
                    <div className="col-3 m-auto">
                        <div className="card">
                            <div className="card-header bg-warning">
                                {this.state.show && <Count />
                                }
                            </div>
                            <div className="card-body">
                                <button className="btn btn-warning" onClick={this.toggleShow}>{
                                    this.state.show ? 'show' : 'hide'
                                }</button>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )
    }
}

export default Timer;
