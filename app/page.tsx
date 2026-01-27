import Card from "./components/card";
import NavLink from "./components/navlink";
import "./globals.css";

export default function Home() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-sky-950 font-sans'>
      <main className='flex min-h-screen flex-col items-center justify-between py-16 px-16 md:py-32 max-w-15/16 bg-stone-950 sm:items-start'>
        <div className='flex flex-col items-center mb-2 gap-6 text-center sm:items-start sm:text-left'>
          <h5 className='max-w-md text-lg leading-8 text-purple-500'>
            Hello, my name is
          </h5>
          <h1 className='max-w-xl text-4xl lg:text-7xl md:text-5xl font-semibold leading-10 tracking-tight text-zinc-50'>
            Jameson Becker
          </h1>
          <p className='max-w-lg text-lg leading-8 text-zinc-400'>
            I am a recent graduate with a degree in{" "}
            <a
              href='https://1drv.ms/b/c/797d796e4dd9492c/IQAsSdlNbnl9IIB5uCIEAAAAARxiqoVsfh3d0zwJtE_bM6s?e=JCmJLi'
              target='_blank'
              rel='noopener noreferrer'
              className='font-medium text-purple-500 hover:underline'
            >
              Software Engineering
            </a>{" "}
            from Western Governors University. I have a passion for programming
            and problem solving, and am enthusiastic to continue in this career
            field.
          </p>
        </div>
        <div className='p-8 flex flex-col gap-4 font-medium sm:flex-row md:p-2'>
          <NavLink
            href='https://github.com/jamesonbecker'
            name='FaGithub'
            size='40'
            color='oklch(60.6% 0.25 292.717)'
          ></NavLink>
          <NavLink
            href='https://www.linkedin.com/in/jameson-becker'
            name='FaLinkedin'
            size='40'
            color='oklch(60.6% 0.25 292.717)'
          ></NavLink>
        </div>

        <h1 className='pt-10 pb-4 max-w-xl text-4xl lg:text-7xl md:text-5xl md:pt-16 font-semibold leading-10 tracking-tight text-zinc-50'>
          Projects
        </h1>
        <div className='grid grid-rows-1 md:grid-rows-2 lg:grid-rows-3 gap-4 justify-center'>
          <a
            href='https://imwa-project-app-2gyjc.ondigitalocean.app'
            target='_blank'
            rel='noopener noreferrer'
            className='font-medium text-purple-500'
          >
            <Card
              title='Inventory Management Web Application'
              description='A supply chain application, that allows inventory management, procurement, order fulfillment, and provides custom reports.'
              imageUrl='/imwa-screenshot.jpg'
              altText='IMWA Project'
              tools='Angular, Spring Boot, MySQL, hosted on DigitalOcean'
            ></Card>
          </a>
          <a
            href='https://jameson-taniti-island.netlify.app/'
            target='_blank'
            rel='noopener noreferrer'
            className='font-medium text-purple-500'
          >
            <Card
              title='Taniti Island'
              description='A website of the fictional island of Taniti, I created for a UX Design course while attending WGU.'
              imageUrl='/taniti-screenshot.jpg'
              altText='Taniti Island Project'
              tools='HTML, CSS, hosted on Netlify'
            ></Card>
          </a>
          <a
            href='https://jameson-pet-consulting.netlify.app/'
            target='_blank'
            rel='noopener noreferrer'
            className='font-medium text-purple-500'
          >
            <Card
              title='Pet Advice'
              description='A website for the fictional company Paradigm Pet Professionals, I created for a UI Design course while attending WGU.'
              imageUrl='/petadvice-screenshot.jpg'
              altText='Pet Advice Project'
              tools='HTML, CSS, hosted on Netlify'
            ></Card>
          </a>
        </div>
      </main>
    </div>
  );
}
