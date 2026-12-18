'use client';

import { useEffect, useState } from 'react';

// The time in Ahmedabad, whatever the visitor's own time zone is. It is only known in the
// browser, so the server renders an invisible placeholder of the same width.
export default function LocalTime({ className = '' }) {
    const [time, setTime] = useState('');

    useEffect(() => {
        const update = () => {
            setTime(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }));
        };
        update();
        const interval = setInterval(update, 10000);
        return () => clearInterval(interval);
    }, []);

    if (!time) return <span className={`opacity-0 ${className}`}>00:00 PM IST</span>;
    return <span className={className}>{time} IST</span>;
}
