import React from 'react';
import { useEffect, useState } from 'react';
import { fetchMenuData } from '../api/mockApi';
import type { MenuItems } from '../types';

const Menu: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [active, setActive] = useState(null);

  useEffect(() => {
    fetchMenuData()
      .then((data) => {
        setMenuItems(data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to Load menu items');
        setLoading(false);
        console.log('Error', err);
      });
  }, []);

  if (loading) return <p>Loading menu...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className="menu-container">
      {menuItems && menuItems.length > 0 ? (
        menuItems.map((item) => (
          <div
            key={item.id}
            className={`menu-card ${active === item.id ? 'active' : ''}`}
            onMouseEnter={() => setActive(item.id)}
            onMouseLeave={() => setActive(null)}
          >
            <span>{item.title}</span>

            {/**Submenu */}
            {item.subMenu && item.id === active && (
              <div className="submenu">
                {item.subMenu.map((subItem) => (
                  <div className="submenu-item" key={subItem.id}>
                    {subItem.title}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))
      ) : (
        <p>No menu items available.</p>
      )}
    </div>
  );
};

export default Menu;
