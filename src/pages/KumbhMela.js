import React, { useContext } from 'react';
import { Container, Row, Col, Card, Table, InputGroup, FormControl, Button, Badge } from 'react-bootstrap';
import { FaUser, FaCalendarAlt, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';
import { LanguageContext } from '../context/LanguageContext';

const KumbhMela = () => {
  const { t } = useContext(LanguageContext);

  return (
    <Container className="my-4">
      <Row>
        <Col md={8}>
          <p><FaCalendarAlt /> October 18, 2027</p>
          <h2>{t('kumbhPageTitle')}</h2>
          <p><FaUser /> Admin</p>
          <p>December 30, 2027</p>

          <img src="/images/Kumbh3.jpg" alt="Shihast 2028 Crowd" className="img-fluid my-3" />

          <p>{t('kumbhPageIntro')}</p>
          <p>{t('kumbhPageIntro2')}</p>

          <h4>{t('snanSchedule')}</h4>
          <Table striped bordered responsive>
            <thead>
              <tr>
                <th>{t('tableDate')}</th>
                <th>{t('tableDay')}</th>
                <th>{t('tableOccasion')}</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>14 April 2028</td><td>Friday</td><td>1st Shahi Snan</td></tr>
              <tr><td>18 April 2028</td><td>Tuesday</td><td>Somvati Amavasya Snan</td></tr>
              <tr><td>21 April 2028</td><td>Friday</td><td>2nd Shahi Snan</td></tr>
              <tr><td>27 April 2028</td><td>Thursday</td><td>Vaishakh Purnima Snan</td></tr>
              <tr><td>03 May 2028</td><td>Monday</td><td>3rd Shahi Snan</td></tr>
              <tr><td>09 May 2028</td><td>Sunday</td><td>Kumbh Snan</td></tr>
              <tr><td>15 May 2028</td><td>Saturday</td><td>Kumbh Snan</td></tr>
              <tr><td>22 May 2028</td><td>Thursday</td><td>Kumbh Snan</td></tr>
            </tbody>
          </Table>

          <p>{t('festivalNote')}</p>
          <p><span role="img" aria-label="views">📊</span> {t('postViews')}: 746</p>

          <div className="my-3">
            <Badge bg="secondary" className="me-2">{t('tagsKumbh')}</Badge>
            <Badge bg="info" className="me-2">{t('tagsSimhastha')}</Badge>
            <Badge bg="warning" text="dark">{t('tagsUjjain')}</Badge>
          </div>
        </Col>

        <Col md={4}>
          <h5>{t('search')}</h5>
          <InputGroup className="mb-3">
            <FormControl placeholder={t('searchPlaceholder')} />
            <Button variant="primary">🔍</Button>
          </InputGroup>

          <h5>{t('followUs')}</h5>
          <div className="d-flex gap-2 mb-3">
            <Button variant="primary"><FaFacebookF /></Button>
            <Button variant="info"><FaTwitter /></Button>
            <Button variant="danger"><FaYoutube /></Button>
          </div>

          <Card className="p-2 mb-3">
            <h6>{t('stays')}</h6>
            <FormControl placeholder={t('goingTo')} className="mb-2" />
            <FormControl type="date" className="mb-2" />
            <FormControl type="date" className="mb-2" />
            <Button variant="primary">{t('search')}</Button>
            <small className="text-muted mt-2">{t('poweredBy')}</small>
          </Card>

          <h5>{t('recentPost')}</h5>
          <ul className="list-unstyled">
            <li>📅 <strong>March 2, 2025</strong><br />महाकुंभ 2025 की महत्त्वपूर्ण सीखें: भविष्य के लिए</li>
            <li>📅 <strong>January 12, 2025</strong><br />महाकुंभ मेले के दौरान मुख्य स्नान पर्व</li>
            <li>📅 <strong>January 10, 2025</strong><br />महाकुंभ 2025: संगम नगरी के रेलवे स्टेशनों पर</li>
            <li>📅 <strong>January 10, 2025</strong><br />महाकुंभ 2025: हेलीकॉप्टर सेवा से करें तीर्थ यात्रा</li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
};

export default KumbhMela;
