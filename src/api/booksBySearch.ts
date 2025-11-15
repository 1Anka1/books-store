import axios from 'axios';

export const getBooksBySearch = async (value?: string) => {
  if (!value) {
    console.warn('⚠️ value is empty or undefined — skipping request');
    return null;
  }

  try {
    const { data } = await axios.get(
      `https://books-backend-adyd.onrender.com/api/search/${value}`
    );
    return data;
  } catch (error) {
    console.log(error);
  }
};
