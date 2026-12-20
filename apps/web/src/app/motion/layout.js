import RememberStyle from '@/components/RememberStyle';

// Every page of the Motion style lives under /motion. Opening one makes Motion the style that
// yash.plyxs.in opens next time.
export default function MotionLayout({ children }) {
    return (
        <>
            <RememberStyle style="motion" />
            {children}
        </>
    );
}
