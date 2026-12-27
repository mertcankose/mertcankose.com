import { forwardRef, useState } from "react";
import styles from "./style.module.css";

/* An image that pulses like the page skeleton until it has loaded */
const LoadingImage = forwardRef(({ className, onLoad, alt = "", ...props }, ref) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      ref={ref}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={[className, !loaded && styles.loading].filter(Boolean).join(" ")}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={() => setLoaded(true)}
      {...props}
    />
  );
});

LoadingImage.displayName = "LoadingImage";

export default LoadingImage;
