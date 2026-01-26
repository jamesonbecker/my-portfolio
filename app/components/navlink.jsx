import * as FaIcons from "react-icons/fa";

const NavLink = ({ href, name, size, color }) => {
  const IconComponent = FaIcons?.[name];
  return (
    <a
      href={href}
      className='flex h-12 w-full items-center justify-center shadow-xl hover:shadow-sky-700'
      target='_blank'
      rel='noopener noreferrer'
    >
      <IconComponent size={size} color={color} />
    </a>
  );
};

export default NavLink;