import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useContext(LanguageContext);

  return (
    <footer className="bg-dark text-light pt-4 pb-2 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h4 className="fw-bold">📿 {t('footerTitle')}</h4>
            <p>{t('footerDescription')}</p>
          </div>

          <div className="col-md-4 mb-3">
            <h5>{t('quickLinks')}</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-light text-decoration-none">{t('navHome')}</Link></li>
              <li><Link to="/KumbhMela" className="text-light text-decoration-none">{t('navKumbhMela')}</Link></li>
              <li><Link to="/contact" className="text-light text-decoration-none">{t('navContact')}</Link></li>
              <li><Link to="/ujjain" className="text-light text-decoration-none">{t('navUjjain')}</Link></li>
            </ul>
          </div>

          <div className="col-md-4 mb-3">
            <h5>{t('contactInfo')}</h5>
            <p>📍 {t('footerAddress')}</p>
            <p>📧 {t('footerEmail')}</p>
            <p>📞 {t('footerPhone')}</p>
          </div>
        </div>

        <hr className="border-top border-light" />

        <p className="text-center mb-0">
          &copy; {new Date().getFullYear()} {t('footerTitle')}. {t('footerRights')}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
