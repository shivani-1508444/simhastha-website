import React, { useContext, useState } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { FaMapMarkerAlt, FaUsers, FaLightbulb, FaHandshake } from 'react-icons/fa';
import swal from 'sweetalert';
import { LanguageContext } from '../context/LanguageContext';

const About = () => {
  const { t } = useContext(LanguageContext);
  const [feedback, setFeedback] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFeedback({ ...feedback, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    swal(t('feedbackSuccessTitle'), t('feedbackSuccessMessage'), 'success');

    setFeedback({
      name: '',
      email: '',
      message: '',
    });
  };

  return (
    <div>
      <div style={{
        background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url(/images/images.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '80px 0',
        color: 'white',
        textAlign: 'center'
      }}>
        <Container>
          <h1 className="display-5 fw-bold">{t('aboutPageTitle')}</h1>
          <p className="lead">{t('aboutPageSubtitle')}</p>
          <Button variant="light" href="/contact">{t('contactUs')}</Button>
        </Container>
      </div>

      <Container className="my-5">
        <Row className="mb-4">
          <Col md={12}>
            <h2 className="text-center mb-4">{t('whoWeAre')}</h2>
            <p className="text-muted text-center">{t('whoWeAreText')}</p>
          </Col>
        </Row>

        <Row className="text-center mb-5">
          <Col md={3}>
            <FaMapMarkerAlt size={40} className="mb-2 text-primary" />
            <h5>{t('highlight1Title')}</h5>
            <p>{t('highlight1Text')}</p>
          </Col>
          <Col md={3}>
            <FaUsers size={40} className="mb-2 text-success" />
            <h5>{t('highlight2Title')}</h5>
            <p>{t('highlight2Text')}</p>
          </Col>
          <Col md={3}>
            <FaLightbulb size={40} className="mb-2 text-warning" />
            <h5>{t('highlight3Title')}</h5>
            <p>{t('highlight3Text')}</p>
          </Col>
          <Col md={3}>
            <FaHandshake size={40} className="mb-2 text-danger" />
            <h5>{t('highlight4Title')}</h5>
            <p>{t('highlight4Text')}</p>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col md={10}>
            <Card className="p-4 shadow-sm border-0 mb-5">
              <Card.Body>
                <h4 className="mb-3">{t('missionTitle')}</h4>
                <p>{t('missionText1')}</p>
                <p>{t('missionText2')}</p>
                <p>{t('missionText3')}</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="p-4 shadow-sm border-0">
              <h4 className="mb-3 text-center">{t('feedbackTitle')}</h4>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>{t('feedbackName')}</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={feedback.name}
                    onChange={handleChange}
                    placeholder={t('feedbackPlaceholderName')}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>{t('feedbackEmail')}</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={feedback.email}
                    onChange={handleChange}
                    placeholder={t('feedbackPlaceholderEmail')}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>{t('feedbackMessage')}</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="message"
                    value={feedback.message}
                    onChange={handleChange}
                    placeholder={t('feedbackPlaceholderMessage')}
                    required
                  />
                </Form.Group>

                <div className="text-center">
                  <Button variant="primary" type="submit">
                    {t('feedbackSubmit')}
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

export default About;
