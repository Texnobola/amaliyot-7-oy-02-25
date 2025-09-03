import { useLocation } from 'react-router-dom';

function Circle() {
    const location = useLocation();
    const { size = 100, color = 'red' } = location.state || {};
    const radius = size / 2 - 10;
    return (
        <>
            <h1>Circle</h1>
            <p>This is a circle shape.</p>
            <div className="circle">
                <svg width={size} height={size}>
                    <circle cx={size/2} cy={size/2} r={radius} stroke="black" strokeWidth="3" fill={color} />
                </svg>
            </div>
        </>
    );
}
export default Circle;