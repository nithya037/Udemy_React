import banner from "../assets/images/banner-img-2.jpg";

// Banner Components

function Banner() {
  return (
    <>
      <div class="banner">
        <img src={banner} />
        <div class="banner__offer">
          <h1>New offer!</h1>
          <p>Top courses from ₹519.00 when you first visit Udemy</p>
        </div>
      </div>
    </>
  );
}

export default Banner;
