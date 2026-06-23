import { Row, Col, Form } from 'react-bootstrap';

export default function FilterPanel({
  roomsFilter,
  onRoomsChange,
  maxPrice,
  onMaxPriceChange,
  minPrice,
  maxPossiblePrice,
  sortOrder,
  onSortChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="filter-panel">
      <Row className="g-3">
        <Col xs={12}>
          <Form.Label className="fw-semibold small text-uppercase text-muted">
            Пошук за назвою або містом
          </Form.Label>
          <Form.Control
            type="text"
            placeholder="Наприклад: Київ або студія"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </Col>
      </Row>

      <Row className="g-3 align-items-end mt-3">
        <Col xs={12} md={4}>
          <Form.Label className="fw-semibold small text-uppercase text-muted">
            Кількість кімнат
          </Form.Label>
          <Form.Select
            value={roomsFilter}
            onChange={(e) => onRoomsChange(e.target.value)}
          >
            <option value="all">Всі</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </Form.Select>
        </Col>

        <Col xs={12} md={4}>
          <Form.Label className="fw-semibold small text-uppercase text-muted">
            Максимальна ціна: ${maxPrice}
          </Form.Label>
          <Form.Range
            min={minPrice}
            max={maxPossiblePrice}
            step={50}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          />
          <div className="d-flex justify-content-between small text-muted">
            <span>${minPrice}</span>
            <span>${maxPossiblePrice}</span>
          </div>
        </Col>

        <Col xs={12} md={4}>
          <Form.Label className="fw-semibold small text-uppercase text-muted">
            Сортування
          </Form.Label>
          <Form.Select
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="asc">Спочатку дешевші</option>
            <option value="desc">Спочатку дорожчі</option>
          </Form.Select>
        </Col>
      </Row>
    </div>
  );
}