import Image from "next/image";
import GithubLink from "./components/icons/githublink";
import LinkedInLink from "./components/icons/linkedinlink";
import Card from "./components/card";
import { Link } from "lucide-react";

export default function Home() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-cyan-950'>
      <main className='flex min-h-screen flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start'>
        <div className='flex flex-col items-center gap-6 text-center sm:items-start sm:text-left'>
          <h5 className='max-w-md text-lg leading-8 text-zinc-600 dark:text-purple-500'>
            Hello, my name is
          </h5>
          <h1 className='max-w-xl text-4xl lg:text-7xl md:text-5xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50'>
            Jameson Becker
          </h1>
          <p className='max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400'>
            I recently graduated with a{" "}
            <a
              href='https://1drv.ms/b/c/797d796e4dd9492c/IQAsSdlNbnl9IIB5uCIEAAAAARxiqoVsfh3d0zwJtE_bM6s?e=JCmJLi'
              target='_blank'
              rel='noopener noreferrer'
              className='font-medium text-zinc-950 dark:text-purple-500'
            >
              Bachelor of Science in Software Engineering
            </a>{" "}
            from Western Governors University and I am looking to further that
            learning with a job in that career field.
          </p>
        </div>
        <div className='p-4 grid grid-rows-1 md:grid-rows-2 lg:grid-rows-3 gap-4'>
          <a
            href='https://imwa-project-app-2gyjc.ondigitalocean.app'
            target='_blank'
            rel='noopener noreferrer'
            className='font-medium text-zinc-950 dark:text-purple-500'
          >
            <Card
              title='Inventory Management Web Application'
              description='This is a basic card component built with TailwindCSS'
              imageUrl='/imwa-screenshot.jpg'
              altText='IMWA Project'
            ></Card>
          </a>
          <a
            href='https://jameson-taniti-island.netlify.app/'
            target='_blank'
            rel='noopener noreferrer'
            className='font-medium text-zinc-950 dark:text-purple-500'
          >
            <Card
              title='Taniti Island'
              description='This is a basic card component built with TailwindCSS'
              imageUrl='/taniti-screenshot.jpg'
              altText='Taniti Island Project'
            ></Card>
          </a>
          <a
            href='https://jameson-pet-consulting.netlify.app/'
            target='_blank'
            rel='noopener noreferrer'
            className='font-medium text-zinc-950 dark:text-purple-500'
          >
            <Card
              title='Pet Advice'
              description='This is a basic card component built with TailwindCSS'
              imageUrl='/petadvice-screenshot.jpg'
              altText='Pet Advice Project'
            ></Card>
          </a>
        </div>
        <div className='flex flex-col gap-4 text-base font-medium sm:flex-row'>
          <GithubLink></GithubLink>
          <LinkedInLink></LinkedInLink>
        </div>
      </main>
    </div>
  );
}
