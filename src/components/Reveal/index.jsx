import { useInView } from "react-intersection-observer";
import styles from "./style.module.css";

/* Slides its content up the first time it scrolls into view.
   The tall top margin counts anything already scrolled past as seen, so fast scrolling leaves no gaps. */
const Reveal = ({ as: Tag = "div", delay = 0, className, style, ...props }) => {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "100000px 0px -8% 0px" });

  return (
    <Tag
      ref={ref}
      className={[styles.reveal, inView && styles.in, className].filter(Boolean).join(" ")}
      style={{ ...style, animationDelay: `${delay}ms` }}
      {...props}
    />
  );
};

export default Reveal;
