import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div className = 'flex justify-between h-16 bg-gray-300 items-center px-14'>
      <Link to = {'/'} className = 'font-bold text-2xl'>mini ecommerce</Link>
      <nav className = 'flex gap-4 text-lg font-medium'>
        <Link to = {'/cart'}>Cart</Link>
        <Link to = {'/admin'}>Admin</Link>
      </nav>
    </div>
  );
};

export default Header
