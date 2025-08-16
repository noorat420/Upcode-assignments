import style  from "../product card/productcard.module.css"


function Productcard(props) {
     var prod=props.product
    return ( 
        <div>
            <div className={style.card}>
                <div className={style.imagecontainer}>
                    <img  className={style.productimg}src={prod.image}/>    
                </div>
                <p className={style.title}>{prod.title}</p>
                <p className={style.category}>{prod.category}</p>
                <div style={{width:"250px",maxHeight:"80px"}}>
                    <p className={style.truncate}>{prod.description}</p>
                </div>
                <p className={style.rating}>Rating : {prod.rating.rate}</p>
                <p>Count : {prod.rating.count}</p>
                <h2 className={style.price}>{prod.price}</h2>
                <button className={style.button}>Add to cart</button>
           
            </div>
        </div>
     );
}

export default Productcard;