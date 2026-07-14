import viratImg from '../New folder/virat.jpg'

function CardList(){
    return (
        <>
            <section className="container-fluid mt-3">
                <div className="row">
                    {/*Img form abs path*/}
                    <div className="col-3">
                        <div className="card ">
                            <div className="card-header">
                                <img src="https://th.bing.com/th/id/OIP.ctLCSX9vGeOzsUAtg36-lQHaHa?w=196&h=196&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="" className='img-fluid' />
                            </div>
                            <div className="card-body">
                                <h1>Name: Santosh Padhiali</h1>
                                <h4>age: 31</h4>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, maxime.</p>
                            </div>
                        </div>
                    </div>

                    {/*img from public folder*/}
                    <div className="col-3">
                        <div className="card">
                            <div className="card-header">
                                <img src="ishan.webp" alt="" className='img-fluid' / >
                            </div>
                            <div className="card-body">
                                <h1>Name: Santosh Padhiali</h1>
                                <h4>age: 31</h4>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, maxime.</p>
                            </div>
                        </div>
                    </div>

                    {/*img from src folder using require()*/}
                    <div className="col-3">
                        <div className="card">
                            <div className="card-header">
                                <img src={require('../New folder/hardik.webp')} alt="" className='img-fluid' />
                            </div>
                            <div className="card-body">
                                <h1>Name: Santosh Padhiali</h1>
                                <h4>age: 31</h4>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, maxime.</p>
                            </div>
                        </div>
                    </div>
                    {/*img from src folder using import*/}
                    <div className="col-3">
                        <div className="card">
                            <div className="card-header">
                                <img src={viratImg} alt="" className='img-fluid' />
                            </div>
                            <div className="card-body">
                                <h1>Name: Santosh Padhiali</h1>
                                <h4>age: 31</h4>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, maxime.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}


export default CardList ;