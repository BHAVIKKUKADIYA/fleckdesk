export default function CompanyInformationForm() {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-1">
          Company Name
        </label>
        <input
          type="text"
          placeholder="Enter Company Name"
          className="w-full border rounded-md px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Company Domain
        </label>
        <input
          type="text"
          placeholder="example.com"
          className="w-full border rounded-md px-3 py-2"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <select className="border rounded-md px-3 py-2">
          <option>Select industry</option>
        </select>

        <select className="border rounded-md px-3 py-2">
          <option>Select size</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Time Zone
          </label>
          <select className="w-full border rounded-md px-3 py-2">
            <option>GMT +5:30 (India)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
