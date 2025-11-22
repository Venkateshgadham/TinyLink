import { Link } from "react-router-dom";
import { deleteLink } from "../api/api";

export default function LinkTable({ links, reload }) {
  const remove = async (code) => {
    await deleteLink(code);
    reload();
  };

  return (
    <table className="min-w-full bg-white shadow rounded">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-3 text-left text-pink-600">Short Code</th>
          <th className="p-3 text-left text-pink-600">URL</th>
          <th className="p-3 text-left text-pink-600">Clicks</th>
          <th className="p-3 text-left text-pink-600">Last Clicked</th>
          <th className="p-3 text-left text-pink-600">Actions</th>
        </tr>
      </thead>

      <tbody>
        {links.map((link) => (
          <tr key={link.code} className="border-b">
            <td className="p-3 font-mono">{link.code}</td>

            <td className="p-3 truncate max-w-[220px]">
              <a
                href={link.url}
                className="text-blue-600 underline"
                target="_blank"
              >
                {link.url}
              </a>
            </td>

            <td className="p-3">{link.clicks}</td>
            <td className="p-3">{link.last_clicked || "-"}</td>

            <td className="p-3">
              <Link
                to={`/code/${link.code}`}
                className="px-2 py-1 bg-green-600 text-white rounded mr-2"
              >
                Stats
              </Link>

              <button
                onClick={() => remove(link.code)}
                className="px-2 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}

        {links.length === 0 && (
          <tr>
            <td colSpan="5" className="p-4 text-center text-gray-500">
              No links yet.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
