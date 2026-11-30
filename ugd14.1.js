class Coffee {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 15000 : 22000;
  }

  describe() {
    return `Coffee ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class Tea {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 12000 : 18000;
  }

  describe() {
    return `Tea ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class DrinkFactory {
  static createDrink(type, name, size) {
    const normalizedSize = typeof size === "string" ? size.toLowerCase() : "";
    if (normalizedSize !== "small" && normalizedSize !== "large") {
      throw new Error("Invalid size!");
    }

    const normalizedType = typeof type === "string" ? type.toLowerCase() : "";
    if (normalizedType === "coffee") {
      return new Coffee(name, normalizedSize);
    }
    if (normalizedType === "tea") {
      return new Tea(name, normalizedSize);
    }

    throw new Error("Unknown drink type!");
  }
}

class OrderManager {
  static instance = null;

  constructor() {
    if (OrderManager.instance) {
      return OrderManager.instance;
    }
    this.orders = [];
    OrderManager.instance = this;
  }

  addOrder(drink) {
    this.orders.push(drink);
  }

  printReceipt() {
    for (const order of this.orders) {
      console.log(order.describe());
    }

    const totalOrders = this.orders.length;
    const subtotal = this.orders.reduce((sum, item) => sum + item.price, 0);
    const discount = totalOrders >= 2 ? subtotal * 0.1 : 0;
    const totalPay = subtotal - discount;

    console.log(`Total pesanan: ${totalOrders}`);
    console.log(`Subtotal: Rp${subtotal}`);
    console.log(`Diskon (10%): Rp${discount}`);
    console.log(`Total bayar: Rp${totalPay}`);
  }
}

const factory = DrinkFactory;
const m1 = new OrderManager();
const m2 = new OrderManager();

console.log(`Singleton valid: ${m1 === m2}`);

m1.addOrder(factory.createDrink("coffee", "Latte", "large"));
m2.addOrder(factory.createDrink("TEA", "Lemon", "small"));

try {
  factory.createDrink("juice", "Mango", "small");
} catch (err) {
  console.log(`Error: ${err.message}`);
}

try {
  factory.createDrink("tea", "Lemon", "medium");
} catch (err) {
  console.log(`Error: ${err.message}`);
}

m1.printReceipt();