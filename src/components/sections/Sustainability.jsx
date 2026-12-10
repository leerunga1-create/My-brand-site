import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

import SectionTitle from '../common/SectionTitle'

import cheongdam1 from '../../images/cheongdam-1.png'
import cheongdam2 from '../../images/cheongdam-2.png'
import cheongdam3 from '../../images/cheongdam-3.png'
import cheongdam4 from '../../images/cheongdam-4.png'

import './Sustainability.css'

const images = [
    cheongdam1,
    cheongdam2,
    cheongdam3,
    cheongdam4
]

const Sustainability = () => {

    const { t } = useTranslation()

    const items = t('sustain.items', {
        returnObjects: true
    })

    const [active, setActive] = useState(0)

    return (
        <section
            className="section sustainability"
            id="sustain"
        >

            <div className="inner">

                <SectionTitle
                    title="yido CHEONGDOM"
                    linkText={t('sustain.linkText')}
                    href="#sustain"
                />

            </div>

            <div
                className="cheongdam-list"
                onMouseLeave={() => setActive(0)}
            >

                {items.map((item, index) => (

                    <button
                        type="button"
                        key={index}

                        className={
                            active === index
                                ? 'cheongdam-card active'
                                : 'cheongdam-card'
                        }

                        onMouseEnter={() => setActive(index)}
                        onFocus={() => setActive(index)}
                        onClick={() => setActive(index)}
                        aria-pressed={active === index}
                    >

                        <img
                            src={images[index]}
                            alt={item.title}
                            loading="lazy"
                        />

                        <div className="cheongdam-content">

                            <p>
                                {item.en}
                            </p>

                            <h3>
                                {item.title}
                            </h3>

                            <span className="cheongdam-line" />

                        </div>

                    </button>

                ))}

            </div>

        </section>
    )
}

export default Sustainability