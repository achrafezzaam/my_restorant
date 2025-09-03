import './Meals.css';
import Carousel from './Carousel';

const Meals = () => {
    return (
        <section id='meal-list'>
            <div id="meals-present">
                <h3>Our Selection</h3>
                <p>Prepare for a culinary journey to the heart of Morocco. Every dish is a story, blending ancestral recipes and the vibrant spices of the souk into an unforgettable dining experience.</p>     
                <button>Check The Menu</button>
            </div>
            <Carousel />
        </section>
    );
};

export default Meals;