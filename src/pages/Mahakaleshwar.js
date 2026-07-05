import React, { useContext } from 'react';
import { Container, Row, Col, Carousel } from 'react-bootstrap';
import './Mahakaleshwar.css';
import { LanguageContext } from '../context/LanguageContext';

const Mahakaleshwar = () => {
  const { t } = useContext(LanguageContext);

  return (
    <>
      <div className="header">
        <i className="fa-solid fa-gopuram"></i>
        <h1 className="text-center text-purple mt-2 me-3">
          {t('mahakalPageTitle')}
        </h1>
        <a
          href="https://shrimahakaleshwar.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            cursor: 'pointer',
            color: '#fff',
            backgroundColor: '#333',
            border: 'none',
            padding: '10px 20px',
            fontSize: '16px',
            borderRadius: '5px',
            textDecoration: 'none',
            transition: 'background-color 0.3s',
          }}
          onMouseOver={e => e.target.style.backgroundColor = '#3a2c69'}
          onMouseOut={e => e.target.style.backgroundColor = '#333'}
        >
          {t('bookTicket')}
        </a>
      </div>

      <Container className="mahakal-container py-5">
        <section className="temple-banner text-white text-center d-flex align-items-center">
          <div className="container py-5">
            <h2 className="display-5 fw-bold text-white mb-4">{t('templeHistory')}</h2>
            <p className="lead mb-3">{t('templeHistoryText')}</p>
          </div>
        </section>

        <Col md={9} sm={12} className="my-5 ">
          <div className="timings-card p-5 shadow-lg rounded">
            <h2 className="text-purple mb-4 fw-bold">{t('templeTimings')}</h2>
            <ul className="list-unstyled timings-list">
              <li><strong>{t('bhasmaAarti')}:</strong> <span className="time-slot">4:00 AM - 5:00 AM</span></li>
              <li><strong>{t('morningPooja')}:</strong> <span className="time-slot">7:00 AM - 7:30 AM</span></li>
              <li><strong>{t('middayPooja')}:</strong> <span className="time-slot">10:00 AM - 10:30 AM</span></li>
              <li><strong>{t('eveningPooja')}:</strong> <span className="time-slot">5:00 PM - 5:30 PM</span></li>
              <li><strong>{t('aarti')}:</strong> <span className="time-slot">7:00 PM - 7:30 PM</span></li>
              <li><strong>{t('closingTime')}:</strong> <span className="time-slot">11:00 PM</span></li>
            </ul>
          </div>
        </Col>

        <section className="my-5">
          <Row className="align-items-center">
            <Col md={6}>
              <img src="/images/bhasmarti_mahakal_ujjain.jpg" alt="Bhasma Aarti" className="img-fluid rounded shadow" />
            </Col>
            <Col md={6}>
              <h3 className="text-purple mb-3">{t('aboutBhasmaAarti')}</h3>
              <p>{t('bhasmaAartiDetail')}</p>
              <a href="https://shrimahakaleshwar.com/bhasmarti" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary mt-3">
                {t('bhasmaAartiBooking')}
              </a>
            </Col>
          </Row>
        </section>

        <Row className="mt-5 justify-content-center">
          <Col md={10} sm={12}>
            <h3 className="text-purple mb-4 text-center">{t('templeGallery')}</h3>
            <Carousel fade interval={3500} pause="hover" controls indicators>
              <Carousel.Item>
                <img className="d-block w-100 h-80 rounded gallery-img" src="/images/m1.jpg" alt="Mahakaleshwar Temple Front View" />
                <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
                  <h5>{t('galleryMainView')}</h5>
                  <p>{t('galleryMainViewText')}</p>
                </Carousel.Caption>
              </Carousel.Item>
              <Carousel.Item>
                <img className="d-block w-100 h-80 rounded gallery-img" src="/images/m2.jpg" alt="Temple Courtyard" />
                <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
                  <h5>{t('galleryCourtyard')}</h5>
                  <p>{t('galleryCourtyardText')}</p>
                </Carousel.Caption>
              </Carousel.Item>
              <Carousel.Item>
                <img className="d-block w-100 h-80 rounded gallery-img" src="/images/m3.webp" alt="Temple Interior" />
                <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
                  <h5>{t('galleryInterior')}</h5>
                  <p>{t('galleryInteriorText')}</p>
                </Carousel.Caption>
              </Carousel.Item>
              <Carousel.Item>
                <img className="d-block w-100 h-80 rounded gallery-img" src="/images/m4.jpg" alt="Devotees Performing Aarti" />
                <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
                  <h5>{t('galleryAarti')}</h5>
                  <p>{t('galleryAartiText')}</p>
                </Carousel.Caption>
              </Carousel.Item>
              <Carousel.Item>
                <img className="d-block w-100 h-80 rounded gallery-img" src="/images/m5.webp" alt="Temple at Night" />
                <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
                  <h5>{t('galleryNight')}</h5>
                  <p>{t('galleryNightText')}</p>
                </Carousel.Caption>
              </Carousel.Item>
            </Carousel>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Mahakaleshwar;
