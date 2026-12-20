import { useEffect, useState } from "react";
const images = [
  "/images/shoes/9.jpg",
  "/images/shoes/1.jpg",
  "/images/shoes/2.jpg",
  "/images/shoes/3.jpg",
  "/images/shoes/4.jpg",
  "/images/shoes/6.jpg",
  "/images/shoes/7.jpg",
];
function Main() {
  const [currentImage, setCurrentImage] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main>
      <div className="main-div">
        <div className="main">
          <h1 className="main-heading">YOUR NEXT NIKE SHOES IS HERE</h1>
          <h3 className="main-sale">CHRISTMAS SALE </h3>
          <p className="main-para">
            RedTape is known for emerging as one of the Finest Brands of
            Footwear and Clothing for Men, Women and Kids. It has emerged as a
            complete Family Fashion Destination by providing the Best
            International Styles and World-Class Quality through Shoes, Apparels
            and Accessories for all age groups.
          </p>
        </div>
        <div>
          <img className="main-img" src={images[currentImage]} alt="shoes" />
        </div>
      </div>
      <div className="hero">
        <button className="hero-btn1">Shop Now</button>
        <button className="hero-btn2">Category</button>
      </div>
      <div className="bottom">
        <p>Also available on </p>
        <div>
          <img
            className="bottom-img"
            src="/images/others/f.png"
            alt="flipkart"
          />
          <img
            className="bottom-img"
            src="/images/others/3e.png"
            alt="amazon"
          />
        </div>
      </div>
    </main>
  );
}

export default Main;
