import { useState, useEffect } from 'react';
import styles from './Slider.module.css';
export default function Slider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slides = [
    { src: './src/assets/images/pep-pizza.png', alt: 'Pizza' },
    { src: './src/assets/images/saucingTheDough.jpg', alt: 'Sauce'},
    { src: './src/assets/images/chefftossing.jpg', alt: 'Chef' }
  ];
  const prevSlide = () => {
    setCurrentSlide(current =>
      current === 0 ? slides.length - 1 : current - 1
    );
  };
  const nextSlide = () => {
    setCurrentSlide(current =>
      current === slides.length - 1 ? 0 : current + 1
    );
  };
  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        nextSlide();
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [isPaused]);
  return (
    <section className={styles.sliderSection}>
      <div
        className={styles.slider}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className={styles.slides}
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <img key={index} src={slide.src} alt={slide.alt} />
          ))}
        </div>
        <button className={`${styles.nav} ${styles.prev}`} onClick={prevSlide}>❮</button>
        <button className={`${styles.nav} ${styles.next}`} onClick={nextSlide}>❯</button>
      </div>
    </section>
  );
}