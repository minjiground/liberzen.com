import Video from '../components/Video';
import Manifesto from '../components/Manifesto';
import FeaturedCollections from '../components/FeaturedCollections';
import Instagram from '../components/Instagram';
import Label from '../components/Label';
import RenewalNotice from '../components/RenewalNotice';

const Home = () => (
  <>
    <RenewalNotice />
    <Video />
    <Manifesto />
    <FeaturedCollections />
    <Instagram />
    <Label />
  </>
);

export default Home;
