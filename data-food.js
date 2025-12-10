// Food data for all categories
export const categories = [
    {
        id: 1,
        name: "All",
        icon: "fas fa-utensils",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        page: "food-delivery.html"
    },
    {
        id: 2,
        name: "Biryani",
        icon: "fas fa-drumstick-bite",
        image: "https://t4.ftcdn.net/jpg/13/24/40/25/360_F_1324402503_blOJb5tsALKMSuHuljoIZbdrASKInWY0.jpg",
        page: "biriyani.html"
    },
    {
        id: 3,
        name: "South Indian",
        icon: "fas fa-mortar-pestle",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        page: "south-indian.html"
    },
    {
        id: 4,
        name: "Dosa",
        icon: "fas fa-bread-slice",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        page: "dosa.html"
    },
    {
        id: 5,
        name: "Cakes",
        icon: "fas fa-birthday-cake",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        page: "cakes.html"
    },
    {
        id: 6,
        name: "Parotta",
        icon: "fas fa-bread-slice",
        image: "https://media.istockphoto.com/id/1833088985/photo/sliced-butter-paratha-with-mango-pickle-on-black-background.jpg?s=612x612&w=0&k=20&c=xNVhjutmuFetkkXpuW1J3e4rTgKG4OjZ980Uty5Whkc=",
        page: "parotta.html"
    },
    {
        id: 7,
        name: "Burgers",
        icon: "fas fa-hamburger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        page: "burgers.html"
    },
    {
        id: 8,
        name: "Shawarma",
        icon: "fas fa-kaaba",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7tIYzfGcLWJwGRL3NNfFyUyJFzRHhHlaZrA&s",
        page: "shawarma.html"
    },
    {
        id: 9,
        name: "Pizzas",
        icon: "fas fa-pizza-slice",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        page: "pizzas.html"
    }
];

export const allFoodItems = [
    // Biryani Items
    {
        id: 1,
        name: "Chicken Biryani",
        category: "Biryani",
        description: "Aromatic basmati rice cooked with tender chicken pieces and exotic spices.",
        price: 280,
        rating: 4.4,
        time: "30-40 mins",
        image: "https://t4.ftcdn.net/jpg/13/24/40/25/360_F_1324402503_blOJb5tsALKMSuHuljoIZbdrASKInWY0.jpg",
        restaurant: "Biryani House"
    },
    {
        id: 2,
        name: "Mutton Biryani",
        category: "Biryani",
        description: "Fragrant rice with tender mutton pieces cooked in rich spices.",
        price: 320,
        rating: 4.5,
        time: "35-45 mins",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX9moVJVi12gExgux3VYXsclAuN5p8nRoRIw&s",
        restaurant: "Mughlai Kitchen"
    },
    {
        id: 3,
        name: "Veg Biryani",
        category: "Biryani",
        description: "Flavorful rice with mixed vegetables and aromatic spices.",
        price: 220,
        rating: 4.2,
        time: "25-35 mins",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        restaurant: "Green Leaf"
    },
    {
        id: 4,
        name: "Hyderabadi Biryani",
        category: "Biryani",
        description: "Authentic Hyderabadi style biryani with dum cooking.",
        price: 300,
        rating: 4.6,
        time: "40-50 mins",
        image: "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        restaurant: "Hyderabad Spice"
    },

    // South Indian Items
    {
        id: 5,
        name: "Masala Dosa",
        category: "South Indian",
        description: "Crispy rice crepe with spiced potato filling, served with chutney.",
        price: 120,
        rating: 4.3,
        time: "15-20 mins",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe4OeM8_QCRlmanBaieAD1Swer6oInm2wzLQ&s",
        restaurant: "South Indian Cafe"
    },
    {
        id: 6,
        name: "Idli Sambar",
        category: "South Indian",
        description: "Soft rice cakes served with lentil soup and coconut chutney.",
        price: 80,
        rating: 4.4,
        time: "10-15 mins",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZkelB8n0Cugc-Ag1T4-gBsRhSVJOYwVZH4w&s",
        restaurant: "Tamil Nadu Bhavan"
    },
    {
        id: 7,
        name: "Rava Masala Dosa",
        category: "South Indian",
        description: "Crispy semolina dosa with potato masala filling.",
        price: 110,
        rating: 4.2,
        time: "15-20 mins",
        image: "https://i0.wp.com/www.tomatoblues.com/wp-content/uploads/2012/02/rava-onion-dosa-1.jpg?resize=720%2C1087&ssl=1",
        restaurant: "Udupi Restaurant"
    },
    {
        id: 8,
        name: "Medu Vada",
        category: "South Indian",
        description: "Crispy lentil donuts served with sambar and chutney.",
        price: 90,
        rating: 4.3,
        time: "10-15 mins",
        image: "https://thumbs.dreamstime.com/b/delicious-south-indian-dish-medu-vada-serving-chutney-sambar-traditional-breakfast-photo-plate-crispy-golden-made-405438088.jpg",
        restaurant: "Andhra Spices"
    },

    // Dosa Items
    {
        id: 9,
        name: "Plain Dosa",
        category: "Dosa",
        description: "Simple crispy rice crepe served with chutney and sambar.",
        price: 80,
        rating: 4.1,
        time: "10-15 mins",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnI4Hpaa9z3aTyqSUGat5Cu5U08UhhsW6qWQ&s",
        restaurant: "Dosa Corner"
    },
    {
        id: 10,
        name: "Onion Dosa",
        category: "Dosa",
        description: "Crispy dosa topped with finely chopped onions.",
        price: 100,
        rating: 4.2,
        time: "15-20 mins",
        image: "https://t3.ftcdn.net/jpg/05/05/40/28/360_F_505402811_prL7D5Go35LZKpQeUVEUiCLnO6spS3sk.jpg",
        restaurant: "Udupi Restaurant"
    },
    {
        id: 11,
        name: "Paneer Dosa",
        category: "Dosa",
        description: "Dosa stuffed with spiced paneer filling.",
        price: 140,
        rating: 4.4,
        time: "20-25 mins",
        image: "https://www.shutterstock.com/image-photo/onion-paneer-dosa-south-indian-260nw-2493954451.jpg",
        restaurant: "South Indian Cafe"
    },
    {
        id: 12,
        name: "Paper Dosa",
        category: "Dosa",
        description: "Extra thin and crispy dosa, served extra long.",
        price: 110,
        rating: 4.3,
        time: "15-20 mins",
        image: "https://www.shutterstock.com/image-photo/paper-masala-dosa-south-indian-260nw-1008675451.jpg",
        restaurant: "Tamil Nadu Bhavan"
    }
];

// Get food items by category
export function getFoodItemsByCategory(category) {
    if (category === "All") {
        return allFoodItems;
    }
    return allFoodItems.filter(item => item.category === category);
}

// Get categories for display
export function getCategories() {
    return categories;
}