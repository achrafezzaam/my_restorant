import './ReviewCard.css'

const ReviewCard = ({data}) => {
    return (
        <div className="review-card">
            <p>{data.message}</p>
            <span>{data.name}</span>
        </div>
    )
};

export default ReviewCard;