import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import hero1 from '../../images/hero-1.jpg'
import hero2 from '../../images/hero-2.jpg'
import hero3 from '../../images/hero-3.jpg'


//import sustain1 from '../../images/sustain-1.png'

import './Hero.css'

const images = [hero1, hero2, hero3]

const DELAY = 5000

const Hero = () => {
    const { t } = useTranslation()

    const slides = t('hero.slides', {
        returnObjects: true
    })

    const [current, setCurrent] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)

    const goNext = () => {
        setCurrent(prev => (prev + 1) % slides.length)
    }

    const goPrev = () => {
        setCurrent(
            prev => (prev - 1 + slides.length) % slides.length
        )
    }

    useEffect(() => {
        if (!isPlaying) return

        const timer = setTimeout(() => {
            setCurrent(prev => (prev + 1) % slides.length)
        }, DELAY)

        return () => clearTimeout(timer)

    }, [current, isPlaying, slides.length])

    const slide = slides[current]

    return (
        <section className="hero" id="home">

            {/* 배경 이미지 */}

            {images.map((img, index) => (
                <div
                    key={index}
                    className={
                        index === current ? 'bg active' : 'bg'
                    }
                    style={{
                        backgroundImage: `url(${img})`
                    }}
                />
            ))}

            {/* 메인 텍스트 */}

            <div className="inner">
                <div className="text" key={current}>

                    <p className="eyebrow">
                        {slide.eyebrow}
                    </p>

                    <h1>
                        {slide.title.map((line, index) => (
                            <span key={index}>{line}</span>
                        ))}
                    </h1>

                    <div className="hero-desc">
                        {Array.isArray(slide.desc)
                            ? slide.desc.map((line, index) => (
                                <p key={index}>{line}</p>
                            ))
                            : <p>{slide.desc}</p>
                        }
                    </div>

                </div>
            </div>

            {/* 이전 슬라이드 버튼 */}

            <button
                type="button"
                className="arrow prev"
                onClick={goPrev}
                aria-label={t('common.prev')}
            >
                ‹
            </button>

            {/* 다음 슬라이드 버튼 */}

            <button
                type="button"
                className="arrow next"
                onClick={goNext}
                aria-label={t('common.next')}
            >
                ›
            </button>

            {/* 하단 슬라이드 진행 상태 */}

            <div className="controls">

                <div className="count">
                    <strong>
                        {String(current + 1).padStart(2, '0')}
                    </strong>

                    <span>
                        / {String(slides.length).padStart(2, '0')}
                    </span>
                </div>

                <div className="bar">
                    <span
                        key={`${current}-${isPlaying}`}
                        className={isPlaying ? 'fill' : 'fill paused'}
                        style={{
                            animationDuration: `${DELAY}ms`
                        }}
                    />
                </div>

                <button
                    type="button"
                    className="play-button"
                    onClick={() => setIsPlaying(prev => !prev)}
                    aria-label={
                        isPlaying
                            ? t('common.pause')
                            : t('common.play')
                    }
                >
                    {isPlaying ? 'Ⅱ' : '▶'}
                </button>

            </div>

        </section>
    )
}

export default Hero