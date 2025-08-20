import MenuList from "./menu-list";

export default function MenuDesktop() {
  return (
    <div className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1">
      <MenuList items={[]} />
    </div>
  );
}
