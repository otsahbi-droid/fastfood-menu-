// Menu Data - All items organized by category (Prices in DA)
const menuData = {
    burgers: {
        title: "Burgers / برغر",
        subtitle: "Consultez nos delicieux burgers",
        items: [
            { name: "Classic Burger", description: "Juicy beef patty with lettuce, tomato, and secret sauce", price: 899 },
            { name: "Cheese Burger", description: "Classic burger topped with melted cheddar cheese", price: 999 },
            { name: "Double Burger", description: "Two beef patties with all the fixings", price: 1299 },
            { name: "Bacon Burger", description: "Beef patty with crispy bacon and BBQ sauce", price: 1199 },
            { name: "Chicken Burger", description: "Crispy chicken fillet with mayo and pickles", price: 949 }
        ]
    },
    pizza: {
        title: "Pizza / بيتزا",
        subtitle: "Pizzas italiennes fraiches",
        items: [
            { name: "Margherita", description: "Classic tomato sauce, mozzarella, and fresh basil", price: 1299 },
            { name: "Pepperoni", description: "Loaded with premium pepperoni and cheese", price: 1499 },
            { name: "BBQ Chicken", description: "Grilled chicken, BBQ sauce, red onions, cilantro", price: 1599 },
            { name: "Vegetarian", description: "Bell peppers, mushrooms, olives, onions, tomatoes", price: 1399 },
            { name: "Meat Lovers", description: "Pepperoni, sausage, bacon, and ham", price: 1699 },
            { name: "Hawaiian", description: "Ham and pineapple with mozzarella cheese", price: 1449 }
        ]
    },
    chicken: {
        title: "Poulet / دجاج",
        subtitle: "Poulet croustillant et delicieux",
        items: [
            { name: "Fried Chicken (3pc)", description: "Crispy fried chicken pieces with seasoning", price: 899 },
            { name: "Fried Chicken (6pc)", description: "Six pieces of our signature fried chicken", price: 1499 },
            { name: "Chicken Wings (8pc)", description: "Wings with your choice of sauce: Buffalo, BBQ, or Honey Garlic", price: 1199 },
            { name: "Grilled Chicken", description: "Herb-marinated grilled chicken breast", price: 1099 }
        ]
    },
    sides: {
        title: "Accompagnements / مقبلات",
        subtitle: "Parfaits pour accompagner votre repas",
        items: [
            { name: "French Fries", description: "Golden crispy fries with seasoning", price: 399 },
            { name: "Large Fries", description: "Extra portion of our delicious fries", price: 549 },
            { name: "Onion Rings", description: "Crispy battered onion rings", price: 499 },
            { name: "Mozzarella Sticks", description: "Breaded mozzarella with marinara dip", price: 699 },
            { name: "Coleslaw", description: "Fresh creamy coleslaw", price: 299 }
        ]
    },
    drinks: {
        title: "Boissons / مشروبات",
        subtitle: "Boissons rafraichissantes",
        items: [
            { name: "Soft Drink", description: "Coca-Cola, Sprite, Fanta, or Diet Coke", price: 249 },
            { name: "Large Soft Drink", description: "Extra large refreshing soda", price: 349 },
            { name: "Milkshake", description: "Vanilla, Chocolate, or Strawberry", price: 599 },
            { name: "Fresh Juice", description: "Orange, Apple, or Mixed Berry", price: 449 }
        ]
    },
    desserts: {
        title: "Desserts / حلويات",
        subtitle: "Douceurs pour finir votre repas",
        items: [
            { name: "Ice Cream Sundae", description: "Vanilla ice cream with chocolate sauce and whipped cream", price: 499 },
            { name: "Brownie", description: "Warm chocolate brownie with ice cream", price: 599 },
            { name: "Apple Pie", description: "Classic apple pie served warm", price: 449 }
        ]
    }
};

// DOM Elements
const itemsModal = document.getElementById('itemsModal');
const itemsModalClose = document.getElementById('itemsModalClose');
const categoryTitle = document.getElementById('categoryTitle');
const categorySubtitle = document.getElementById('categorySubtitle');
const itemsList = document.getElementById('itemsList');

// Category Card Click - Show Items Modal
const categoryCards = document.querySelectorAll('.category-card');

categoryCards.forEach(card => {
    card.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        openItemsModal(category);
    });
});

function openItemsModal(category) {
    const data = menuData[category];
    if (!data) return;
    
    categoryTitle.textContent = data.title;
    categorySubtitle.textContent = data.subtitle;
    
    // Clear previous items
    itemsList.innerHTML = '';
    
    // Add items with stagger animation
    data.items.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'menu-item';
        itemEl.style.opacity = '0';
        itemEl.style.transform = 'translateY(20px)';
        
        itemEl.innerHTML = `
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
            </div>
            <div class="item-price-container">
                <span class="price-label">Prix</span>
                <span class="item-price">${item.price} DA</span>
            </div>
        `;
        
        itemsList.appendChild(itemEl);
        
        // Stagger animation
        setTimeout(() => {
            itemEl.style.transition = 'all 0.4s ease';
            itemEl.style.opacity = '1';
            itemEl.style.transform = 'translateY(0)';
        }, index * 80);
    });
    
    itemsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeItemsModal() {
    itemsModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Modal Close Handlers
itemsModalClose.addEventListener('click', closeItemsModal);

document.querySelector('.modal-backdrop').addEventListener('click', closeItemsModal);

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && itemsModal.classList.contains('active')) {
        closeItemsModal();
    }
});

// Smooth scroll for nav links
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// Add scroll-based navbar background enhancement
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 8px 32px rgba(255, 122, 0, 0.3)';
    } else {
        navbar.style.boxShadow = '0 8px 32px rgba(255, 122, 0, 0.15)';
    }
});

// Entrance animation on page load
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.6s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add parallax effect to gradient orbs on mouse move
document.addEventListener('mousemove', function(e) {
    const orbs = document.querySelectorAll('.gradient-orb');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 15;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        orb.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Parallax effect for blurred food images
document.addEventListener('mousemove', function(e) {
    const foodImages = document.querySelectorAll('.blurred-food-img');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    foodImages.forEach((img, index) => {
        const speed = (index + 1) * 10;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        img.style.transform = `translate(${x}px, ${y}px) rotate(${(index % 2 === 0 ? 1 : -1) * (mouseX * 3)}deg) scale(${1 + mouseX * 0.05})`;
    });
});

// Parallax effect on hero background
document.addEventListener('mousemove', function(e) {
    const heroBackground = document.querySelector('.hero-background-image');
    if (heroBackground) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const moveX = (mouseX - 0.5) * 30;
        const moveY = (mouseY - 0.5) * 30;
        
        heroBackground.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
    }
});