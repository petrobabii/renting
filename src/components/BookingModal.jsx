import { useEffect, useState } from 'react';
import { Modal, Form, Button, Row, Col, Alert } from 'react-bootstrap';

const PARKING_FEE = 50;

const initialFormState = {
  months: 1,
  parking: false,
  name: '',
  phone: '',
};

export default function BookingModal({ apartment, show, onClose }) {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (show) {
      setForm(initialFormState);
      setErrors({});
      setSubmitted(false);
    }
  }, [show, apartment]);

  if (!apartment) return null;

  const monthlyTotal = apartment.price + (form.parking ? PARKING_FEE : 0);
  const totalCost = monthlyTotal * form.months;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Вкажіть ваше ім'я";
    if (!form.phone.trim()) newErrors.phone = 'Вкажіть номер телефону';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitted(true);

    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <Modal show={show} onHide={onClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Бронювання: {apartment.title}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {submitted ? (
          <Alert variant="success" className="mb-0">
            Бронювання успішно підтверджено! Ми зв'яжемося з вами найближчим часом.
          </Alert>
        ) : (
          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col xs={12} md={6}>
                <Form.Group>
                  <Form.Label>Термін оренди (місяців)</Form.Label>
                  <Form.Select
                    value={form.months}
                    onChange={(e) => handleChange('months', Number(e.target.value))}
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                      <option key={m} value={m}>
                        {m} {m === 1 ? 'місяць' : m < 5 ? 'місяці' : 'місяців'}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col xs={12} md={6}>
                <Form.Group>
                  <Form.Label>Орендна ставка</Form.Label>
                  <Form.Control value={`$${apartment.price} / місяць`} disabled readOnly />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Check
                  type="checkbox"
                  id="parking-check"
                  label={`Додати паркомісце (+$${PARKING_FEE}/місяць)`}
                  checked={form.parking}
                  onChange={(e) => handleChange('parking', e.target.checked)}
                />
              </Col>

              <Col xs={12}>
                <hr />
              </Col>

              <Col xs={12} md={6}>
                <Form.Group>
                  <Form.Label>Ім'я</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Введіть ваше ім'я"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    isInvalid={!!errors.name}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.name}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12} md={6}>
                <Form.Group>
                  <Form.Label>Телефон</Form.Label>
                  <Form.Control
                    type="tel"
                    placeholder="+380XX XXX XX XX"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    isInvalid={!!errors.phone}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.phone}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={12}>
                <div className="total-cost-box mt-2">
                  <div className="d-flex justify-content-between small text-muted mb-1">
                    <span>
                      Оренда: ${apartment.price} × {form.months} міс.
                    </span>
                    <span>${apartment.price * form.months}</span>
                  </div>

                  {form.parking && (
                    <div className="d-flex justify-content-between small text-muted mb-1">
                      <span>
                        Паркомісце: ${PARKING_FEE} × {form.months} міс.
                      </span>
                      <span>${PARKING_FEE * form.months}</span>
                    </div>
                  )}

                  <hr className="my-2" />

                  <div className="d-flex justify-content-between fw-bold fs-5">
                    <span>Загальна вартість контракту:</span>
                    <span>${totalCost}</span>
                  </div>
                </div>
              </Col>
            </Row>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <Button variant="outline-secondary" onClick={onClose}>
                Скасувати
              </Button>
              <Button variant="primary" type="submit">
                Підтвердити бронювання
              </Button>
            </div>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  );
}