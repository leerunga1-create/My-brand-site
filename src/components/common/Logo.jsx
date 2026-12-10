import React from 'react'

const Logo = () => {
    return (
        <a href="#home" className="logo" aria-label="이도 홈">

            <svg
                className="logo-icon"
                viewBox="0 0 100 100"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                {/* 도자기 외곽선 */}
                <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                >
                    <ellipse
                        cx="50"
                        cy="10"
                        rx="21"
                        ry="4.5"
                    />

                    <path d="
                        M29 10
                        C36 24 23 22 13 35
                        C-4 57 12 77 29 85
                        Q34 88 32 92
                        Q50 97 68 92
                        Q66 88 71 85
                        C88 77 104 57 87 35
                        C77 22 64 24 71 10
                    " />

                    <path d="
                        M32 92
                        Q29 98 50 98
                        Q71 98 68 92
                    " />
                </g>

                {/* 도자기 내부 곡선 */}
                <path
                    d="M8 56 C17 33 65 43 70 23
                       C69 47 22 38 8 56Z"
                    fill="currentColor"
                />

                <path
                    d="M29 81 C43 61 88 72 92 47
                       C94 76 49 65 29 81Z"
                    fill="currentColor"
                />
            </svg>

            <span className="logo-text">yido</span>

        </a>
    )
}

export default Logo