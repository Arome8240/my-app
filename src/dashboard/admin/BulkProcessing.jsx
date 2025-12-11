import SidebarLayout from "../../Component/Sidebar";

import React, { useState } from "react";

import Papa from "papaparse";
import { FiCheckCircle, FiXCircle, FiDownload } from "react-icons/fi";

const BulkProcessing = () => {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [failedRows, setFailedRows] = useState([]);

  // Handle file selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setData([]);
    setFailedRows([]);
  };

  // Parse CSV using PapaParse
  const handleProcess = () => {
    if (!file) {
      alert("Please upload a CSV file first.");
      return;
    }

    setProcessing(true);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        const processedData = results.data.map((row, index) => {
          // Example validation: name and class required
          const isValid = row.name && row.class;
          if (!isValid) setFailedRows((prev) => [...prev, { ...row, rowNumber: index + 2 }]);
          return { ...row, status: isValid ? "success" : "failed", rowNumber: index + 2 };
        });

        setData(processedData);
        setProcessing(false);
      },
      error: function (error) {
        alert("Error parsing CSV: " + error.message);
        setProcessing(false);
      },
    });
  };

  // Download failed rows report
  const downloadFailed = () => {
    if (failedRows.length === 0) return;

    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["Row,Name,Class\n", ...failedRows.map((r) => `${r.rowNumber},${r.name || ""},${r.class || ""}\n`)].join(
        ""
      );

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "failed_rows_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Simulate bulk action (enroll/promotion/update)
  const handleBulkAction = (actionType) => {
    const successCount = data.filter((d) => d.status === "success").length;
    alert(`${actionType} applied to ${successCount} students successfully!`);
  };

  return (
    <SidebarLayout>
    <div className="max-w-8xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Bulk Processing</h1>

      {/* Upload Section */}
      <div className="bg-white p-6 rounded-md shadow-md mb-6">
        <h2 className="text-lg font-semibold mb-4">Upload CSV File</h2>
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="border p-2 rounded-md w-full"
          />
          <button
            onClick={handleProcess}
            disabled={processing}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:opacity-50"
          >
            {processing ? "Processing..." : "Process"}
          </button>
        </div>
        {file && <p className="mt-2 text-gray-500">Selected file: {file.name}</p>}
      </div>

      {/* Bulk Action Buttons */}
      {data.length > 0 && (
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => handleBulkAction("Enroll")}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          >
            Enroll Students
          </button>
          <button
            onClick={() => handleBulkAction("Promote")}
            className="px-6 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition"
          >
            Promote Students
          </button>
          <button
            onClick={() => handleBulkAction("Update")}
            className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
          >
            Update Students
          </button>
          {failedRows.length > 0 && (
            <button
              onClick={downloadFailed}
              className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition flex items-center gap-2"
            >
              <FiDownload /> Download Failed Rows
            </button>
          )}
        </div>
      )}

      {/* Data Preview Table */}
      {data.length > 0 && (
        <div className="bg-white p-6 rounded-md shadow-md overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Processed Data</h2>
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 border text-left">Row</th>
                <th className="p-3 border text-left">Name</th>
                <th className="p-3 border text-left">Class</th>
                <th className="p-3 border text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.rowNumber} className="hover:bg-gray-50">
                  <td className="p-3 border">{row.rowNumber}</td>
                  <td className="p-3 border">{row.name}</td>
                  <td className="p-3 border">{row.class}</td>
                  <td className="p-3 border flex items-center gap-2">
                    {row.status === "success" ? (
                      <span className="text-green-600 flex items-center">
                        <FiCheckCircle className="mr-1" /> Success
                      </span>
                    ) : (
                      <span className="text-red-600 flex items-center">
                        <FiXCircle className="mr-1" /> Failed
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    </SidebarLayout>
  );
};

export default BulkProcessing;
