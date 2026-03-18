
import About from './About';
import Banner from './banner';
import Blog from './Blog';
import Service from './Service';
import Testimonials from './testimonials';
import Work from './Work';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <About></About>
            <Service></Service>
            <Testimonials></Testimonials>
            <Work></Work>
            <Blog></Blog>
        </div>
    );
};

export default Home;