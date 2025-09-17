"use server";
import { API_URL } from "../../constant";

const getProducts = async () => {
  try {
    const res = await fetch(`${API_URL}/products`, /*{
      cache: "force-cache"
    }*/);
    const data = await res.json();
    if (!res.ok) {
      return { error : "not ok"};
    }
    return data;

  } catch (error) {
    return { error: error };
  }
};
// const getHoverProducts = async (id) => {
//   try {
//     const res = await fetch(`${API_URL}/products`, /*{
//       cache: "force-cache"
//     }*/);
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
