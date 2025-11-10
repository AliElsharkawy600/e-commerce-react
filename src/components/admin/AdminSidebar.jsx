import PropTypes from 'prop-types';
import { LogOut, PackageSearch, PlusCircle } from 'lucide-react';
import Button from '../common/Button.jsx';

function AdminSidebar({ onSelectView, activeView, onLogout }) {
  return (
    <aside className="flex w-full flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:h-full lg:max-w-xs">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Admin Panel</h2>
        <p className="mt-1 text-sm text-slate-500">Manage your product catalog with ease.</p>
      </div>
      <nav className="flex flex-col gap-2">
        <Button
          type="button"
          variant={activeView === 'list' ? 'primary' : 'ghost'}
          className="justify-start"
          onClick={() => onSelectView('list')}
        >
          <PackageSearch className="h-4 w-4" />
          Products
        </Button>
        <Button
          type="button"
          variant={activeView === 'add' ? 'primary' : 'ghost'}
          className="justify-start"
          onClick={() => onSelectView('add')}
        >
          <PlusCircle className="h-4 w-4" />
          Add product
        </Button>
      </nav>
      <div className="mt-auto">
        <Button type="button" variant="danger" className="w-full" onClick={onLogout}>
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>
  );
}

AdminSidebar.propTypes = {
  onSelectView: PropTypes.func.isRequired,
  activeView: PropTypes.oneOf(['list', 'add']).isRequired,
  onLogout: PropTypes.func.isRequired,
};

export default AdminSidebar;
