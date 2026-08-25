import { seedUsers, seedProducts, seedServices, seedImpact, sampleScans } from '../data/seedData.js';

// In-Memory state store with initial seed data
class EcoXStore {
  constructor() {
    this.users = [...seedUsers];
    this.products = [...seedProducts];
    this.services = [...seedServices];
    this.impact = JSON.parse(JSON.stringify(seedImpact));
    this.recommendations = [];
    this.orders = [
      {
        _id: "ord_101",
        userId: "usr_001",
        items: [
          {
            product: seedProducts[0],
            quantity: 1,
            price: 699.00
          }
        ],
        totalAmount: 699.00,
        ecoPointsEarned: 70,
        co2SavedKg: 312,
        status: "Delivered",
        paymentMethod: "Razorpay (Online)",
        createdAt: "2024-03-20T10:30:00.000Z"
      }
    ];
  }

  // Users
  findUserByEmail(email) {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  findUserById(id) {
    return this.users.find(u => u._id === id || u.id === id);
  }

  createUser(userData) {
    const newUser = {
      _id: `usr_${Date.now()}`,
      ...userData,
      sustainabilityPoints: userData.sustainabilityPoints || 100,
      tier: "Eco Seedling",
      joinedDate: new Date().toISOString().split('T')[0],
      co2SavedKg: 0,
      itemsReused: 0,
      treesEquivalent: 0,
      role: userData.role || "user"
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUserPoints(userId, pointsToAdd, co2Kg = 0) {
    const user = this.findUserById(userId);
    if (user) {
      user.sustainabilityPoints = (user.sustainabilityPoints || 0) + pointsToAdd;
      user.co2SavedKg = Number(((user.co2SavedKg || 0) + co2Kg).toFixed(1));
      user.itemsReused = (user.itemsReused || 0) + 1;
      user.treesEquivalent = Number(((user.treesEquivalent || 0) + (co2Kg / 20)).toFixed(1));
      
      if (user.sustainabilityPoints > 2000) user.tier = "Planet Champion";
      else if (user.sustainabilityPoints > 1000) user.tier = "Eco Guardian";
      else if (user.sustainabilityPoints > 500) user.tier = "Green Pioneer";
    }
    return user;
  }

  // Products
  getProducts({ search, category, condition, minScore, minPrice, maxPrice, sort }) {
    let filtered = [...this.products];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (condition && condition !== 'All') {
      filtered = filtered.filter(p => p.condition.toLowerCase() === condition.toLowerCase());
    }

    if (minScore) {
      filtered = filtered.filter(p => p.sustainabilityScore >= Number(minScore));
    }

    if (minPrice) {
      filtered = filtered.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter(p => p.price <= Number(maxPrice));
    }

    if (sort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'eco-score') {
      filtered.sort((a, b) => b.sustainabilityScore - a.sustainabilityScore);
    }

    return filtered;
  }

  getProductById(id) {
    return this.products.find(p => p._id === id || p.id === id);
  }

  createProduct(productData) {
    const newProduct = {
      _id: `prod_${Date.now()}`,
      ...productData,
      sustainabilityScore: productData.sustainabilityScore || 90,
      co2OffsetKg: productData.co2OffsetKg || 25,
      stock: productData.stock || 1,
      createdAt: new Date().toISOString()
    };
    this.products.unshift(newProduct);
    return newProduct;
  }

  // Recommendations
  addRecommendation(recData) {
    const rec = {
      _id: `rec_${Date.now()}`,
      ...recData,
      createdAt: new Date().toISOString()
    };
    this.recommendations.unshift(rec);
    return rec;
  }

  getUserRecommendations(userId) {
    return this.recommendations.filter(r => r.userId === userId);
  }

  // Impact
  getImpact() {
    return this.impact;
  }

  recordImpact({ co2Kg = 10, wasteKg = 2, productsCount = 1 }) {
    this.impact.global.co2SavedKg += co2Kg;
    this.impact.global.wasteReducedKg += wasteKg;
    this.impact.global.productsReused += productsCount;
    this.impact.global.treesEquivalent = Number((this.impact.global.co2SavedKg / 20).toFixed(0));
    return this.impact;
  }

  // Orders
  createOrder(orderData) {
    const newOrder = {
      _id: `ord_${Date.now()}`,
      ...orderData,
      createdAt: new Date().toISOString()
    };
    this.orders.unshift(newOrder);

    // Update global impact
    const totalCo2 = orderData.items.reduce((acc, item) => acc + (item.product.co2OffsetKg || 10) * item.quantity, 0);
    this.recordImpact({ co2Kg: totalCo2, wasteKg: 3 * orderData.items.length, productsCount: orderData.items.length });

    // Update user points if user exists
    if (orderData.userId) {
      const points = Math.round(orderData.totalAmount * 0.1);
      this.updateUserPoints(orderData.userId, points, totalCo2);
    }

    return newOrder;
  }

  getUserOrders(userId) {
    return this.orders.filter(o => o.userId === userId);
  }
}

export const dbStore = new EcoXStore();
