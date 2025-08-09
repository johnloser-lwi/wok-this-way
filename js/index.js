const menuItems = [
    {
        image: "./assets/SeaFoodFriedRice.jpeg",
        name: "Seafood Fried Rice",
        description: "A savory blend of shrimp, squid, and scallops stir-fried with garlic, fresh vegetables, and jasmine rice in our signature soy sauce.",
        price: "$20.00"
    },
    {
        image: "./assets/MushroomFriedRice.jpeg",
        name: "Mushroom Fried Rice",
        description: "Jasmine rice tossed with earthy mushrooms, green onions, and a light soy glaze for a rich umami flavor.",
        price: "$16.00"
    },
    {
        image: "./assets/PepperFriedRice.jpeg",
        name: "Pepper Fried Rice",
        description: "Fragrant rice wok-tossed with fresh bell peppers, onions, and a hint of black pepper spice.",
        price: "$17.00"
    },
    {
        image: "./assets/SeaFoodXL.jpeg",
        name: "Seafood XL",
        description: "Our premium seafood mix in an extra-large portion, loaded with shrimp, squid, scallops, and seasonal vegetables.",
        price: "$28.00"
    },
    {
        image: "./assets/VeggieFriedRice.jpeg",
        name: "Veggie Fried Rice",
        description: "A colorful mix of carrots, peas, cabbage, and bean sprouts stir-fried with jasmine rice and soy sauce.",
        price: "$14.00"
    },
    {
        image: "./assets/ClassicFriedRice.jpeg",
        name: "Classic Fried Rice",
        description: "Golden fried rice with egg, green onions, and a touch of soy for that timeless comfort taste.",
        price: "$13.00"
    },
];

const gallaryItems = [
    {
        image: "./assets/Kitchen01.jpeg",
        alt: "Kitchen 01"
    },
    {
        image: "./assets/Kitchen02.jpeg",
        alt: "Kitchen 02"
    },
    {
        image: "./assets/Kitchen03.jpeg",
        alt: "Kitchen 03"
    },
    {
        image: "./assets/PorkFriedRice.jpeg",
        alt: "Pork Fried Rice"
    },
];

const toggleMenu = () => {
    const menu = document.querySelector(".navbar");
    if (menu.classList.contains("show")) {
        menu.classList.remove("show");
        return;
    }
    menu.classList.add("show");
}

const buildMenuItem = () => {
    let html = ""
    menuItems.forEach(item => {
        const itemTemplate = `
        <div class="menu-item">
            <img src="${item.image}" alt="${item.name}" />
            <div class="text">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <p>${item.price}</p>
            </div>
        </div>
        `;
        html += itemTemplate;
    });
    const grid = document.querySelector(".menu-grid");
    grid.innerHTML = html;
}

const buildGalleryItems = () => {
    let html = "";

    gallaryItems.forEach(item => {
        const template = `
            <div class="gallery-item">
                <img src="${item.image}" alt="${item.alt}" />
            </div>
        `;
        html += template;
    });

    const grid = document.querySelector(".gallery-grid");
    grid.innerHTML = html;
}

document.querySelector(".hamburger").addEventListener("click", toggleMenu);

document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", toggleMenu);
});

document.querySelector(".close").addEventListener("click", toggleMenu);

buildMenuItem();
buildGalleryItems();