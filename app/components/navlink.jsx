import * as FaIcons from "react-icons/fa";

const NavLink = ({ href, name, size, color }) => {
  const IconComponent = FaIcons?.[name];
  return (
    <a
      href={href}
      className='flex w-full items-center justify-center shadow-xl'
      target='_blank'
      rel='noopener noreferrer'
    >
      <IconComponent size={size} color={color} className='hover:bg-purple-950' />
    </a>
  );
};

export default NavLink;