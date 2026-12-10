import React from 'react'
import { useTranslation } from 'react-i18next'

import SectionTitle from '../common/SectionTitle'

import project1 from '../../images/project-1.png'
import project2 from '../../images/project-2.png'

import './Projects.css'

const images = [
    project1,
    project2
]

const Projects = () => {

    const { t } = useTranslation()

    const items = t('projects.items', {
        returnObjects: true
    })

    return (
        <section
            className="section projects"
            id="projects"
        >
            <div className="inner">

                <SectionTitle
                    title="yido Project"
                    linkText={t('projects.linkText')}
                    href="#projects"
                />

                <div className="project-list">

                    {items.map((item, index) => (

                        <article
                            key={index}
                            className={
                                index % 2 === 0
                                    ? 'project-card'
                                    : 'project-card reverse'
                            }
                        >

                            <div className="project-image">

                                <img
                                    src={images[index]}
                                    alt={item.title}
                                    loading="lazy"
                                />

                            </div>

                            <div className="project-content">

                                <h3>
                                    {item.title}
                                </h3>

                                <p>
                                    {item.desc}
                                </p>

                                <a
                                    href={item.href}
                                    className="project-button"
                                >
                                    {t('projects.button')} →
                                </a>

                            </div>

                        </article>

                    ))}

                </div>

            </div>
        </section>
    )
}

export default Projects