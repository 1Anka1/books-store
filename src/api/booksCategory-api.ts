import axios from 'axios';

export const getBooksByCategory = async (categoryName?: string) => {
  if (!categoryName) {
    console.warn('⚠️ categoryName is empty or undefined — skipping request');
    return null;
  }

  try {
    const { data } = await axios.get(
      `https://books-backend-adyd.onrender.com/api/category/${categoryName}`
    );
    return data;
  } catch (error) {
    console.log(error);
  }
};

// https://backend-z2ms.onrender.com/
