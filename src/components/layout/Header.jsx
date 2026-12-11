import React, { useState } from 'react'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'
import './Header.css'

const menuIds = [
    'about',
    'business',
    'sustain',
    'projects',
    'contact',
    'news'
]

const Header = () => {
    const { t, i18n } = useTranslation()

    const [menuOpen, setMenuOpen] = useState(false)

    const menus = t('header.menus', {
        returnObjects: true
    })

    const changeLang = (lang) => {
        if (lang === i18n.language) return

        const html = document.documentElement

        html.classList.add('lang-fade')

        setTimeout(async () => {
            try {
                await i18n.changeLanguage(lang)

                localStorage.setItem('lang', lang)

                html.lang = lang
            } finally {
                html.classList.remove('lang-fade')
            }
        }, 250)
    }



    
    return (
        <header className="header">
            <div className="inner">

                <div className="brand">
                    <Logo />
                </div>

                <nav className={menuOpen ? 'nav open' : 'nav'}>
                    <ul className="gnb">
                        {menuIds.map((menu, index) => (
                            <li key={menu}>
                                <a
                                    href={`#${menu}`}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {menus[index]}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="lang">
                        <button
                            type="button"
                            className={
                                i18n.language === 'ko' ? 'active' : ''
                            }
                            onClick={() => changeLang('ko')}
                        >
                            KOR
                        </button>

                        <span>|</span>

                        <button
                            type="button"
                            className={
                                i18n.language === 'en' ? 'active' : ''
                            }
                            onClick={() => changeLang('en')}
                        >
                            ENG
                        </button>
                    </div>
                </nav>

                <button
                    type="button"
                    className="menu-toggle"
                    aria-label="메뉴 열기 및 닫기"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(prev => !prev)}
                >
                    <span />
                    <span />
                    <span />
                </button>

            </div>
        </header>
    )
}

export default Header