import { useEffect, useState } from "react";
import { api } from "../services/api";

type HealthResponse = {
  status: string;
  message: string;
};

export default function Home() {
  const [data, setData] = useState<HealthResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get<HealthResponse>("/health")
      .then((res) => setData(res.data))
      .catch(() => setError("Cannot connect to backend"));
  }, []);

  return (
    <div>
      <h1>React ↔ Backend</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}
    </div>
  );
}
