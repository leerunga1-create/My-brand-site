import React from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'

import './Footer.css'

const menuIds = [
    'about',
    'business',
    'sustain',
    'projects',
    'contact',
    'news'
]

const Footer = () => {

    const { t } = useTranslation()

    const menus = t('footer.menus', {
        returnObjects: true
    })

    return (
        <footer className="footer">
            <div className="inner">

                {/* 로고 */}

                <div className="footer-logo">
                    <Logo />
                </div>

                {/* 하단 메뉴 */}

                <nav className="footer-nav">
                    <ul className="footer-menu">

                        {menuIds.map((id, index) => (
                            <li key={id}>
                                <a href={`#${id}`}>
                                    {menus[index]}
                                </a>
                            </li>
                        ))}

                    </ul>
                </nav>

                {/* 회사 정보 및 정책 */}

                <div className="footer-bottom">

                    <div className="footer-info">
                        <p>{t('footer.address')}</p>
                    </div>
                    <div className="tel">
                        <p>{t('footer.tel')}</p>
                    </div>


                    <div className="footer-policy">

                        <a href="#privacy">
                            {t('footer.privacy')}
                        </a>

                        <a href="#terms">
                            {t('footer.terms')}
                        </a>

                    </div>

                </div>

                {/* 저작권 */}

                <p className="footer-copyright">
                    {t('footer.copy')}
                </p>

            </div>
        </footer>
    )
}

export default Footer