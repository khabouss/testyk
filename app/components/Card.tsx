interface CardProps {
    title: string;
    text: string;
    image: string;
    oldPrice: number;
    newPrice: number;
}

export default function Card({ title, text, image, oldPrice, newPrice }: CardProps) {
    const discount = Math.round(((oldPrice - newPrice) / oldPrice) * 100);
    
    return (
        <div className="card">
            <div className="card-image-wrapper">
                {discount > 0 && (
                    <span className="discount-badge">-{discount}%</span>
                )}
                <img src={image} className="card-img-top" alt={title} />
            </div>
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{text}</p>
                <div className="card-pricing">
                    {oldPrice > newPrice && (
                        <span className="old-price">${oldPrice.toFixed(2)}</span>
                    )}
                    <span className="new-price">${newPrice.toFixed(2)}</span>
                </div>
                <button className="card-button">Add to Cart</button>
            </div>
        </div>
    );
}