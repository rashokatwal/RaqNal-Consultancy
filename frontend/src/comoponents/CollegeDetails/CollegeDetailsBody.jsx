import { useState, useEffect } from "react";
import { useAnimation } from "../../contexts/AnimationContext";
import { Gallery } from "../GridGallery/Gallery";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";

const CollegeDetailBody = ({name}) => {
    const { Animated } = useAnimation();

    const images = [
      {
          src: "../src/assets/marwadi-assets/images/building-1.jpg",
          original: "../src/assets/marwadi-assets/images/building-1.jpg",
          thumbnailWidth: 200,
          thumbnailHeight: 200,
        },
        {
          src: "../src/assets/marwadi-assets/images/building-2.jpg",
          original: "../src/assets/marwadi-assets/images/building-2.jpg",
          thumbnailWidth: 200,
          thumbnailHeight: 200,
        },
        {
          src: "../src/assets/marwadi-assets/images/classroom-1.jpg",
          original: "../src/assets/marwadi-assets/images/classroom-1.jpg",
          thumbnailWidth: 200,
          thumbnailHeight: 200,
        },
        {
          src: "../src/assets/marwadi-assets/images/classroom-2.jpg",
          original: "../src/assets/marwadi-assets/images/classroom-2.jpg",
          thumbnailWidth: 200,
          thumbnailHeight: 200,
        },
        {
          src: "../src/assets/marwadi-assets/images/classroom-3.jpg",
          original: "../src/assets/marwadi-assets/images/classroom-3.jpg",
          thumbnailWidth: 200,
          thumbnailHeight: 200,
        },
        {
          src: "../src/assets/marwadi-assets/images/library-1.JPG",
          original: "../src/assets/marwadi-assets/images/library-1.JPG",
          thumbnailWidth: 200,
          thumbnailHeight: 200,
        },
      //   {
      //     src: "../src/assets/marwadi-assets/images/workshop-1.jpg",
      //     thumbnailWidth: 200,
      //     thumbnailHeight: 200,
      //   },
      //   {
      //     src: "../src/assets/marwadi-assets/images/workshop-2.jpg",
      //     thumbnailWidth: 200,
      //     thumbnailHeight: 200,
      //   },
      //   {
      //     src: "../src/assets/marwadi-assets/images/workshop-3.jpg",
      //     thumbnailWidth: 200,
      //     thumbnailHeight: 200,
      //   },
      //   {
      //     src: "../src/assets/marwadi-assets/images/canteen-1.jpg",
      //     thumbnailWidth: 200,
      //     thumbnailHeight: 200,
      //   },
    ];

    const [index, setIndex] = useState(-1);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
  
    const currentImage = images[index];
    const nextIndex = (index + 1) % images.length;
    const nextImage = images[nextIndex] || currentImage;
    const prevIndex = (index + images.length - 1) % images.length;
    const prevImage = images[prevIndex] || currentImage;
  
    const handleClick = (index) => {
      setIndex(index);
      setIsImageLoaded(false); // reset loading state
    };
  
    const handleClose = () => setIndex(-1);
    const handleMovePrev = () => setIndex(prevIndex);
    const handleMoveNext = () => setIndex(nextIndex);
  
    // Preload only current image
    useEffect(() => {
      if (currentImage?.original) {
        const img = new Image();
        img.src = currentImage.original;
        img.onload = () => setIsImageLoaded(true);
      }
    }, [index]);

    // const closeLightbox = () => setLightboxIsOpen(false);
    const facilities = [
      "50+ Acres Campus",
      "8 Technologically Advanced Multi-storey Buildings",
      "24/7 WI-FI enabled Cloud Campus",
      "Guinness Record Holder Library with Digital Resources",
      "Audio-Visually Equipped Classrooms",
      "Auditorium with 1000+ Seating Capacity",
      "Music and Dance Academy",
      "4 Acres Sports Ground + Indoor Sports Facilities",
      "Hygienic Cafeterias",
      "70+ Buses for Transportation",
      "Ramp Access for Differently Abled",
      "In-house Medical Facility",
    ];
      
    return (
          <div className="relative md:max-w-7xl sm:w-full text-center px-[20px] m-auto mt-10">
              <div className="mb-15">
                  <Animated type="slide-from-bottom" className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) mb-5">DISCOVER</Animated>
                  <Animated type="slide-from-bottom" delay={0.4} className="tracking-wide">
                      India's higher education system is the 3rd largest in the world, next to the USA and China. We, at Marwadi University, strive to set benchmarks with this global vision. Marwadi Education Foundation is the only NAAC A+ accredited institution in Gujarat and among the only 4% across India. Marwadi University is recognised by Universities Grants Commission (UGC - Govt. of India) and offers internationally recognised degrees. 9000 students from 39 countries are enrolled in 32 courses. Tie-ups with 25 institutes and universities across the globe for exchange programmes providing global exposure and limitless opportunities to MU students.
                  </Animated>
              </div>
              <Animated type="slide-from-bottom" className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) mb-5">CAMPUS INFRASTRUCTURE</Animated>
              <Animated delay={0.4} className="rounded-md p-6 bg-(--accent-color) flex items-center mb-15">
                  <Animated type="slide-from-bottom" delay={0.4} className="flex-1">
                      <ul className="space-y-3 list-inside text-(--text-color)">
                      {facilities.map((item, index) => (
                          <li key={index} className="leading-relaxed font-medium">{item}</li>
                      ))}
                      </ul>
                  </Animated>
                  <Animated type="slide-from-bottom" delay={0.6} className="flex-1">
                      <Gallery images={images} enableImageSelection={false} />
                  </Animated>
              </Animated>
              <Animated type="slide-from-bottom" className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) mb-5">HOSTEL ACCOMODATION</Animated>
              <Animated delay={0.4} className="rounded-md p-6 bg-(--accent-color) flex items-center mb-15">
                  <Animated type="slide-from-bottom" delay={0.6} className="flex-1">
                      <Gallery images={images} enableImageSelection={false} />
                  </Animated>
                  <Animated type="slide-from-bottom" delay={0.4} className="flex-1">
                      <ul className="space-y-3 list-inside text-(--text-color)">
                      {facilities.map((item, index) => (
                          <li key={index} className="leading-relaxed font-medium">{item}</li>
                      ))}
                      </ul>
                  </Animated>
              </Animated>
              <Animated type="slide-from-bottom" className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) mb-5">GALLERY</Animated>
              <Animated type="slide-from-bottom" delay={0.6} className="flex-1">
                  <Gallery images={images} enableImageSelection={false} onClick={handleClick} />
                  {currentImage && (
                    <Lightbox
                      mainSrc={currentImage.original}
                      imageTitle={currentImage.caption}
                      mainSrcThumbnail={currentImage.src}
                      nextSrc={nextImage.original}
                      nextSrcThumbnail={nextImage.src}
                      prevSrc={prevImage.original}
                      prevSrcThumbnail={prevImage.src}
                      onCloseRequest={handleClose}
                      onMovePrevRequest={handleMovePrev}
                      onMoveNextRequest={handleMoveNext}
                    />
                  )}
              </Animated>
          </div>
    )
}

// const PhotoGrid = ({IMAGES}) => {
//     return (
//       <div className="p-4 bg-[#E9F4FB] rounded-2xl">
//         <h2 className="text-2xl font-bold text-[#3598DB] mb-4">Campus Gallery</h2>
//         <Gallery
//           photos={IMAGES}
//         />
//       </div>
//     );
//   };

export default CollegeDetailBody;