import { useState, useEffect } from 'react';
import styles from './Slider.module.css';
export default function Slider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slides = [
    { src: './src/assets/images/pep-pizza.png', alt: 'Pizza' },
    { src: './src/assets/images/Pizza Slide 1.jpg', alt: 'Pizza' },
    { src: './src/assets/images/Pizza Slide 2.avif', alt: 'Pizza' },
    { src: './src/assets/images/Pizza Slide 3.jpeg', alt: 'Pizza' },
    { src: './src/assets/images/Pizza Slide 4.webp', alt: 'Pizza' },
    { src: './src/assets/images/Pizza Slide 5.webp', alt: 'Pizza' },
    { src: './src/assets/images/Pizza Slide 6.webp', alt: 'Pizza' },
    { src: './src/assets/images/chefftossing.png', alt: 'Chef' }
  ];


  function prevSlide() {
    if (currentSlide === 0) {
      setCurrentSlide(slides.length - 1);
    } else {
      setCurrentSlide(currentSlide - 1);
   }
 }
 
  function nextSlide() {
    if (currentSlide === slides.length - 1) {
      setCurrentSlide(0);
    } else {
      setCurrentSlide(currentSlide + 1);
    }
  }

  useEffect(() => {
    let interval;
    if (!isPaused) {
      interval = setInterval(() => {
        nextSlide();
      }, 3000);
      return () => {
        if (interval) {
          clearInterval(interval);
        }
      };
    }
  }, [currentSlide, isPaused]);

  return (
    <div className={styles.sliderContainer}
    onMouseEnter={() => setIsPaused(true)}
    onMouseLeave={() => setIsPaused(false)}>
      <div className={styles.imageWrapper}>
        <img
          src={slides[currentSlide].src}
          alt={slides[currentSlide].src}
          className={styles.slideImage}
        />
      </div>

      <div className={styles.controls}>
        <button onClick={prevSlide} className={styles.button}>←</button>
        <button onClick={nextSlide} className={styles.button}>→</button>
      </div>
    </div>
  );
}