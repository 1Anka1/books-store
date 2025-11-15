import axios from 'axios';

export const getAllDataBooks = async (value) => {
  try {
    const { data } = await axios.get(
      `https://books-backend-adyd.onrender.com/api/books/${value}`
    );
    return data;
  } catch (error) {
    console.log(error);
  }
};
