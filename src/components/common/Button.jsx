import PropTypes from 'prop-types';
import clsx from 'clsx';

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-transparent px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

const variants = {
  primary: 'bg-primary text-white hover:bg-blue-600',
  secondary: 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100',
  danger: 'bg-red-500 text-white hover:bg-red-600',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100',
};

function Button({ variant = 'primary', className, children, type = 'button', ...props }) {
  return (
    <button type={type} className={clsx(baseStyles, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

Button.propTypes = {
  variant: PropTypes.oneOf(Object.keys(variants)),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
};

export default Button;
