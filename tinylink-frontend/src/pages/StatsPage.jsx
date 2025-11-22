import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getLinkStats } from "../api/api";

export default function StatsPage() {
  const { code } = useParams();
  const [link, setLink] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await getLinkStats(code);
      setLink(data);
    }
    load();
  }, [code]);

  if (!link) return <p>Loading...</p>;

  return (
    <div className="bg-white p-6 shadow rounded max-w-xl">
      <h2 className="text-2xl font-semibold mb-4">Stats for "{code}"</h2>

      <p><strong>Target URL:</strong> {link.url}</p>
      <p><strong>Total Clicks:</strong> {link.clicks}</p>
      <p><strong>Last Clicked:</strong> {link.last_clicked || "Never"}</p>
    </div>
  );
}
