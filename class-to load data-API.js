class Products{
    id="";
    title="";
    description="";
    category="";
    price=""
    discountPercentage=""
    rating=""
    stock=""
    thumbnail=""
    images=[]
 constructor(id,title,description,category,price,discountPercentage,rating,stock,thumbnail,images){
    this.id=id
    this.title=title
    this.description=description
    this.category=category
    this.price=price
    this.discountPercentage=discountPercentage
    this.rating=rating
    this.stock=stock
    this.thumbnail=thumbnail
    this.images=images
 }  
}
class  ProductRepository{
    getAllProducts = async () => {
        try{
        var products =  await fetch("https://dummyjson.com/products")
        var data= await products.json()
        const productList = data.products.map(p => new Products(
                p.id,
                p.title,
                p.description,
                p.category,
                p.price,
                p.discountPercentage,
                p.rating,
                p.stock,
                p.thumbnail,
                p.images
            ));
            console.log(productList)
            return productList
        }
        catch(error){
        console.log("ERROR!",error)
        return []
        }
    }
}

const productrepo=new ProductRepository
productrepo.getAllProducts()


// This creates an object (instance) of the ProductRepository class.

// Now you can use all the methods defined inside ProductRepository using productrepo.

// calls the method named getAllProducts() defined inside the ProductRepository class.  