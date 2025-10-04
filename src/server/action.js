"use server";
import { API_KEY } from "./constant";

const getProducts = async () => {
  try {
    const res = await fetch(`${ API_KEY }/products`,);
    
    if (!res.ok) {
      return { error : "Failed to fetch data"};
    }
    return await res.json();

  } catch (error) {
    return { error: "An error occurred while fetching data" }
  }
};

// const getAuth = async () => {
//   try {
//     const res = await fetch(`${ API_KEY }/auth/login`,);
//     const data = await res.json();
//     if (!res.ok) {
//       return { error : "not ok"};
//     }
//     return data;

//   } catch (error) {
//     return { error: error };
//   }
// };

export { getProducts };
