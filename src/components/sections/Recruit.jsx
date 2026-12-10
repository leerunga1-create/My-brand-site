import React from 'react'
import { useTranslation } from 'react-i18next'

import recruit1 from '../../images/recruit-1.png'

import './Recruit.css'

const Recruit = () => {

    const { t } = useTranslation()

    return (
        <section
            className="recruit"
            id="contact"
            style={{
                backgroundImage: `url(${recruit1})`
            }}
        >

            <div className="recruit-overlay" />

            <div className="inner">

                <div className="recruit-content">

                    <p className="recruit-eyebrow">
                        TOGETHER WITH YIDO
                    </p>

                    <h2>
                        {t('recruit.title')}
                    </h2>

                    <p className="recruit-desc">
                        {t('recruit.desc')}
                    </p>

                    <div className="recruit-buttons">

                        <a
                            href={t('recruit.careerHref')}
                            className="recruit-button primary"
                        >
                            {t('recruit.career')} →
                        </a>

                        <a
                            href={t('recruit.contactHref')}
                            className="recruit-button secondary"
                        >
                            {t('recruit.contact')} →
                        </a>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Recruit