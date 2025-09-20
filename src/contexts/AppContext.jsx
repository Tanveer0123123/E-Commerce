import { createContext } from "react";
import { getProductApi } from "../services/ProductService";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const getProducts = async () => {
    try {
      const data = await getProductApi();
      console.log(data);
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <AppContext.Provider value={{ getProducts }}>
      {children}
    </AppContext.Provider>
  );
};
