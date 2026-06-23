import { Card, Badge, Button } from 'react-bootstrap';

export default function ApartmentCard({ apartment, onRent }) {
  const { title, price, rooms, location, image } = apartment;

  return (
    <Card className="apartment-card h-100">
      <Card.Img variant="top" src={image} alt={title} />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="mb-0">{title}</Card.Title>
          <Badge bg="secondary" className="ms-2 flex-shrink-0">
            {rooms} кімн.
          </Badge>
        </div>

        <Card.Text className="text-muted mb-3">Місто: {location}</Card.Text>

        <div className="mt-auto">
          <p className="price-text mb-3">${price} / місяць</p>
          <Button variant="primary" className="w-100" onClick={onRent}>
            Орендувати
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}