import React, { useContext, useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import swal from 'sweetalert';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { LanguageContext } from '../context/LanguageContext';

const Contact = () => {
  const { t } = useContext(LanguageContext);
  const [contact, setContact] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    swal(t('contactSuccessTitle'), t('contactSuccessMessage'), 'success');

    setContact({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div style={{ backgroundColor: '#f8f9fa', padding: '60px 0' }}>
      <Container>
        <h2 className="text-center mb-4 fw-bold">{t('contactPageTitle')}</h2>
        <p className="text-center mb-5 text-muted">{t('contactPageSubtitle')}</p>
        <Row>
          <Col md={4}>
            <Card className="p-4 mb-4 shadow-sm border-0">
              <h5 className="mb-3 fw-bold">{t('getInTouch')}</h5>
              <p><FaMapMarkerAlt className="me-2 text-danger" /> {t('contactAddress')}</p>
              <p><FaEnvelope className="me-2 text-primary" /> {t('contactEmail')}</p>
              <p><FaPhone className="me-2 text-success" /> {t('contactPhone')}</p>
            </Card>
          </Col>

          <Col md={8}>
            <Card className="p-4 shadow-sm border-0">
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>{t('contactName')}</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={contact.name}
                        onChange={handleChange}
                        placeholder={t('contactPlaceholderName')}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>{t('contactEmail')}</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={contact.email}
                        onChange={handleChange}
                        placeholder={t('contactPlaceholderEmail')}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>{t('contactSubject')}</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={contact.subject}
                    onChange={handleChange}
                    placeholder={t('contactPlaceholderSubject')}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>{t('contactMessage')}</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="message"
                    value={contact.message}
                    onChange={handleChange}
                    placeholder={t('contactPlaceholderMessage')}
                    required
                  />
                </Form.Group>
                <div className="text-end">
                  <Button type="submit" variant="primary">
                    {t('contactSubmit')}
                  </Button>
                </div>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
