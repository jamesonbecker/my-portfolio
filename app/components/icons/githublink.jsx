import { FaGithub } from "react-icons/fa";

const GithubLink = () => {
  return (
    <a
      href='https://github.com/jamesonbecker'
      className='flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/8 px-5 transition-colors hover:border-transparent hover:bg-black/4 dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-39.5'
      target='_blank'
      rel='noopener noreferrer'
    >
      <FaGithub size={40} color='oklch(60.6% 0.25 292.717)' />
    </a>
  );
};

export default GithubLink;
