

function Card(props){
    let {imgurl,name,age} = props.data ;
    return (
        <>
                    <div className="col-3 ">
                        <div className="card h-100">
                            <div className="card-header">
                                <img src={imgurl} alt="" className="card-img-top" style={{ height: "220px", objectFit: "cover" }} />
                            </div>
                            <div className="card-body">
                                <h1>Name: {name}</h1>
                                <h4>age: {age}</h4>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, maxime.</p>
                            </div>
                        </div>
                    </div>
        </>
    )
}


export default Card ;