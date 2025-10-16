import oldRestaurant from "./images/timplado-old-photo.png";

export default function loadAbout() {
  const content = document.getElementById("content");
  content.innerHTML = `
    <section class="about-hero">
      <img src="${oldRestaurant}" alt="Old Timplado Restaurant" class="about-hero-image">
      <div class="about-hero-text">
        <h1>Our Story</h1>
        <p>From a humble eatery in Marikina to a culinary landmark in Taguig.</p>
      </div>
    </section>

    <section class="about-story">
      <h2>Timplado: A Taste of Home Since 1979</h2>
      <p>
        Timplado began as a humble eatery tucked along the quiet streets of <strong>Marikina City</strong> in 1979. 
        Founded by husband and wife <strong>Ernesto and Lina Ramos</strong>, the restaurant started as a small carinderia 
        beside their family home, serving comforting breakfasts to early risers and hearty dinners to families returning home. 
        With only a few wooden tables and the aroma of garlic rice and adobo filling the air, Timplado quickly became 
        a neighborhood favorite — a place where everyone felt welcome and full.
      </p>

      <p>
        As the years passed, word of mouth turned this simple roadside eatery into a beloved dining spot. 
        Locals came not only for the flavorful dishes but also for the warmth that Ernesto and Lina poured into every meal. 
        Their guiding philosophy was simple — <em>“Timplado sa puso,”</em> or “Seasoned from the heart.” 
        From sizzling sisig and kare-kare short ribs to creamy ube desserts, every dish carried the taste of home and community. 
      </p>

      <p>
        By the late 2000s, the Ramos family’s children carried the legacy forward, introducing new dishes and modern touches 
        while keeping the soul of the restaurant intact. Timplado evolved from a local treasure to a symbol of Filipino comfort food, 
        serving generations of families who found joy in its familiar flavors and welcoming atmosphere.
      </p>

      <p>
        Today, Timplado proudly stands in <strong>Taguig City</strong> — the bustling heart of Metro Manila’s commercial district. 
        From its new home, the restaurant welcomes guests from all over the world, offering them a chance to taste authentic Filipino cuisine 
        seasoned with love, tradition, and passion. Despite the modern setting, every meal at Timplado remains a warm reminder of home — 
        <em>timplado nang may puso.</em>
      </p>
    </section>
  `;
}
