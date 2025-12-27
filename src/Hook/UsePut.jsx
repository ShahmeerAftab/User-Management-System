import { useState } from "react";

const UsePut = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const update = async (url, payload) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(url, {
        method: "PUT", // ✅ ONLY PUT
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Not Found");
      }

      const json = await res.json();
      setData(json);
      return json;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { update, data, error, isLoading };
};

export default UsePut;
