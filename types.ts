export type MenuItems = {
  id: number;
  title: string;
  description?: string;
  subMenu?: MenuItems[];
};
