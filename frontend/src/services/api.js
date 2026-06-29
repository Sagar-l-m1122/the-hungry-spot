import axios from 'axios';

// Base Axios instance
const API_URL = '/api';
const client = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach admin token
client.interceptors.request.use((config) => {
  const adminInfo = localStorage.getItem('ths_admin_info');
  if (adminInfo) {
    const { token } = JSON.parse(adminInfo);
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Check if backend is available
let useBackend = false;

const checkBackendStatus = async () => {
  try {
    const response = await axios.get(`${API_URL}/health`, { timeout: 1500 });
    if (response.data && response.data.status === 'ok') {
      useBackend = true;
      console.log('Connected to Backend API. Running in live database mode.');
    }
  } catch (err) {
    console.warn('Backend API not reachable. Falling back to frontend LocalStorage mode.');
    useBackend = false;
  }
};

// Execute health check on import
checkBackendStatus().catch(() => {});

// Default Menu Items Data
const DEFAULT_MENU = [
  // Pizzas
  { id: 'p1', name: 'Margherita Pizza', description: 'Classic cheese and tomato pizza with basil toppings', price: 249, category: 'pizzas', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'p2', name: 'Farmhouse Pizza', description: 'Crisp capsicum, sweet corn, mushrooms, and sliced tomatoes', price: 299, category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'p3', name: 'Paneer Pizza', description: 'Spiced paneer cubes, red onions, capsicum, and golden corn', price: 329, category: 'pizzas', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'p4', name: 'Veg Loaded Pizza', description: 'Every veg topping in the house with triple cheese burst', price: 349, category: 'pizzas', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'p5', name: 'Cheese Burst Pizza', description: 'Filled with liquid cheese in the crust and loaded with mozzarella', price: 369, category: 'pizzas', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'p6', name: 'Chicken Pizza', description: 'Fresh shredded chicken breast, onions, bell pepper, and cheese', price: 329, category: 'pizzas', image: 'https://images.unsplash.com/photo-1594007654729-407ededc414a?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },
  { id: 'p7', name: 'Chicken Tikka Pizza', description: 'Succulent tandoori chicken tikka chunks with red onions and green chilies', price: 359, category: 'pizzas', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },
  { id: 'p8', name: 'BBQ Chicken Pizza', description: 'Smoky BBQ chicken, golden corn, and drizzle of BBQ sauce', price: 369, category: 'pizzas', image: 'https://images.unsplash.com/photo-1594007654729-407ededc414a?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },
  
  // Burgers
  { id: 'b1', name: 'Classic Veg Burger', description: 'Crispy vegetable patty with lettuce, tomatoes, and mayo', price: 99, category: 'burgers', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'b2', name: 'Cheese Burger', description: 'Veg patty topped with dynamic melted double cheese slices', price: 129, category: 'burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'b3', name: 'Paneer Burger', description: 'Thick crispy paneer slab topped with tandoori sauce and coleslaw', price: 159, category: 'burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'b4', name: 'Chicken Burger', description: 'Juicy minced chicken patty, crunchy onion rings, and thousand island sauce', price: 149, category: 'burgers', image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },
  { id: 'b5', name: 'Crispy Chicken Burger', description: 'Breaded crispy fried chicken thigh fillet with fresh lettuce and spicy mayo', price: 169, category: 'burgers', image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },

  // Sandwiches
  { id: 's1', name: 'Veg Sandwich', description: 'Fresh cucumber, tomato, potato slices with green chutney', price: 89, category: 'sandwiches', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 's2', name: 'Grilled Cheese Sandwich', description: 'Stuffed with mozzarella and cheddar cheese, grilled in butter', price: 119, category: 'sandwiches', image: 'https://images.unsplash.com/photo-1475090169767-40ed8d18a67d?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 's3', name: 'Paneer Grilled Sandwich', description: 'Shredded paneer, green chutney, and onions grilled to perfection', price: 149, category: 'sandwiches', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 's4', name: 'Chicken Cheese Sandwich', description: 'Shredded chicken in rich cream sauce with melted cheddar cheese layers', price: 169, category: 'sandwiches', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },

  // Fries & Snacks
  { id: 'sn1', name: 'Classic Salted Fries', description: 'Golden crispy salted potato fries served with tomato ketchup', price: 99, category: 'snacks', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'sn2', name: 'Peri Peri Fries', description: 'Crispy fries tossed in hot and spicy peri-peri spice mix', price: 119, category: 'snacks', image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'sn3', name: 'Garlic Bread with Cheese', description: 'Fresh toasted baguette slices with garlic butter and melted mozzarella', price: 139, category: 'snacks', image: 'https://images.unsplash.com/photo-1573145959956-e9fae6b8845d?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'sn4', name: 'Hot Chicken Wings (6 Pcs)', description: 'Crispy chicken wings glazed in spicy BBQ and hot wing sauce', price: 189, category: 'snacks', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },

  // Continental
  { id: 'c1', name: 'White Sauce Pasta', description: 'Penne pasta tossed in rich, creamy bechamel cheese sauce with bell peppers', price: 219, category: 'continental', image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'c2', name: 'Red Sauce Pasta', description: 'Tangy and spicy arabbiata tomato sauce with herbs, garlic, and olives', price: 199, category: 'continental', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'c3', name: 'Chicken Alfredo Pasta', description: 'Penne and grilled chicken strips in gourmet garlic cream parmesan sauce', price: 269, category: 'continental', image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },
  { id: 'c4', name: 'Veg Sizzler', description: 'Grilled paneer, sautéed veggies, French fries, herb rice served on hot sizzler plate', price: 349, category: 'continental', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },

  // Non-Veg Specials
  { id: 'nv1', name: 'Chicken Popcorn', description: 'Bite-sized crispy, seasoned chicken fritters served with hot garlic dip', price: 169, category: 'specials', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },
  { id: 'nv2', name: 'Crispy Chicken Strips', description: 'Tender chicken breast strips breaded and golden fried, served with honey mustard', price: 189, category: 'specials', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },
  { id: 'nv3', name: 'Chicken Lollipop (6 Pcs)', description: 'Classic spiced chicken drumettes fried and tossed in hot schezwan sauce', price: 219, category: 'specials', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80', isVeg: false, isAvailable: true },

  // Juices & Beverages
  { id: 'd1', name: 'Orange Fresh Juice', description: '100% natural freshly squeezed orange juice with pulp', price: 99, category: 'beverages', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'd2', name: 'Virgin Mojito', description: 'Classic mocktail of lime juice, sugar syrup, mint leaves, and club soda', price: 129, category: 'beverages', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'd3', name: 'Oreo Milkshake', description: 'Creamy vanilla ice cream blended with milk and crunchy Oreo cookies', price: 149, category: 'beverages', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'd4', name: 'Premium Cold Coffee', description: 'Rich espresso shot blended with chilled milk and chocolate syrup scoop', price: 139, category: 'beverages', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'd5', name: 'Masala Tea', description: 'Authentic Indian tea brewed with milk, cardamom, ginger, and cloves', price: 49, category: 'beverages', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },

  // Desserts
  { id: 'ds1', name: 'Brownie with Ice Cream', description: 'Warm sizzling chocolate brownie served with a scoop of vanilla bean ice cream', price: 159, category: 'desserts', image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'ds2', name: 'Chocolate Lava Cake', description: 'Rich chocolate cake with a molten warm lava core bursting open', price: 149, category: 'desserts', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
  { id: 'ds3', name: 'New York Cheesecake', description: 'Gourmet baked cheesecake slice topped with fresh blueberry glaze syrup', price: 189, category: 'desserts', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80', isVeg: true, isAvailable: true },
];

// Default Offers
const DEFAULT_OFFERS = [
  { id: 'o1', title: 'Double Pizza Feast', description: 'Get any 2 medium Veg/Non-Veg Pizzas + 1 Medium Fries + 2 Cold Drinks', price: 699, originalPrice: 850, code: 'FEAST699', active: true, badge: 'WEEKEND OFFER', items: ['2 Pizzas', 'Fries', '2 Cold Drinks'] },
  { id: 'o2', title: 'Burger Combo Deal', description: 'Choose any 2 Burgers + 1 Medium Classic Fries + 1 Virgin Mojito Mocktail', price: 499, originalPrice: 620, code: 'BURGER499', active: true, badge: 'BUY 1 GET 1', items: ['2 Burgers', 'Fries', 'Mocktail'] },
  { id: 'o3', title: 'Chicken Pizza Combo', description: 'Get 1 Chicken Pizza + 1 Hot Chicken Wings + 1 Cold Coffee', price: 599, originalPrice: 750, code: 'CHICKEN599', active: true, badge: 'LIMITED TIME', items: ['Chicken Pizza', 'Wings', 'Cold Coffee'] },
  { id: 'o4', title: 'Pasta Combo Combo', description: 'Choose 1 Pasta + 1 Cheesy Garlic Bread + 1 Orange Fresh Juice', price: 399, originalPrice: 520, code: 'PASTA399', active: true, badge: 'FESTIVAL DEAL', items: ['Pasta', 'Garlic Bread', 'Juice'] },
];

// Default Reviews
const DEFAULT_REVIEWS = [
  { id: 'r1', name: 'Rahul Sharma', rating: 5, comment: 'The Farmhouse Pizza is an absolute masterpiece! Stuffed with cheese and loaded with toppings. The ambiance is so luxurious. Best café in town!', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Rahul', active: true, createdAt: new Date().toISOString() },
  { id: 'r2', name: 'Neha Gupta', rating: 5, comment: 'Best Cold Coffee I have ever had! Also, the staff is very polite. Table reservation was extremely quick and smooth. Highly recommended!', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Neha', active: true, createdAt: new Date().toISOString() },
  { id: 'r3', name: 'Aman Verma', rating: 4, comment: 'Loved the peri peri fries and chicken burgers. Ordering on WhatsApp is super convenient. Quick delivery and beautiful packaging.', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aman', active: true, createdAt: new Date().toISOString() },
];

// Helper to initialize local storage
const initLocalStorage = () => {
  if (!localStorage.getItem('ths_menu')) {
    localStorage.setItem('ths_menu', JSON.stringify(DEFAULT_MENU));
  }
  if (!localStorage.getItem('ths_offers')) {
    localStorage.setItem('ths_offers', JSON.stringify(DEFAULT_OFFERS));
  }
  if (!localStorage.getItem('ths_reviews')) {
    localStorage.setItem('ths_reviews', JSON.stringify(DEFAULT_REVIEWS));
  }
  if (!localStorage.getItem('ths_reservations')) {
    localStorage.setItem('ths_reservations', JSON.stringify([]));
  }
  if (!localStorage.getItem('ths_inquiries')) {
    localStorage.setItem('ths_inquiries', JSON.stringify([]));
  }
  if (!localStorage.getItem('ths_orders')) {
    localStorage.setItem('ths_orders', JSON.stringify([]));
  }
  if (!localStorage.getItem('ths_admins')) {
    localStorage.setItem('ths_admins', JSON.stringify([{ username: 'admin', password: 'adminpassword' }]));
  }
};

initLocalStorage();

// Mock Delay Helper
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// --- API IMPLEMENTATION ---

export const menuAPI = {
  getAll: async () => {
    if (useBackend) {
      const response = await client.get('/menu');
      return response.data;
    } else {
      await delay();
      return JSON.parse(localStorage.getItem('ths_menu'));
    }
  },
  create: async (itemData) => {
    if (useBackend) {
      const response = await client.post('/menu', itemData);
      return response.data;
    } else {
      await delay();
      const menu = JSON.parse(localStorage.getItem('ths_menu'));
      const newItem = { ...itemData, id: 'm_' + Date.now() };
      menu.push(newItem);
      localStorage.setItem('ths_menu', JSON.stringify(menu));
      return newItem;
    }
  },
  update: async (id, itemData) => {
    if (useBackend) {
      const response = await client.put(`/menu/${id}`, itemData);
      return response.data;
    } else {
      await delay();
      const menu = JSON.parse(localStorage.getItem('ths_menu'));
      const index = menu.findIndex(item => item.id === id || item._id === id);
      if (index !== -1) {
        menu[index] = { ...menu[index], ...itemData };
        localStorage.setItem('ths_menu', JSON.stringify(menu));
        return menu[index];
      }
      throw new Error('Item not found');
    }
  },
  delete: async (id) => {
    if (useBackend) {
      await client.delete(`/menu/${id}`);
      return id;
    } else {
      await delay();
      let menu = JSON.parse(localStorage.getItem('ths_menu'));
      menu = menu.filter(item => item.id !== id && item._id !== id);
      localStorage.setItem('ths_menu', JSON.stringify(menu));
      return id;
    }
  }
};

export const offersAPI = {
  getAll: async () => {
    if (useBackend) {
      const response = await client.get('/offers');
      return response.data;
    } else {
      await delay();
      return JSON.parse(localStorage.getItem('ths_offers'));
    }
  },
  create: async (offerData) => {
    if (useBackend) {
      const response = await client.post('/offers', offerData);
      return response.data;
    } else {
      await delay();
      const offers = JSON.parse(localStorage.getItem('ths_offers'));
      const newOffer = { ...offerData, id: 'o_' + Date.now() };
      offers.push(newOffer);
      localStorage.setItem('ths_offers', JSON.stringify(offers));
      return newOffer;
    }
  },
  update: async (id, offerData) => {
    if (useBackend) {
      const response = await client.put(`/offers/${id}`, offerData);
      return response.data;
    } else {
      await delay();
      const offers = JSON.parse(localStorage.getItem('ths_offers'));
      const index = offers.findIndex(o => o.id === id || o._id === id);
      if (index !== -1) {
        offers[index] = { ...offers[index], ...offerData };
        localStorage.setItem('ths_offers', JSON.stringify(offers));
        return offers[index];
      }
      throw new Error('Offer not found');
    }
  },
  delete: async (id) => {
    if (useBackend) {
      await client.delete(`/offers/${id}`);
      return id;
    } else {
      await delay();
      let offers = JSON.parse(localStorage.getItem('ths_offers'));
      offers = offers.filter(o => o.id !== id && o._id !== id);
      localStorage.setItem('ths_offers', JSON.stringify(offers));
      return id;
    }
  }
};

export const reservationAPI = {
  getAll: async () => {
    if (useBackend) {
      const response = await client.get('/reservations');
      return response.data;
    } else {
      await delay();
      return JSON.parse(localStorage.getItem('ths_reservations'));
    }
  },
  create: async (resData) => {
    if (useBackend) {
      const response = await client.post('/reservations', resData);
      return response.data;
    } else {
      await delay();
      const reservations = JSON.parse(localStorage.getItem('ths_reservations'));
      const newRes = { ...resData, id: 'r_' + Date.now(), status: 'pending', createdAt: new Date().toISOString() };
      reservations.push(newRes);
      localStorage.setItem('ths_reservations', JSON.stringify(reservations));
      return newRes;
    }
  },
  updateStatus: async (id, status) => {
    if (useBackend) {
      const response = await client.put(`/reservations/${id}/status`, { status });
      return response.data;
    } else {
      await delay();
      const reservations = JSON.parse(localStorage.getItem('ths_reservations'));
      const index = reservations.findIndex(r => r.id === id || r._id === id);
      if (index !== -1) {
        reservations[index].status = status;
        localStorage.setItem('ths_reservations', JSON.stringify(reservations));
        return reservations[index];
      }
      throw new Error('Reservation not found');
    }
  },
  delete: async (id) => {
    if (useBackend) {
      await client.delete(`/reservations/${id}`);
      return id;
    } else {
      await delay();
      let reservations = JSON.parse(localStorage.getItem('ths_reservations'));
      reservations = reservations.filter(r => r.id !== id && r._id !== id);
      localStorage.setItem('ths_reservations', JSON.stringify(reservations));
      return id;
    }
  }
};

export const reviewsAPI = {
  getActive: async () => {
    if (useBackend) {
      const response = await client.get('/reviews');
      return response.data;
    } else {
      await delay();
      const reviews = JSON.parse(localStorage.getItem('ths_reviews'));
      return reviews.filter(r => r.active);
    }
  },
  getAllAdmin: async () => {
    if (useBackend) {
      const response = await client.get('/reviews/admin');
      return response.data;
    } else {
      await delay();
      return JSON.parse(localStorage.getItem('ths_reviews'));
    }
  },
  create: async (reviewData) => {
    if (useBackend) {
      const response = await client.post('/reviews', reviewData);
      return response.data;
    } else {
      await delay();
      const reviews = JSON.parse(localStorage.getItem('ths_reviews'));
      const newReview = {
        ...reviewData,
        id: 'rev_' + Date.now(),
        avatar: reviewData.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(reviewData.name)}`,
        active: true,
        createdAt: new Date().toISOString()
      };
      reviews.push(newReview);
      localStorage.setItem('ths_reviews', JSON.stringify(reviews));
      return newReview;
    }
  },
  updateStatus: async (id, active) => {
    if (useBackend) {
      const response = await client.put(`/reviews/${id}/status`, { active });
      return response.data;
    } else {
      await delay();
      const reviews = JSON.parse(localStorage.getItem('ths_reviews'));
      const index = reviews.findIndex(r => r.id === id || r._id === id);
      if (index !== -1) {
        reviews[index].active = active;
        localStorage.setItem('ths_reviews', JSON.stringify(reviews));
        return reviews[index];
      }
      throw new Error('Review not found');
    }
  },
  delete: async (id) => {
    if (useBackend) {
      await client.delete(`/reviews/${id}`);
      return id;
    } else {
      await delay();
      let reviews = JSON.parse(localStorage.getItem('ths_reviews'));
      reviews = reviews.filter(r => r.id !== id && r._id !== id);
      localStorage.setItem('ths_reviews', JSON.stringify(reviews));
      return id;
    }
  }
};

export const inquiriesAPI = {
  getAll: async () => {
    if (useBackend) {
      const response = await client.get('/inquiries');
      return response.data;
    } else {
      await delay();
      return JSON.parse(localStorage.getItem('ths_inquiries'));
    }
  },
  create: async (inqData) => {
    if (useBackend) {
      const response = await client.post('/inquiries', inqData);
      return response.data;
    } else {
      await delay();
      const inquiries = JSON.parse(localStorage.getItem('ths_inquiries'));
      const newInq = { ...inqData, id: 'inq_' + Date.now(), isRead: false, createdAt: new Date().toISOString() };
      inquiries.push(newInq);
      localStorage.setItem('ths_inquiries', JSON.stringify(inquiries));
      return newInq;
    }
  },
  markRead: async (id) => {
    if (useBackend) {
      const response = await client.put(`/inquiries/${id}/read`);
      return response.data;
    } else {
      await delay();
      const inquiries = JSON.parse(localStorage.getItem('ths_inquiries'));
      const index = inquiries.findIndex(i => i.id === id || i._id === id);
      if (index !== -1) {
        inquiries[index].isRead = true;
        localStorage.setItem('ths_inquiries', JSON.stringify(inquiries));
        return inquiries[index];
      }
      throw new Error('Inquiry not found');
    }
  },
  delete: async (id) => {
    if (useBackend) {
      await client.delete(`/inquiries/${id}`);
      return id;
    } else {
      await delay();
      let inquiries = JSON.parse(localStorage.getItem('ths_inquiries'));
      inquiries = inquiries.filter(i => i.id !== id && i._id !== id);
      localStorage.setItem('ths_inquiries', JSON.stringify(inquiries));
      return id;
    }
  }
};

export const ordersAPI = {
  getAll: async () => {
    if (useBackend) {
      const response = await client.get('/orders');
      return response.data;
    } else {
      await delay();
      return JSON.parse(localStorage.getItem('ths_orders'));
    }
  },
  create: async (orderData) => {
    if (useBackend) {
      const response = await client.post('/orders', orderData);
      return response.data;
    } else {
      await delay();
      const orders = JSON.parse(localStorage.getItem('ths_orders'));
      const newOrder = {
        ...orderData,
        id: 'ord_' + Date.now(),
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      orders.push(newOrder);
      localStorage.setItem('ths_orders', JSON.stringify(orders));
      return newOrder;
    }
  },
  updateStatus: async (id, status) => {
    if (useBackend) {
      const response = await client.put(`/orders/${id}/status`, { status });
      return response.data;
    } else {
      await delay();
      const orders = JSON.parse(localStorage.getItem('ths_orders'));
      const index = orders.findIndex(o => o.id === id || o._id === id);
      if (index !== -1) {
        orders[index].status = status;
        localStorage.setItem('ths_orders', JSON.stringify(orders));
        return orders[index];
      }
      throw new Error('Order not found');
    }
  },
  delete: async (id) => {
    if (useBackend) {
      await client.delete(`/orders/${id}`);
      return id;
    } else {
      await delay();
      let orders = JSON.parse(localStorage.getItem('ths_orders'));
      orders = orders.filter(o => o.id !== id && o._id !== id);
      localStorage.setItem('ths_orders', JSON.stringify(orders));
      return id;
    }
  }
};

export const authAPI = {
  login: async (username, password) => {
    if (useBackend) {
      const response = await client.post('/auth/login', { username, password });
      return response.data;
    } else {
      await delay(500);
      const admins = JSON.parse(localStorage.getItem('ths_admins') || '[]');
      const match = admins.find(a => a.username === username && a.password === password);
      
      if (match) {
        const adminData = {
          _id: 'mock_admin_' + username,
          username: username,
          token: 'mock_jwt_token_for_hungry_spot_admin_' + username
        };
        localStorage.setItem('ths_admin_info', JSON.stringify(adminData));
        return adminData;
      }
      throw new Error('Invalid admin credentials');
    }
  },
  register: async (username, password) => {
    if (useBackend) {
      const response = await client.post('/auth/register', { username, password });
      return response.data;
    } else {
      await delay(500);
      const admins = JSON.parse(localStorage.getItem('ths_admins') || '[]');
      const match = admins.find(a => a.username === username);
      if (match) {
        throw new Error('Admin username already exists');
      }
      const newAdmin = { username, password };
      admins.push(newAdmin);
      localStorage.setItem('ths_admins', JSON.stringify(admins));
      
      const adminData = {
        _id: 'mock_admin_' + username,
        username: username,
        token: 'mock_jwt_token_for_hungry_spot_admin_' + username
      };
      localStorage.setItem('ths_admin_info', JSON.stringify(adminData));
      return adminData;
    }
  },
  checkStatus: () => {
    return useBackend;
  }
};
