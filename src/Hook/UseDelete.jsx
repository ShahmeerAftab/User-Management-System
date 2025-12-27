import { useState } from "react";

const UseDelete = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const deleteData = async (url) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(url, {
        method: "DELETE",
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Delete failed");
      }

      setData({ success: true });
      return true;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { deleteData, data, error, isLoading };
};

export default UseDelete;
