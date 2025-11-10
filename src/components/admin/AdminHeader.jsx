import PropTypes from 'prop-types';
import { Bell, Search } from 'lucide-react';
import Button from '../common/Button.jsx';

function AdminHeader({ onSearch, searchValue }) {
  return (
    <header className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Product Management</h1>
        <p className="mt-1 text-sm text-slate-500">
          Add, update, and curate your storefront offerings in real time.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search products"
            className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <Button variant="ghost" className="flex items-center gap-2">
          <Bell className="h-4 w-4" />
          Alerts
        </Button>
      </div>
    </header>
  );
}

AdminHeader.propTypes = {
  onSearch: PropTypes.func.isRequired,
  searchValue: PropTypes.string.isRequired,
};

export default AdminHeader;
