import React, { createContext, useContext, useState } from "react";

const TitleContext = createContext();

export const TitleProvider = ({ children }) => {
  const [title, setTitle] = useState("Codecraft Intranet");

  const updateTitle = (name) => {
    if (name && name.trim() !== "") {
      setTitle(`Welcome ${name} to Codecraft Intranet`);
    } else {
      setTitle("Codecraft Intranet");
    }
  };

  return (
    <TitleContext.Provider value={{ title, updateTitle }}>
      {children}
    </TitleContext.Provider>
  );
};
// eslint-disable-next-line react-refresh/only-export-components
export const useTitle = () => {
  return useContext(TitleContext);
};


