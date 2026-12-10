import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import useInView from '../../hooks/useInView'

import './About.css'

const GAP = 400

/* 숫자 카운트업 컴포넌트 */

const CountUp = ({ end, start, delay }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!start) return

        const steps = 50
        const duration = 1500

        let step = 0
        let timer

        const wait = setTimeout(() => {

            timer = setInterval(() => {
                step++

                setCount(
                    Math.round((end / steps) * step)
                )

                if (step === steps) {
                    clearInterval(timer)
                }

            }, duration / steps)

        }, delay)

        return () => {
            clearTimeout(wait)
            clearInterval(timer)
        }

    }, [start, end, delay])

    return (
        <strong>
            {count.toLocaleString()}
        </strong>
    )
}

/* About 컴포넌트 */

const About = () => {
    const { t } = useTranslation()

    const title = t('about.title', {
        returnObjects: true
    })

    const desc = t('about.desc', {
        returnObjects: true
    })

    const stats = t('about.stats', {
        returnObjects: true
    })

    const [statsRef, inView] = useInView(0.5)

    return (
        <section className="section about" id="about">
            <div className="inner">

                {/* 섹션 제목 */}

                <SectionTitle
                    title="About yido"
                    eyebrow="CERAMIC STUDIO YIDO"
                />

                {/* 좌우 콘텐츠 */}

                <div className="top">

                    <div className="intro">

                        <h3>
                            {Array.isArray(title)
                                ? title.map((line, index) => (
                                    <span key={index}>
                                        {line}
                                    </span>
                                ))
                                : title
                            }
                        </h3>

                        <Button href="#about">
                            {t('about.button')}
                        </Button>

                    </div>

                    <div className="desc">
                        {desc.map((line, index) => (
                            <p key={index}>
                                {line}
                            </p>
                        ))}
                    </div>

                </div>

                {/* 숫자 통계 */}

                <ul
                    ref={statsRef}
                    className={
                        inView ? 'stats in-view' : 'stats'
                    }
                >
                    {stats.map((item, index) => (
                        <li
                            key={index}
                            className="reveal"
                            style={{
                                '--delay': `${index * GAP}ms`
                            }}
                        >

                            <div className="stat-value">

                                <CountUp
                                    end={item.num}
                                    start={inView}
                                    delay={index * GAP}
                                />

                                <span className="unit">
                                    {item.unit}
                                </span>

                            </div>

                            <span className="label">
                                {item.label}
                            </span>

                        </li>
                    ))}
                </ul>

            </div>
        </section>
    )
}

export default About