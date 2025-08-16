import Productcard from "../product card/Productcard"
import style from "./productlist.module.css"
function Productlist(props) {
    var products = props.productsdata


    return ( 
     <div className={style.productgrid}>
    
        {products.map((p)=>{
            return <Productcard product={p}/>
        })}
     </div>
       
    )
    
}
export default Productlist;