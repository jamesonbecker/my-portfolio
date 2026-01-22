import * as FaIcons from "react-icons/fa";

const NavLink = ({ href, name, size, color }) => {
  const IconComponent = FaIcons?.[name];
  return (
    <a
      href={href}
      className='flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/8 px-5 transition-colors hover:border-transparent hover:bg-black/4 dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-39.5'
      target='_blank'
      rel='noopener noreferrer'
    >
      <IconComponent size={size} color={color} />
    </a>
  );
};

export default NavLink;