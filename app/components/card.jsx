// components/ImageRightCard.jsx
import Image from "next/image";

const Card = ({ title, description, imageUrl, altText, tools }) => {
  return (
    <div className='mt-4 mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-2xl md:max-w-2xl hover:shadow-sky-700'>
      <div className='md:flex justify-center align-middle'>
        <div className='shrink-0'>
          <Image
            src={imageUrl}
            alt={altText}
            width={300}
            height={300}
            className='h-48 w-full object-cover md:h-full md:w-48'
          />
        </div>
        <div className='p-8'>
          <h2 className='mt-1 block text-lg leading-tight font-medium text-black hover:underline'>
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
