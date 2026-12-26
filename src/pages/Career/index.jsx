import { Helmet } from "react-helmet";
import Badges from "../../components/Badges";

const Career = () => {
  return (
    <>
      <Helmet>
        <title>Career | Mertcan Köse</title>
        <meta
          name="description"
          content="The career journey of Mertcan Köse — companies, roles, and projects across mobile and web."
        />
      </Helmet>
      <Badges as="h1" />
    </>
  );
};

export default Career;
