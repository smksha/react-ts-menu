import * as React from 'react';
import { fetchMenuData } from './api/mockApi';

import './style.css';
import Menu from './components/Menu';

export default function App() {
  // TEMP TEST — just to see output in the console
  //fetchMenuData().then(console.log).catch(console.error);

  return (
    <div>
      <Menu />
    </div>
  );
}
