import { useState, useEffect } from "react";
import { useAnimation } from "../../contexts/AnimationContext";
import { Gallery } from "../GridGallery/Gallery";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";
import { collegeContents } from "./collegeContents";

const CollegeDetailBody = ({name}) => {
    const { Animated } = useAnimation();
    const college = collegeContents[name];
    // const [campusImages, setCampusImages] = useState([]);
    // const [hostelImages, setHostelImages] = useState([]);
    const [galleryImages, setGalleryImages] = useState([]);

    useEffect(() => {
      const loadGalleryImages = async () => {
        const images = await generateImageObjects(Object.values(college.gallery));
        setGalleryImages(images);
      };

      loadGalleryImages();
    }, []);

    async function generateImageObjects(images) {
      const getImageSize = (src) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            resolve({
              src,
              original: src,
              thumbnail: src,
              width: img.width,
              height: img.height,
            });
          };
          img.src = src;
        });
      };

      const imageData = await Promise.all(images.map(getImageSize));
      return imageData;
    }

    // const images = generateImageObjects(college.campus.images);

    // console.log(images);

    const [index, setIndex] = useState(-1);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
  
    const currentImage = galleryImages[index];
    const nextIndex = (index + 1) % galleryImages.length;
    const nextImage = galleryImages[nextIndex] || currentImage;
    const prevIndex = (index + galleryImages.length - 1) % galleryImages.length;
    const prevImage = galleryImages[prevIndex] || currentImage;
  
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
      
    return (
          <div className="relative md:max-w-7xl sm:w-full text-center px-[20px] m-auto mt-10">
              <div className="mb-15">
                  <Animated type="slide-from-bottom" className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) mb-5">DISCOVER</Animated>
                  <Animated type="slide-from-bottom" delay={0.4} className="tracking-wide">
                    {college.description}
                  </Animated>
              </div>
              <Animated type="slide-from-bottom" className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) mb-5">CAMPUS INFRASTRUCTURE</Animated>
              <Animated delay={0.4} className="rounded-md p-6 bg-(--accent-color) xl:flex items-center mb-15 gap-10">
                  <Animated type="slide-from-bottom" delay={0.4} className="flex-1">
                      {college.campus.description ? <p className="text-(--text-color) font-medium mb-5">{college.campus.description}</p> : null}
                      <ul className="space-y-3 list-inside text-(--text-color)">
                      {college.campus.features.map((item, index) => (
                          <li key={index} className="leading-relaxed font-medium">{item}</li>
                      ))}
                      </ul>
                  </Animated>
                  {/* <Animated type="slide-from-bottom" delay={0.6} className="flex-1">
                      <Gallery images={campusImages} enableImageSelection={false} margin={7} maxRows={6} />
                  </Animated> */}
              </Animated>
              <Animated type="slide-from-bottom" className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) mb-5">HOSTEL ACCOMODATION</Animated>
              <Animated delay={0.4} className="rounded-md p-6 bg-(--accent-color) xl:flex items-center mb-15">
                  {/* <Animated type="slide-from-bottom" delay={0.6} className="flex-1">
                      <Gallery images={hostelImages} enableImageSelection={false} margin={7} maxRows={6} />
                  </Animated> */}
                  <Animated type="slide-from-bottom" delay={0.4} className="flex-1">
                      {college.hostel.description ? <p className="text-(--text-color) font-medium mb-5">{college.hostel.description}</p> : null}
                      <ul className="space-y-3 list-inside text-(--text-color)">
                      {college.hostel.features.map((item, index) => (
                          <li key={index} className="leading-relaxed font-medium">{item}</li>
                      ))}
                      </ul>
                  </Animated>
              </Animated>
              <Animated type="slide-from-bottom" className="text-[1.2em] md:text-[1.5em] font-medium text-(--secondary-color) mb-5">GALLERY</Animated>
              <Animated type="slide-from-bottom" delay={0.6}>
                  <Gallery images={galleryImages} enableImageSelection={false} onClick={handleClick} />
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

export default CollegeDetailBody;