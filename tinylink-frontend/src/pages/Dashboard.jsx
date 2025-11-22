import { useState, useEffect } from "react";
import { fetchLinks } from "../api/api";
import AddLinkForm from "../components/AddLinkForm";
import LinkTable from "../components/LinkTable";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [search, setSearch] = useState("");

  async function loadLinks() {
    const data = await fetchLinks();
    setLinks(data);
  }

  useEffect(() => {
    loadLinks();
  }, []);

  // Filter logic
  const filteredLinks = links.filter((link) =>
    link.code.toLowerCase().includes(search.toLowerCase()) ||
    link.url.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto">
      
      {/* Add Link Form */}
      <AddLinkForm onSuccess={loadLinks} />

      {/* Search Bar */}
      <div className="mt-6 mb-4">
        <input
          type="text"
          placeholder="Search by code or URL..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>

      {/* Table */}
      <LinkTable links={filteredLinks} reload={loadLinks} />
    </div>
  );
}
