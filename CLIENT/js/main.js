// MyCal - JavaScript Logic

// Mock Database
const FOOD_DATABASE = [
  {
    id: '1',
    name: 'סלט ירקות טרי',
    calories: 50,
    imageUrl: 'https://images.unsplash.com/photo-1677653805080-59c57727c84e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkfGVufDF8fHx8MTc2MjAyMzQ5Mnww&ixlib=rb-4.1.0&q=80&w=400',
  },
  {
    id: '2',
    name: 'חזה עוף בגריל',
    calories: 165,
    imageUrl: 'https://images.unsplash.com/photo-1712579733874-c3a79f0f9d12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbnxlbnwxfHx8fDE3NjIwMjcyODh8MA&ixlib=rb-4.1.0&q=80&w=400',
  },
  {
    id: '3',
    name: 'אורז מלא',
    calories: 110,
    imageUrl: 'https://images.unsplash.com/photo-1613728913341-8f29b02b8253?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93biUyMHJpY2V8ZW58MXx8fHwxNzYxOTc2NTE5fDA&ixlib=rb-4.1.0&q=80&w=400',
  },
  {
    id: '4',
    name: 'פירות טריים',
    calories: 60,
    imageUrl: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZydWl0fGVufDF8fHx8MTc2MjAyNzI4OHww&ixlib=rb-4.1.0&q=80&w=400',
  },
  {
    id: '5',
    name: 'טוסט אבוקדו',
    calories: 250,
    imageUrl: 'https://images.unsplash.com/photo-1687276287139-88f7333c8ca4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwdG9hc3R8ZW58MXx8fHwxNzYxOTE5ODA0fDA&ixlib=rb-4.1.0&q=80&w=400',
  },
  {
    id: '6',
    name: 'יוגורט יווני',
    calories: 100,
    imageUrl: 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMHlvZ3VydHxlbnwxfHx8fDE3NjIwMTI2NDV8MA&ixlib=rb-4.1.0&q=80&w=400',
  },
  {
    id: '7',
    name: 'קערת שיבולת שועל',
    calories: 150,
    imageUrl: 'https://images.unsplash.com/photo-1702648982253-8b851013e81f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYXRtZWFsJTIwYnJlYWtmYXN0fGVufDF8fHx8MTc2MTk0Mjc5M3ww&ixlib=rb-4.1.0&q=80&w=400',
  },
  {
    id: '8',
    name: 'קערת בריאות',
    calories: 320,
    imageUrl: 'https://images.unsplash.com/photo-1574665619640-df774e5f01bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZCUyMGJvd2x8ZW58MXx8fHwxNzYyMDA5ODA3fDA&ixlib=rb-4.1.0&q=80&w=400',
  },
];

// Local Storage Helpers
const storage = {
  get: (key) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  },
  set: (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove: (key) => {
    localStorage.removeItem(key);
  }
};

// User Management
const userManager = {
  login: (email, password) => {
    // Mock login - in production, this would call the Node.js API
    const user = {
      id: '1',
      name: 'משתמש לדוגמה',
      email: email,
      dailyGoal: 2000,
    };
    storage.set('currentUser', user);
    return user;
  },
  
  register: (name, email, password) => {
    // Mock register
    const user = {
      id: Date.now().toString(),
      name: name,
      email: email,
      dailyGoal: 2000,
    };
    storage.set('currentUser', user);
    return user;
  },
  
  getCurrentUser: () => {
    return storage.get('currentUser');
  },
  
  logout: () => {
    storage.remove('currentUser');
  },
  
  updateDailyGoal: (goal) => {
    const user = userManager.getCurrentUser();
    if (user) {
      user.dailyGoal = goal;
      storage.set('currentUser', user);
    }
  }
};

// Food Management
const foodManager = {
  getAllFoods: () => {
    return FOOD_DATABASE;
  },
  
  searchFoods: (query) => {
    if (!query) return FOOD_DATABASE;
    return FOOD_DATABASE.filter(food => 
      food.name.includes(query)
    );
  },
  
  getConsumedFoods: () => {
    return storage.get('consumedFoods') || [];
  },
  
  addConsumedFood: (food, amount) => {
    const consumed = foodManager.getConsumedFoods();
    const newItem = {
      ...food,
      amount: amount,
      date: new Date().toISOString(),
      uniqueId: Date.now().toString()
    };
    consumed.push(newItem);
    storage.set('consumedFoods', consumed);
  },
  
  deleteConsumedFood: (uniqueId) => {
    const consumed = foodManager.getConsumedFoods();
    const filtered = consumed.filter(item => item.uniqueId !== uniqueId);
    storage.set('consumedFoods', filtered);
  },
  
  getTodayFoods: () => {
    const consumed = foodManager.getConsumedFoods();
    const today = new Date().toDateString();
    return consumed.filter(item => 
      new Date(item.date).toDateString() === today
    );
  },
  
  getTodayCalories: () => {
    const todayFoods = foodManager.getTodayFoods();
    return todayFoods.reduce((sum, food) => 
      sum + (food.calories * food.amount / 100), 0
    );
  },
  
  getWeeklyData: () => {
    const consumed = foodManager.getConsumedFoods();
    const weekData = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateString = date.toDateString();
      
      const dayFoods = consumed.filter(item => 
        new Date(item.date).toDateString() === dateString
      );
      
      const totalCalories = dayFoods.reduce((sum, food) => 
        sum + (food.calories * food.amount / 100), 0
      );
      
      const dayNames = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
      
      weekData.push({
        date: date.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' }),
        dayName: dayNames[date.getDay()],
        calories: Math.round(totalCalories)
      });
    }
    
    return weekData;
  }
};

// UI Helpers
const ui = {
  showModal: (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('active');
  },
  
  hideModal: (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('active');
  },
  
  showError: (message, containerId) => {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = `<div class="alert">${message}</div>`;
      setTimeout(() => {
        container.innerHTML = '';
      }, 3000);
    }
  },
  
  drawCircularProgress: (svgId, percentage) => {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    
    const radius = 88;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - percentage / 100);
    
    const circle = svg.querySelector('.progress-circle');
    if (circle) {
      circle.style.strokeDasharray = circumference;
      circle.style.strokeDashoffset = offset;
    }
  }
};

// Chart Drawing (Simple Bar Chart)
const chartManager = {
  drawBarChart: (canvasId, data) => {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Find max value
    const maxCalories = Math.max(...data.map(d => d.calories), 1);
    const barWidth = width / data.length - 20;
    const maxBarHeight = height - 80;
    
    // Draw bars
    data.forEach((day, index) => {
      const barHeight = (day.calories / maxCalories) * maxBarHeight;
      const x = index * (barWidth + 20) + 30;
      const y = height - barHeight - 40;
      
      // Gradient
      const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
      gradient.addColorStop(0, '#06b6d4');
      gradient.addColorStop(1, '#10b981');
      
      // Draw bar
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth, barHeight);
      
      // Draw label
      ctx.fillStyle = '#6b7280';
      ctx.font = '12px Heebo';
      ctx.textAlign = 'center';
      ctx.fillText(day.dayName, x + barWidth / 2, height - 20);
      
      // Draw value
      ctx.fillStyle = '#1f2937';
      ctx.font = 'bold 14px Heebo';
      ctx.fillText(day.calories, x + barWidth / 2, y - 5);
    });
  }
};
