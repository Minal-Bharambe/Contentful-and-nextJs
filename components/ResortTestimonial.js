import useEmblaCarousel from "embla-carousel-react";
import styles from "../styles/scss/service.module.scss";

function ResortTestimonial({ resTestimonial }) {

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start"
  });

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();
  const options = { day: 'numeric', month: 'short', year: 'numeric' };

  return (
    <div className={styles.testimonialWrapper}>

      <div className={styles.embla} ref={emblaRef}>
        <div className={styles.emblaContainer}>

          {resTestimonial.map(item => (
            <div
              key={item.sys.id}
              className={styles.emblaSlide}
            >
              <div className={styles.cardTestimonial}>
                <h2>{item.fields.hightlight}</h2>
                <p>{item.fields.comments}</p>
                <h4 className={styles.textRight}>-{item.fields.name}</h4>
                <p className={styles.textRight}>{new Intl.DateTimeFormat('en-GB', options).format(new Date(item.fields.date))}</p>
              </div>
            </div>
          ))}

        </div>
      </div>

      <button
        className={styles.prevBtn}
        onClick={scrollPrev}
      >
        ←
      </button>

      <button
        className={styles.nextBtn}
        onClick={scrollNext}
      >
        →
      </button>

    </div>
  );
}

export default ResortTestimonial;