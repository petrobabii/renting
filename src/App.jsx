import { useEffect, useMemo, useState } from 'react';
import { Container, Navbar, Row, Col, Pagination } from 'react-bootstrap';
import FilterPanel from './components/FilterPanel.jsx';
import ApartmentCard from './components/ApartmentCard.jsx';
import BookingModal from './components/BookingModal.jsx';

const APARTMENTS = [
  { id: 1, title: 'Затишна 1-кімнатна квартира', price: 400, rooms: 1, location: 'Одеса', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=80' },
  { id: 2, title: 'Компактна 1-кімнатна квартира', price: 500, rooms: 1, location: 'Тернопіль', image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900&q=80' },
  { id: 3, title: 'Світла 1-кімнатна квартира', price: 600, rooms: 1, location: 'Львів', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&q=80' },
  { id: 4, title: 'Сучасна 2-кімнатна студія', price: 800, rooms: 2, location: 'Київ', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&q=80' },
  { id: 5, title: 'Простора 2-кімнатна квартира', price: 800, rooms: 2, location: 'Івано-Франківськ', image: 'https://images.unsplash.com/photo-1630699294157-554177f5b940?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njc4fHxhcGFydG1lbnR8ZW58MHwwfDB8fHwy' },
  { id: 6, title: 'Затишна 2-кімнатна квартира', price: 850, rooms: 2, location: 'Одеса', image: 'https://images.unsplash.com/photo-1612320648993-61c1cd604b71?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGFwYXJ0bWVudHxlbnwwfDB8MHx8fDI%3D' },
  { id: 7, title: 'Світла 2-кімнатна квартира з ремонтом', price: 950, rooms: 2, location: 'Львів', image: 'https://images.unsplash.com/photo-1737737210863-387afd35344e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjYzfHxhcGFydG1lbnR8ZW58MHwwfDB8fHwy' },
  { id: 8, title: 'Простора 3-кімнатна квартира', price: 1100, rooms: 3, location: 'Київ', image: 'https://images.unsplash.com/photo-1654506012740-09321c969dc2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTM0fHxhcGFydG1lbnR8ZW58MHwwfDB8fHwy' },
  { id: 9, title: 'Стильна 3-кімнатна квартира', price: 1100, rooms: 3, location: 'Тернопіль', image: 'https://images.unsplash.com/photo-1658218635253-64728f6234be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGFwYXJ0bWVudHxlbnwwfDB8MHx8fDI%3D' },
  { id: 10, title: 'Комфортна 3-кімнатна квартира з видом', price: 1200, rooms: 3, location: 'Івано-Франківськ', image: 'https://images.unsplash.com/photo-1619989652700-9984844cb0ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fGFwYXJ0bWVudHxlbnwwfDB8MHx8fDI%3D' },
  { id: 11, title: 'Простора 3-кімнатна квартира', price: 1200, rooms: 3, location: 'Львів', image: 'https://images.unsplash.com/photo-1630699034276-0be879da7ebf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODB8fGFwYXJ0bWVudHxlbnwwfDB8MHx8fDI%3D' },
  { id: 12, title: 'Елітні апартаменти в центрі', price: 1500, rooms: 3, location: 'Київ', image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=900&q=80' },
];

const MIN_PRICE = Math.min(...APARTMENTS.map((apt) => apt.price));
const MAX_PRICE = Math.max(...APARTMENTS.map((apt) => apt.price));
const ITEMS_PER_PAGE = 6;

export default function App() {
  const [roomsFilter, setRoomsFilter] = useState('all');
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sortOrder, setSortOrder] = useState('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedApartment, setSelectedApartment] = useState(null);

  const filteredApartments = useMemo(() => {
    let result = APARTMENTS.filter((apt) => apt.price <= maxPrice);

    if (roomsFilter !== 'all') {
      result = result.filter((apt) => apt.rooms === Number(roomsFilter));
    }

    const query = searchQuery.trim().toLowerCase();
    if (query) {
      result = result.filter(
        (apt) =>
          apt.title.toLowerCase().includes(query) ||
          apt.location.toLowerCase().includes(query)
      );
    }

    result = [...result].sort((a, b) =>
      sortOrder === 'asc' ? a.price - b.price : b.price - a.price
    );

    return result;
  }, [roomsFilter, maxPrice, sortOrder, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [roomsFilter, maxPrice, sortOrder, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredApartments.length / ITEMS_PER_PAGE));
  const paginatedApartments = filteredApartments.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <Navbar className="app-navbar" expand="lg">
        <Container>
          <Navbar.Brand href="#" className="fs-3">
            Renting
          </Navbar.Brand>
          <span className="text-muted d-none d-md-inline">
            Оренда квартир в Україні
          </span>
        </Container>
      </Navbar>

      <Container className="py-4">
        <FilterPanel
          roomsFilter={roomsFilter}
          onRoomsChange={setRoomsFilter}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          minPrice={MIN_PRICE}
          maxPossiblePrice={MAX_PRICE}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <Row className="g-4 mt-4">
          {paginatedApartments.length === 0 ? (
            <Col xs={12}>
              <p className="empty-state">
                За обраними фільтрами квартир не знайдено. Спробуйте змінити параметри пошуку.
              </p>
            </Col>
          ) : (
            paginatedApartments.map((apartment) => (
              <Col key={apartment.id} xs={12} md={6} lg={4}>
                <ApartmentCard
                  apartment={apartment}
                  onRent={() => setSelectedApartment(apartment)}
                />
              </Col>
            ))
          )}
        </Row>

        {totalPages > 1 && (
          <Pagination className="justify-content-center mt-4">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Pagination.Item
                key={page}
                active={page === currentPage}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Pagination.Item>
            ))}
          </Pagination>
        )}
      </Container>

      <BookingModal
        apartment={selectedApartment}
        show={selectedApartment !== null}
        onClose={() => setSelectedApartment(null)}
      />
    </>
  );
}