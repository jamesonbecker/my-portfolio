// components/ImageRightCard.jsx
import Image from "next/image";
import { MdArrowOutward } from "react-icons/md";

const Card = ({ title, description, imageUrl, altText, tools }) => {
  return (
    <div className='group mt-4 mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-2xl md:max-w-2xl transition-shadow duration-300 hover:shadow-purple-900'>
      <div className='relative md:flex'>
        <div className='shrink-0'>
          <Image
            src={imageUrl}
            alt={altText}
            width={300}
            height={300}
            className='h-40 pt-6 w-full object-cover md:h-full md:w-48'
          />
        </div>
        <MdArrowOutward
          size={25}
          className='absolute top-0 right-0 transition-transform duration-300 group-hover:scale-140'
        />
        <div className='p-8'>
          <h2 className='mt-1 block text-lg leading-tight font-medium text-black transition-transform duration-300 group-hover:text-purple-700'>
            {title}
          </h2>
          <p className='mt-2 text-gray-600'>{description}</p>
          <div className='mt-2 text-sm font-semibold tracking-wide text-purple-500 uppercase'>
            {tools}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
