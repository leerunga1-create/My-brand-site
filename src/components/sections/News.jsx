import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'

import custom1 from '../../images/custom-1.png'
import custom2 from '../../images/custom-2.png'
import custom3 from '../../images/custom-3.png'
import custom4 from '../../images/custom-4.png'
import custom5 from '../../images/custom-5.png'
import custom6 from '../../images/custom-6.png'

import './News.css'

const items = [
    { key: 'press', image: custom1 },
    { key: 'video', image: custom2 },
    { key: 'magazine', image: custom3 },
    { key: 'gift', image: custom4 },
    { key: 'supply', image: custom5 },
    { key: 'corporate', image: custom6 }
]

const News = () => {

    const { t } = useTranslation()

    const sliderRef = useRef(null)
    const isDragging = useRef(false)
    const startX = useRef(0)
    const scrollLeft = useRef(0)

    // 이전, 다음 버튼
    const moveSlide = (direction) => {

        const slider = sliderRef.current

        if (!slider) return

        const card = slider.querySelector('.news-slide-card')
        const track = slider.querySelector('.news-slide-track')

        if (!card || !track) return

        const gap = parseFloat(
            getComputedStyle(track).columnGap
        ) || 0

        const distance = card.offsetWidth + gap

        slider.scrollBy({
            left: direction * distance,
            behavior: 'smooth'
        })
    }

    // 마우스를 눌렀을 때
    const handleMouseDown = (e) => {

        if (e.button !== 0) return

        const slider = sliderRef.current

        isDragging.current = true
        startX.current = e.clientX
        scrollLeft.current = slider.scrollLeft

        slider.classList.add('dragging')
    }

    // 마우스를 움직일 때
    const handleMouseMove = (e) => {

        if (!isDragging.current) return

        e.preventDefault()

        const distance = e.clientX - startX.current

        sliderRef.current.scrollLeft =
            scrollLeft.current - distance
    }

    // 마우스를 떼거나 영역을 벗어났을 때
    const handleMouseUp = () => {

        isDragging.current = false

        sliderRef.current?.classList.remove('dragging')
    }

    return (
        <section className="section news" id="news">

            {/* 제목 및 설명 */}

            <div className="inner">

                <SectionTitle
                    title={t('news.title')}
                    linkText={t('news.linkText')}
                    href="#news"
                />

                <div className="news-description">

                    <p>{t('news.desc')}</p>

                    {/* 슬라이드 이동 버튼 */}

                    <div className="news-slide-buttons">

                        <button
                            type="button"
                            onClick={() => moveSlide(-1)}
                            aria-label={t('common.prev')}
                        >
                            ‹
                        </button>

                        <button
                            type="button"
                            onClick={() => moveSlide(1)}
                            aria-label={t('common.next')}
                        >
                            ›
                        </button>

                    </div>

                </div>

            </div>

            {/* 슬라이드 영역 */}

            <div
                className="news-slide-viewport"
                ref={sliderRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                tabIndex={0}
                aria-label={t('news.title')}
            >

                <div className="news-slide-track">

                    {items.map((item) => (

                        <article
                            className="news-slide-card"
                            key={item.key}
                        >

                            <img
                                src={item.image}
                                alt={t(`news.types.${item.key}`)}
                                draggable={false}
                                loading="lazy"
                            />

                            <div className="news-slide-content">

                                <h3>
                                    {t(`news.types.${item.key}`)}
                                </h3>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default News