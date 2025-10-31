// ---------- Greeting ----------
const hour = new Date().getHours();
const greetingElement = document.getElementById("greeting");

if (hour < 12) {
    greetingElement.textContent = "Good Morning!";
} else if (hour < 15) {
    greetingElement.textContent = "Hey! I think we are in class!";
} else {
    greetingElement.textContent = "Welcome!";
}

// ---------- Inventory ----------
let inventory = [
    { name: "Healing Potion", type: "potion", price: 10, quantity: 5, description: "Restores 50 HP" },
    { name: "Magic Wand", type: "wand", price: 50, quantity: 2, description: "Casts spells" },
    { name: "Invisibility Cloak", type: "cloak", price: 100, quantity: 1, description: "Makes wearer invisible" },
    { name: "Phoenix Feather", type: "material", price: 30, quantity: 3, description: "Rare wand core material" },
    { name: "Dragon Egg", type: "rare", price: 200, quantity: 1, description: "Hatches into a baby dragon" },
    { name: "Guitar", type: "instrument", price: 75, quantity: 4, description: "Acoustic guitar" },
    { name: "Harmonica", type: "instrument", price: 20, quantity: 10, description: "Blues harmonica" },
    { name: "Mana Potion", type: "potion", price: 12, quantity: 6, description: "Restores 50 MP" }
];

// Display all items
function listItems(items = inventory) {
    const container = document.getElementById("inventoryList");
    container.innerHTML = "";

    items.forEach(item => {
        const div = document.createElement("div");
        div.className = "item";
        div.innerHTML = `<strong>${item.name}</strong> (${item.type}) - $${item.price}, Qty: ${item.quantity} <br> ${item.description} <button onclick="removeItem('${item.name}')">Remove</button>`;
        container.appendChild(div);
    });
}

// Add item from input fields
function addItemFromInput() {
    const newItem = {
        name: document.getElementById("itemName").value,
        type: document.getElementById("itemType").value,
        price: Number(document.getElementById("itemPrice").value),
        quantity: Number(document.getElementById("itemQuantity").value),
        description: document.getElementById("itemDescription").value
    };

    if (!newItem.name || !newItem.type || isNaN(newItem.price) || isNaN(newItem.quantity)) {
        alert("Please fill in all fields correctly!");
        return;
    }

    inventory.push(newItem);
    listItems();
}

// Remove item by name
function removeItem(itemName) {
    inventory = inventory.filter(item => item.name.toLowerCase() !== itemName.toLowerCase());
    listItems();
}

// Search items
function searchItemsFromInput() {
    const query = document.getElementById("searchQuery").value.toLowerCase();
    const results = inventory.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.type.toLowerCase().includes(query)
    );
    listItems(results);
}

// Calculate total inventory value
function calculateTotalValue() {
    const total = inventory.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById("totalValue").textContent = `Total Inventory Value: $${total}`;
}

// Initialize inventory display
listItems();
