// components/ImageRightCard.jsx
import Image from 'next/image';

const Card = ({ title, description, imageUrl, altText }) => {
  return (
    // The main container is a flexbox row, with a max width and styling for the card appearance
    <div className="flex flex-col md:flex-row max-w-6xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden my-4">
      
      {/* Content Section: This will take up available space */}
      <div className="p-6 flex flex-col justify-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
        <p className="text-gray-600 mb-4">{description}</p>
      </div>

      {/* Image Section: This will be on the right on medium screens and above */}
      {/* Set a fixed size container for the Next.js Image component and use object-cover for styling */}
      <div className="relative h-48 w-full md:h-auto md:w-48 shrink-0">
        <Image
          src={imageUrl}
          alt={altText}
          layout="fill" // required for Image to fill the parent container
          objectFit="cover" // ensures the image covers the area without distortion
          className="rounded-t-lg md:rounded-t-none md:rounded-r-lg" // specific corner rounding
        />
      </div>
    </div>
  );
};

export default Card;
