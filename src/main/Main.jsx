const Main =() => {
    return(
        <main>
        <div className="main-div">
          <div className="main">
            <h1 className="main-heading">YOUR NEXT NIKE SHOES IS HERE</h1>
            <h3 className="main-sale">CHRISTMAS SALE </h3>
            <p className="main-para">
              RedTape is known for emerging as one of the Finest Brands of
              Footwear and Clothing for Men, Women and Kids. It has emerged as a
              complete Family Fashion Destination by providing the Best
              International Styles and World-Class Quality through Shoes,
              Apparels and Accessories for all age groups.
            </p>
          </div>
          <div>
            <img className="main-img" src="/images/shoes/9.jpg" alt="shoes" />
          </div>
        </div>
        <div className="hero">
          <button className="hero-btn1">Shop Now</button>
          <button className="hero-btn2">Category</button>
        </div>
        <div className="bottom">
          <p>Also available on </p>
          <div>
            <img className="bottom-img" src="/images/others/f.png" alt="flipkart"/>
            <img className="bottom-img" src="/images/others/3e.png" alt="amazon"/>
          </div>
        </div>
      </main>
    )
}
export default Main;