interface Product {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

class ShoppingCart {
    private cart: Product[] = [];

    // Add item to cart
    public addItem(id: number, name: string, price: number, quantity: number): void {
        const newProduct: Product = {
            id,
            name,
            price,
            quantity
        };

        this.cart.push(newProduct);
        console.log(`Added "${name}" to cart.`);
    }

    // Remove item by ID
    public removeItem(id: number): void {
        const index = this.cart.findIndex(product => product.id === id);

        if (index !== -1) {
            console.log(`Removed "${this.cart[index].name}" from cart.`);
            this.cart.splice(index, 1);
        } else {
            console.log("Product not found.");
        }
    }

    // Search product by name (Linear Search)
    public searchByName(targetName: string): Product | null {
        for (let i = 0; i < this.cart.length; i++) {
            if (this.cart[i].name.toLowerCase() === targetName.toLowerCase()) {
                return this.cart[i];
            }
        }

        return null;
    }

    // Sort products by price (Highest to Lowest)
    public sortByPrice(): void {
        this.cart.sort((a, b) => b.price - a.price);
    }

    // Calculate total price
    public getTotalPrice(): number {
        let total = 0;

        for (let i = 0; i < this.cart.length; i++) {
            total += this.cart[i].price * this.cart[i].quantity;
        }

        return total;
    }

    // Display all items
    public displayCart(): void {
        console.log("\n------ Shopping Cart ------");

        this.cart.forEach(product => {
            console.log(
                `[ID: ${product.id}] ${product.name} | Price: ₦${product.price} | Quantity: ${product.quantity}`
            );
        });

        console.log("---------------------------");
    }
}

// =========================
// Create Shopping Cart
// =========================

const cart = new ShoppingCart();

// Add products
cart.addItem(1, "Laptop", 850000, 1);
cart.addItem(2, "Mouse", 15000, 2);
cart.addItem(3, "Keyboard", 35000, 1);
cart.addItem(4, "Monitor", 120000, 2);
cart.addItem(5, "USB Cable", 5000, 3);
cart.addItem(6, "Headphones", 45000, 1);

// Display products
cart.displayCart();

// Search product
const foundProduct = cart.searchByName("Monitor");
console.log("\nSearch Result:");
console.log(foundProduct);

// Sort by price
console.log("\nSorting by Price...");
cart.sortByPrice();
cart.displayCart();

// Total price
console.log(`\nTotal Cart Price: ₦${cart.getTotalPrice()}`);

// Remove product
cart.removeItem(2);

console.log("\nAfter Removing Product:");
cart.displayCart();

console.log(`\nUpdated Total Price: ₦${cart.getTotalPrice()}`);