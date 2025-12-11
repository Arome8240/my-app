import SidebarLayout from "../../Component/Sidebar";

import React, { useState } from "react";
import { Upload, FileSpreadsheet, Loader2, CheckCircle } from "lucide-react";

const BulkUpload = () => {
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);

    // Preview First Few Rows
    const reader = new FileReader();
    reader.onload = (event) => {
      const rows = event.target.result.split("\n").slice(0, 5); // only show first few rows
      setFilePreview(rows);
    };
    reader.readAsText(uploadedFile);
  };

  const handleBulkUpload = () => {
    if (!file) return;

    setUploading(true);

    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      setFile(null);
      setFilePreview([]);
    }, 2000);
  };

  return (
    <SidebarLayout>
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        📤 Bulk Upload
      </h2>

      {/* Success Screen */}
      {success && (
        <div className="bg-green-50 border border-green-300 text-green-700 p-4 rounded-lg mb-6 flex items-center gap-3">
          <CheckCircle size={24} />
          <span>Bulk upload completed successfully!</span>
        </div>
      )}

      {/* Upload Box */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-3">Upload CSV / Excel File</h3>
        <p className="text-gray-600 text-sm mb-5">
          Ensure your file follows the correct format. You can download the sample template below.
        </p>

        {/* Template Button */}
        <button className="mb-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <FileSpreadsheet size={18} /> Download Template
        </button>

        {/* File Upload Input Box */}
        <label
          htmlFor="file-upload"
          className="border-2 border-dashed border-gray-300 w-full p-8 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition"
        >
          <Upload className="text-gray-500 mb-2" size={40} />
          <span className="text-gray-600">
            {file ? file.name : "Click here to upload CSV / Excel file"}
          </span>
          <input
            id="file-upload"
            type="file"
            accept=".csv, .xlsx, .xls"
            className="hidden"
            onChange={handleFileUpload}
          />
        </label>

        {/* File Preview */}
        {filePreview.length > 0 && (
          <div className="mt-6">
            <h4 className="font-medium text-gray-700 mb-2">Preview (First Rows)</h4>

            <div className="bg-gray-50 border rounded-lg p-4 overflow-x-auto">
              <pre className="text-xs text-gray-800 whitespace-pre-wrap">
                {filePreview.join("\n")}
              </pre>
            </div>
          </div>
        )}

        {/* Upload Button */}
        <div className="mt-6 flex justify-end">
          <button
            disabled={!file || uploading}
            onClick={handleBulkUpload}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg flex items-center gap-2"
          >
            {uploading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Uploading...
              </>
            ) : (
              "Upload File"
            )}
          </button>
        </div>

        {/* Upload Progress Bar */}
        {uploading && (
          <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
            <div className="bg-green-600 h-2 rounded-full animate-pulse w-full"></div>
          </div>
        )}
      </div>
    </div>
    </SidebarLayout>
  );
};

export default BulkUpload;
