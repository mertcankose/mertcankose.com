import { Link } from "react-router-dom";
import styles from "./style.module.css";

const NotFound = () => {
  return (
    <div className={styles.notFound}>
      <h1>I haven’t built this page yet.</h1>
      <Link to="/">Back to the home page</Link>
    </div>
  );
};

export default NotFound;
