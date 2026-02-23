const axios = require('axios');

(async () => {
  try {
    const response = await axios.get('https://api.escuelajs.co/api/v1/categories');
    console.log('=== Categorías disponibles ===');
    response.data.forEach(cat => {
      console.log(`- ${cat.name}`);
    });
    
    console.log('\n=== Productos por categoría ===');
    for (const cat of response.data) {
      const products = await axios.get(`https://api.escuelajs.co/api/v1/products?categoryId=${cat.id}`);
      console.log(`${cat.name}: ${products.data.length} productos`);
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
