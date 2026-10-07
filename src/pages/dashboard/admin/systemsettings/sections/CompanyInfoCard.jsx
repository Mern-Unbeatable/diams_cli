import { useState } from "react";

const CompanyInfoCard = ({ initialData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [data, setData] = useState(initialData);

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 sm:p-7 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            Company Information
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Edit, save or cancel this configuration section.
          </p>
        </div>

        <div>
          {isEditing ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-xl bg-[#2ea5ff] px-5 py-2 text-sm font-semibold text-white hover:bg-sky-500 transition shadow-sm"
              >
                Save
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition shadow-sm"
            >
              Edit
            </button>
          )}
        </div>
      </div>

      {/* Form Fields */}
      <div className="mt-6 space-y-5">
        {/* Row 1: Company name & Contact info */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold text-slate-700">
              Company name
            </label>
            <input
              type="text"
              disabled={!isEditing}
              value={data.companyName}
              onChange={(e) =>
                setData({ ...data, companyName: e.target.value })
              }
              className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm sm:text-base font-medium transition outline-none ${
                isEditing
                  ? "border-sky-400 bg-white text-slate-900 ring-1 ring-sky-400"
                  : "border-slate-100 bg-[#f8fbfe] text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700">
              Contact information
            </label>
            <input
              type="email"
              disabled={!isEditing}
              value={data.contactInfo}
              onChange={(e) =>
                setData({ ...data, contactInfo: e.target.value })
              }
              className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm sm:text-base font-medium transition outline-none ${
                isEditing
                  ? "border-sky-400 bg-white text-slate-900 ring-1 ring-sky-400"
                  : "border-slate-100 bg-[#f8fbfe] text-slate-800"
              }`}
            />
          </div>
        </div>

        {/* Row 2: Address */}
        <div>
          <label className="block text-sm font-semibold text-slate-700">
            Address
          </label>
          <input
            type="text"
            disabled={!isEditing}
            value={data.address}
            onChange={(e) => setData({ ...data, address: e.target.value })}
            className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm sm:text-base font-medium transition outline-none ${
              isEditing
                ? "border-sky-400 bg-white text-slate-900 ring-1 ring-sky-400"
                : "border-slate-100 bg-[#f8fbfe] text-slate-800"
            }`}
          />
        </div>

        {/* Row 3: Support phone */}
        <div className="max-w-md">
          <label className="block text-sm font-semibold text-slate-700">
            Support phone
          </label>
          <input
            type="text"
            disabled={!isEditing}
            value={data.supportPhone}
            onChange={(e) => setData({ ...data, supportPhone: e.target.value })}
            className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm sm:text-base font-medium transition outline-none ${
              isEditing
                ? "border-sky-400 bg-white text-slate-900 ring-1 ring-sky-400"
                : "border-slate-100 bg-[#f8fbfe] text-slate-800"
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default CompanyInfoCard;
