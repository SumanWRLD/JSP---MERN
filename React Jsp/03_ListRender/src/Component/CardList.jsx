function CardList(){
    let data = [{name:'Suman',age:21,gender:'Male'},{name:'Aman',age:18,gender:'Male'},{name:'Shiva',age:22,gender:'Male'},{name:'Sumaa',age:22,gender:'Female'},{name:'Khusi',age:21,gender:'Female'}]
    return (
        <>
            {data.map((ele)=>{
                return(<>
                    <div className="col-3">
                        <div className="card">
                            <div className="card-header">
                                <h3>Details for : {ele.name}</h3>
                            </div>
                            <div className="card-body">
                                <h3>Age: {ele.age}</h3>
                                <h5>Gender: {ele.age}</h5>
                                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magni, autem.</p>
                            </div>
                        </div>
                    </div>
                </>)
            })
        }
        </>
    )
}

export default CardList ;