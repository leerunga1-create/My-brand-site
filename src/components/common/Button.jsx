import React from 'react'

const Button = ({ children, href = '#' }) => {
    return (
        <a href={href} className="btn-outline">
            {children}
            <span aria-hidden="true">→</span>
        </a>
    )
}

export default Button