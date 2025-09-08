import { useState } from 'react';
import ReviewCard from './ReviewCard';
import './Reviews.css'

const Reviews = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const reviews = [
        {
            name: "Chloe W.",
            message: "My husband and I were searching for an authentic Moroccan dinner on our trip to Casablanca, and this place was a dream. From the moment we walked in, we were treated like family. The Lamb Tagine with prunes was out of this world—so tender and flavorful. It truly felt like a journey, not just a meal."
        },
        {
            name: "Alexandre D.",
            message: "As someone living in Casablanca, I can say this is the real deal. They honor tradition without cutting corners. I bring all my friends and family here when they visit. The Seafood Pastilla is a masterpiece, perfectly balanced and crisp. Unbeatable quality and the warmest hospitality in the city."
        },
        {
            name: "Fatima Z.",
            message: "A truly exceptional culinary experience. You can taste the freshness of the ingredients in every bite, from the Zaalouk to the main course. The balance of spices is perfect—complex but not overwhelming. It’s clear their recipes have been perfected over generations. This is Moroccan heritage on a plate."
        },
        {
            name: "David L.",
            message: "The perfect spot for a special evening. The atmosphere is just magical—a calm and beautiful oasis in the middle of the bustling city. The service was impeccable and incredibly welcoming. The food was delicious, of course, but it was the entire experience that made our night unforgettable."
        },
        {
            name: "The Chen Family",
            message: "We came here for a family celebration and it was the perfect choice. The staff made us feel so welcome, and the Royal Couscous was more than enough for everyone to share. Absolutely delicious, with tender meat and perfectly cooked vegetables. A wonderful memory for our family. Thank you!"
        }
    ]

    const goToPrevious = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
        );
    };

    const goToNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
        );
    };

    return (
        <div id="reviews-container">
            <div id="reviews-list">
                <ReviewCard key={currentIndex} data={reviews[currentIndex]} />
            </div>
            <div id="review-nav">
                <button onClick={goToPrevious}>
                    <i className="fa-solid fa-chevron-left"></i>
                </button>
                <button onClick={goToNext}>
                    <i className="fa-solid fa-chevron-right"></i>
                </button>
            </div>
        </div>
    )
}

export default Reviews;