import { useState } from "react";
import { createLink } from "../api/api";

export default function AddLinkForm({ onSuccess }) {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    if (!url.trim()) {
      setError("URL is required.");
      return false;
    }

    // Simple URL validation
    try {
      new URL(url);
    } catch {
      setError("Please enter a valid URL (must include http:// or https://).");
      return false;
    }

    // Custom code validation (if provided)
    const codeRegex = /^[A-Za-z0-9]{0,20}$/;
    if (code && !codeRegex.test(code)) {
      setError("Custom code must be alphanumeric only (A–Z, 0–9).");
      return false;
    }

    setError("");
    return true;
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    const res = await createLink({ url, code });

    if (res.status === 409) {
      setError("Code already exists. Please choose a different one.");
    } else if (!res.ok) {
      setError("Failed to create short link. Please try again.");
    } else {
      setUrl("");
      setCode("");
      setError("");
      onSuccess();
    }

    setLoading(false);
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 shadow rounded">
      <h2 className="text-xl font-semibold mb-4 text-blue-600 ">Create Short Link</h2>

      {/* Error Message Box */}
      {error && (
        <p className="mb-3 p-2 bg-red-100 text-red-700 rounded">
          {error}
        </p>
      )}

      <div className="mb-3">
        <label className="block font-medium text-orange-500">Long URL</label>
        <input
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="border p-2 w-full rounded"
          placeholder="https://example.com/page"
        />
      </div>

      <div className="mb-3">
        <label className="block font-medium text-orange-500">Custom Code (optional)</label>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="border p-2 w-full rounded"
          placeholder="e.g. docs"
        />
      </div>

      <button
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        {loading ? "Creating..." : "Create"}
      </button>
    </form>
  );
}
