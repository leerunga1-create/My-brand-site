import React from 'react'

const SectionTitle = ({
    eyebrow,
    title,
    linkText,
    href = '#'
}) => {
    return (
        <div className="section-title">

            <h2>{title}</h2>

            <span
                className="line"
                aria-hidden="true"
            />

            {eyebrow && (
                <p className="eyebrow">
                    {eyebrow}
                </p>
            )}

            {linkText && (
                <a href={href}>
                    {linkText} →
                </a>
            )}

        </div>
    )
}

export default SectionTitle