import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

import SectionTitle from '../common/SectionTitle'

import pottery1 from '../../images/pottery-1.png'
import pottery2 from '../../images/pottery-2.png'
import pottery3 from '../../images/pottery-3.png'
import pottery4 from '../../images/pottery-4.png'
import pottery5 from '../../images/pottery-5.png'

import './Business.css'

const images = [
    pottery1,
    pottery2,
    pottery4,
    pottery3,
    pottery5
]

const Business = () => {

    const { t } = useTranslation()

    const items = t('business.items', {
        returnObjects: true
    })

    const [active, setActive] = useState(1)

    return (
        <section
            className="section business"
            id="business"
        >
            <div className="inner">

                <SectionTitle
                    title="yido pottery"
                    linkText={t('business.linkText')}
                    href="#business"
                />

                <div
                    className="pottery-list"
                    onMouseLeave={() => setActive(1)}
                >

                    {items.map((item, index) => (

                        <button
                            type="button"
                            key={index}

                            className={
                                active === index
                                    ? 'pottery-card active'
                                    : 'pottery-card'
                            }

                            onMouseEnter={() => setActive(index)}
                            onFocus={() => setActive(index)}
                            onClick={() => setActive(index)}
                            aria-pressed={active === index}
                        >

                            <img
                                src={images[index]}
                                alt={item.name}
                                loading="lazy"
                            />

                            <div className="pottery-content">

                                <p className="pottery-en">
                                    {item.enName}
                                </p>

                                <h3>
                                    {item.name}
                                </h3>

                                <p className="pottery-desc">
                                    {item.desc}
                                </p>

                            </div>

                        </button>

                    ))}

                </div>

            </div>
        </section>
    )
}

export default Business