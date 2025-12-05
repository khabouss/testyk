import Card from "./Card";

interface ListGroupProps {
    items: { id: number; title: string; text: string; image: string; oldPrice: number; newPrice: number }[];
    heading: string;
}

export default function ListGroup({ items, heading }: ListGroupProps) {
    return (
        <div className="list-group">
            {items.map((item) => (
                <Card 
                    key={item.id} 
                    title={item.title} 
                    text={item.text} 
                    image={item.image}
                    oldPrice={item.oldPrice}
                    newPrice={item.newPrice}
                />
            ))}
        </div>
    );
}