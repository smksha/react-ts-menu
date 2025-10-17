import type { MenuItems } from '../types';

const mockData: MenuItems[] = [
  { id: 1, title: 'Home' },
  {
    id: 2,
    title: 'About',
    subMenu: [
      { id: 21, title: 'Team' },
      { id: 22, title: 'Company' },
    ],
  },
  { id: 3, title: 'Contact' },
];

export function fetchMenuData(): Promise<MenuItems[]> {
  return new Promise((resolve, reject) => {
    const delay = Math.random() * 800 + 700;

    setTimeout(() => {
      if (Math.random() < 0.01) {
        reject(new Error('Network error'));
      } else {
        resolve(mockData);
      }
    }, delay);
  });
}
