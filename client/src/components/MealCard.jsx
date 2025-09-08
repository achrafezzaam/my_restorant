import './MealCard.css';

const MealCard = ({data}) => {
    return (
        <div className="meal-card">
            {/* <img src="" alt="" /> */}
            <h4>{data.title}</h4>
            <p>{data.content}</p>
            <button>Explore</button>
        </div>
    );
};

export default MealCard;