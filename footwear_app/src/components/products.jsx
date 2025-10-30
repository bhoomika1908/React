import "./products.css"
const Products = () => {
    const bestSellerData = [
        {title:"Women's Boots Shoes Maca",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-1.jpg"},
        {title:"Women's Minam Meaghan",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-2.jpg"},
        {title:"Men's Taja Commissioner",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-3.jpg"},
        {title:"Russ Men's Sneakers",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-4.jpg"},
        {title:"Women's Boots Shoes Maca",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-5.jpg"},
        {title:"Women's Boots Shoes Maca",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-6.jpg"},
        {title:"Women's Boots Shoes Maca",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-7.jpg"},
        {title:"Women's Boots Shoes Maca",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-8.jpg"},
        {title:"Women's Boots Shoes Maca",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-9.jpg"},
        {title:"Women's Boots Shoes Maca",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-10.jpg"},
        {title:"Women's Boots Shoes Maca",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-11.jpg"},
        {title:"Women's Boots Shoes Maca",cost:139,imageUrl:"https://footeware-template.vercel.app/images/item-12.jpg"}
    ]
    const trustedData=[
        {imageUrl:"https://footeware-template.vercel.app/images/brand-1.jpg"},
        {imageUrl:"https://footeware-template.vercel.app/images/brand-2.jpg"},
        {imageUrl:"https://footeware-template.vercel.app/images/brand-3.jpg"},
        {imageUrl:"https://footeware-template.vercel.app/images/brand-4.jpg"},
        {imageUrl:"https://footeware-template.vercel.app/images/brand-5.jpg"},
    ]
    return (
        <div className="main-container">
        <div className="conatainer1">
            <h1>Best Sellers</h1>
            {bestSellerData.map((element, index)=> 
                <div key={index} className="child-container1">
                    <img src={element.imageUrl} alt={element.imageUrl} width="200px"/>
                    <p>{element.title}</p>
                    <p id="price">$ {element.cost}</p>
                </div> )}
        </div>
        <div className="conatiner2">
            <h1>Trusted Partners</h1>
            { trustedData.map((element, index)=> 
                <div key={index} className="child-container2">
                    <img src={element.imageUrl} alt={element.imageUrl} width="100px"/>
                </div> )}
        </div>
    </div>
    );
}

export default Products