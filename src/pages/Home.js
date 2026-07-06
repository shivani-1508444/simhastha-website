import React, { useContext } from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import TempleCard from '../components/TempleCard';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';

const templeData = [
  { id: 1, titleKey: 'temple1Title', descriptionKey: 'temple1Description', image: process.env.PUBLIC_URL + '/images/Chintaman-ganesh.jpg' },
  { id: 2, titleKey: 'temple2Title', descriptionKey: 'temple2Description', image: process.env.PUBLIC_URL + '/images/Harsiddhi-mata.jpg' },
  { id: 3, titleKey: 'temple3Title', descriptionKey: 'temple3Description', image: process.env.PUBLIC_URL + '/images/Kal-bherav.jpg' },
  { id: 4, titleKey: 'temple4Title', descriptionKey: 'temple4Description', image: process.env.PUBLIC_URL + '/images/Gad-kalika.jpg' },
  { id: 5, titleKey: 'temple5Title', descriptionKey: 'temple5Description', image: process.env.PUBLIC_URL + '/images/Mangal-nath.jpg' },
  { id: 6, titleKey: 'temple6Title', descriptionKey: 'temple6Description', image: process.env.PUBLIC_URL + '/images/Vikarant-bherav.jpg' },
];

const Home = () => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="container mt-4">
      <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false} interval={3000} transitionTime={800}>
        <div><img src={process.env.PUBLIC_URL + '/images/Kumbh1.jpg'} alt="Kumbh Mela 1" /></div>
        <div><img src={process.env.PUBLIC_URL + '/images/Kumbh2.jpg'} alt="Kumbh Mela 2" /></div>
        <div><img src={process.env.PUBLIC_URL + '/images/Kumbh3.jpg'} alt="Kumbh Mela 3" /></div>
      </Carousel>

      <h2 className="text-center mt-5 mb-4">{t('exploreTemples')}</h2>
      <div className="row">
        {templeData.map((temple) => (
          <TempleCard key={temple.id} id={temple.id} title={t(temple.titleKey)} description={t(temple.descriptionKey)} image={temple.image} buttonLabel={t('readMore')} />
        ))}
      </div>

      <div className="text-center my-5">
        <h2 className="mb-3">{t('exploreUjjain')}</h2>
        <p className="mb-3">{t('templeSectionSubtitle')}</p>
        <Link to="/ujjain" className="btn btn-success px-4 py-2">
          {t('exploreUjjain')}
        </Link>
      </div>

      <div className="container my-5">
        <h1 className="text-center mb-4">{t('mahakalSawariHeading')}</h1>
        <div className="text-center">
          <video width="80%" height="auto" controls autoPlay muted loop style={{ borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
            <source src={process.env.PUBLIC_URL + '/Videos/Mahakal-sawari.mp4'} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <p className="mt-4 text-center" style={{ fontSize: '18px' }}>
          {t('mahakalSawariText')}
          <br/>
          <span style={{ fontSize: '16px', color: '#555' }}>
            The Mahakal Sawari is a grand procession where Lord Mahakaleshwar tours the city of Ujjain on a palanquin to bless his devotees. This traditional event is celebrated with immense devotion, music, and cultural performances, especially during the holy month of Shravan.
          </span>
        </p>

        <div className="text-center">
          <br />
          <h1>{t('bhasmaAartiHeading')}</h1>
          <br />
          <video width="80%" height="auto" controls autoPlay muted loop style={{ borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
            <source src={process.env.PUBLIC_URL + '/Videos/Basam-aarti.mp4'} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <p className="mt-4 text-center" style={{ fontSize: '18px' }}>
          {t('bhasmaAartiText')}
          <br/>
          <span style={{ fontSize: '16px', color: '#555' }}>
            The Bhasma Aarti is a unique and highly revered morning ritual at the Mahakaleshwar Temple, performed daily before dawn. Lord Shiva is worshiped with sacred ash (Bhasma), signifying the cycle of life and death, drawing thousands of devotees seeking divine blessings.
          </span>
        </p>
      </div>
    </div>
  );
};

export default Home;
