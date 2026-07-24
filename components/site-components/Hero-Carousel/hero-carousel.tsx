import Image from "next/image";
import Styles from "@/components/site-components/Hero-Carousel/carousel.module.css";

export default function Carousel() {
  return (
    <div className={`${Styles.carousel} ml-auto mr-auto`}>
      <div className={Styles.wrapper}>
        {[...Array(2)].map((_, groupIndex) =>
          [...Array(4)].map((_, index) => (
            <Image
              key={`${groupIndex}-${index}`}
              src="/hero-carousel-img/carousel1.jpg"
              width={240}
              height={240}
              alt={groupIndex === 0 ? "Carousel image" : ""}
              aria-hidden={groupIndex === 1}
              priority={groupIndex === 0 && index === 0}
            />
          ))
        )}
      </div>
    </div>
  );
}
export { Carousel };
