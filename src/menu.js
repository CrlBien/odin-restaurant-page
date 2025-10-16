// Import all images
import lumpiangTruffle from "./images/food/lumpiang-truffle.png";
import sisigBaoBuns from "./images/food/sisig-bao-buns.png";
import kamoteFries from "./images/food/kamote-fries.png";
import tinapaCroquettes from "./images/food/tinapa-croquettes.png";

import adoboSaGataRisotto from "./images/food/adobo-sa-gata-risotto.png";
import sinigangSteakBowl from "./images/food/inihaw-steak-bowl.png";
import kareKareShortRibs from "./images/food/kare-kare-short-ribs.png";
import inasal from "./images/food/inasal.png";

import lecheFlanCheesecake from "./images/food/leche-flan-cheesecake.png";
import ubeCremeBrulee from "./images/food/ube-creme-brulee.png";
import waffleWithLatik from "./images/food/waffle-with-latik.png";
import mangoFloatParfait from "./images/food/mango-float-parfait.png";

import calamansiBasilCooler from "./images/food/pineapple-iced-tea.png"; // placeholder
import pineappleIcedTea from "./images/food/pineapple-iced-tea.png";
import tahoMilkshake from "./images/food/taho-milkshake.png";
import ubeLatte from "./images/food/ube-latte.png";

const menuData = {
  appetizers: [
    {
      img: lumpiangTruffle,
      name: "Lumpiang Truffle",
      desc: "Crispy spring rolls with truffled mushroom filling and vinegar aioli.",
    },
    {
      img: sisigBaoBuns,
      name: "Sisig Bao Buns",
      desc: "Soft bao buns filled with sizzling pork sisig and calamansi mayo.",
    },
    {
      img: kamoteFries,
      name: "Kamote Fries",
      desc: "Sweet potato fries with garlic salt and spiced vinegar dip.",
    },
    {
      img: tinapaCroquettes,
      name: "Tinapa Croquettes",
      desc: "Smoked fish croquettes served with creamy garlic aioli.",
    },
  ],
  mains: [
    {
      img: adoboSaGataRisotto,
      name: "Adobo sa Gata Risotto",
      desc: "Creamy risotto with adobo flakes and coconut milk sauce.",
    },
    {
      img: sinigangSteakBowl,
      name: "Sinigang Steak Bowl",
      desc: "Beef steak served over rice with sinigang gravy and vegetables.",
    },
    {
      img: kareKareShortRibs,
      name: "Kare-Kare Short Ribs",
      desc: "Braised beef ribs in peanut sauce with bagoong on the side.",
    },
    {
      img: inasal,
      name: "Chicken Inasal",
      desc: "Grilled chicken marinated in lemongrass, calamansi, and annatto oil.",
    },
  ],
  desserts: [
    {
      img: lecheFlanCheesecake,
      name: "Leche Flan Cheesecake",
      desc: "Creamy cheesecake topped with classic leche flan.",
    },
    {
      img: ubeCremeBrulee,
      name: "Ube Crème Brûlée",
      desc: "Velvety ube custard with caramelized sugar crust.",
    },
    {
      img: waffleWithLatik,
      name: "Waffle with Latik",
      desc: "Golden waffle topped with coconut latik and caramel drizzle.",
    },
    {
      img: mangoFloatParfait,
      name: "Mango Float Parfait",
      desc: "Layered graham, cream, and fresh mango in a glass.",
    },
  ],
  drinks: [
    {
      img: calamansiBasilCooler,
      name: "Calamansi Basil Cooler",
      desc: "Refreshing citrus drink with basil syrup.",
    },
    {
      img: pineappleIcedTea,
      name: "Pineapple Iced Tea",
      desc: "Iced tea infused with pineapple for a tropical twist.",
    },
    {
      img: tahoMilkshake,
      name: "Taho Milkshake",
      desc: "Silky tofu drink blended with arnibal and sago pearls.",
    },
    {
      img: ubeLatte,
      name: "Ube Latte",
      desc: "Creamy espresso latte with ube syrup and milk foam.",
    },
  ],
};

function getRandomPrice(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function loadMenu() {
  const main = document.createElement("main");
  main.classList.add("menu-container");

  const menuTitle = document.createElement("h1");
  menuTitle.textContent = "~ Our Menu ~";
  menuTitle.classList.add("menu-title");

  const menuWrapper = document.createElement("div");
  menuWrapper.classList.add("menu-grid");

  Object.entries(menuData).forEach(([category, items]) => {
    const categoryDiv = document.createElement("div");
    categoryDiv.classList.add("menu-category");

    const title = document.createElement("h2");
    title.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    categoryDiv.appendChild(title);

    const list = document.createElement("div");
    list.classList.add("menu-list");

    let min, max;
    if (category === "appetizers") [min, max] = [250, 500];
    else if (category === "mains") [min, max] = [500, 800];
    else if (category === "desserts") [min, max] = [250, 400];
    else if (category === "drinks") [min, max] = [250, 400];

    items.forEach(({ img, name, desc }) => {
      const price = getRandomPrice(min, max);
      const item = document.createElement("div");
      item.classList.add("menu-item");
      item.innerHTML = `
        <img src="${img}" alt="${name}" />
        <div class="menu-info">
          <h3>${name}</h3>
          <p>${desc}</p>
          <span class="menu-price">₱${price}</span>
        </div>
      `;
      list.appendChild(item);
    });

    categoryDiv.appendChild(list);
    menuWrapper.appendChild(categoryDiv);
  });

  main.appendChild(menuTitle);
  main.appendChild(menuWrapper);

  const content = document.querySelector("#content");
  content.textContent = "";
  content.appendChild(main);
}
