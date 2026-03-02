export default function manifest() {
    return {
        name: 'Umaira Fatima - Web Developer',
        short_name: 'Umaira Fatima',
        description: "Umaira Fatima is a Full Stack Web Developer. She builds fast, clean, and responsive web apps using React, Node.js, Express and MongoDB.",
        start_url: '/',
        display: 'standalone',
        background_color: '#fff',
        theme_color: '#fff',
        icons: [
            {
                src: '/icon.png',
                sizes: 'any',
                type: 'image/png',
            },
        ],
    }
}