import foodImage from "./images/food.png";
import loadMenu from "./menu";

export default function loadHome() {
  const content = document.getElementById("content");
  content.innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <h1>Delight in Every Bite</h1>
      </div>
    </section>
    <section class="menu-highlight">
      <div class="menu-text">
        <h2>Discover Our Signature Dishes</h2>
        <p>From savory adobo to sizzling sisig and creamy kare-kare, our menu brings the rich and comforting flavors of Filipino cuisine to your table. Each dish is crafted with the warmth of home and the finest local ingredients.</p>
        <button class="btn" id="see-menu-btn">See Menu</button>
      </div>
      <div class="menu-image">
        <img src="${foodImage}" alt="Delicious meal" />
      </div>
    </section>
    <section class="reviews">
      <h2>What Our Customers Say</h2>
      <div class="review-list">
        <div class="review">
            <p>"The best dining experience I’ve had in years! Every dish reminded me of home and was full of flavor."</p>
            <span>- Rhea Listik -</span>
        </div>
        <div class="review">
            <p>"Perfect ambience and top-notch service. You can really taste the passion in every meal they serve!"</p>
            <span>- Dina Lego -</span>
        </div>
        <div class="review">
            <p>"Every bite felt like a celebration of Filipino flavors. I can’t wait to come back and try more dishes!"</p>
            <span>- Anne Bajo -</span>
        </div>
      </div>
    </section>
  `;

  const seeMenuBtn = document.getElementById("see-menu-btn");
  seeMenuBtn.addEventListener("click", () => {
    loadMenu();
  });
}
