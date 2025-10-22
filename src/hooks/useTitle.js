import React, { useEffect } from "react";

const useTitle = (title) => {
  useEffect(() => {
    document.title = `${title} - ToyNest`;
  }, [title]);
};

export default useTitle;
