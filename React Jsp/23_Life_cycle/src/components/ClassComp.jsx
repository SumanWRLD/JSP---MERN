import React, { Component } from 'react'
class ClassComp extends Component {
    constructor(props) {
        super();
        this.age = 22;
        this.state = { count: 0 };
        this.handleDec = this.handleDec.bind(this)
    }

    handleInc = () => {
        this.setState({ count: this.state.count + 1 });
    }

    handleDec() {
        if (this.state.count > 0) {
            this.setState(prev => ({ count: prev.count - 1 }))
        }
    }

    handleIncFive = () => {
        this.setState({ count: this.state.count + 5 });
    }

    handleDecFive = () => {
        if (this.state.count > 4) {
            this.setState({ count: this.state.count - 5 });
        }
    }

    render() {
        return (
            <>
                <section className="container-fluid mt-5">
                    <div className="row">
                        <div className="col-3 m-auto">
                            <div className="card text-center">
                                <div className="card-header">
                                    <h3 >count: {this.state.count}</h3>

                                </div>
                                <div className="card-body">
                                    <div className="button btn-group gap-1">
                                        <button className="btn btn-danger" onClick={this.handleDecFive}>➖5</button>
                                        <button className="btn btn-danger" onClick={this.handleDec}>➖</button>
                                        <button className="btn btn-success" onClick={this.handleInc}>➕</button>
                                        <button className="btn btn-success" onClick={this.handleIncFive}>➕5</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        )
    }

}


export default ClassComp;