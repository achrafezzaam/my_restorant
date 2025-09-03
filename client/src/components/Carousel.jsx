import MealCard from './MealCard';
import './Carousel.css'

const Carousel = () => {
    const data = [
        {title: "Zaalouk & Taktouka Duo", content: "A shared plate of two classic Moroccan salads: a rich, smoky purée of roasted eggplant and a vibrant mix of sweet peppers and tomatoes, slow-cooked with garlic and spices. Served with freshly baked bread."},
        {title: "Harira Fassi", content: "The quintessential Moroccan soup. A hearty and aromatic blend of lentils, chickpeas, and tomatoes, delicately spiced with ginger, turmeric, and cinnamon, and finished with fresh coriander."},
        {title: "Briouats of the Day", content: "Crisp, golden triangles of delicate warqa pastry. Ask your server for today's filling — perhaps spiced minced beef, creamy goat cheese with mint, or tender chicken with almonds."}
    ];
    return (
        <div id='meals-list'>
            <div id='carousel'>
                {data.map((item, index) => (
                    <MealCard key={index} data={item} />
                ))}
            </div>
            <div id="carousel-nav">
                <button><i className="fa-solid fa-chevron-left"></i></button>
                <button><i className="fa-solid fa-chevron-right"></i></button>
            </div>
        </div>
    );
};

export default Carousel;