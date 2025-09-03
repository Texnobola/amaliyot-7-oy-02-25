import { useLocation } from 'react-router-dom';

function Triangle() {
  const location = useLocation();
  const { size = 100, color = 'green' } = location.state || {};
  const points = `${size/2},${size*0.15} ${size*0.9},${size*0.85} ${size*0.1},${size*0.85}`;
  return (
    <>
      <h1>Triangle</h1>
      <p>This is a triangle shape.</p>
      <div className="triangle">
        <svg width={size} height={size}>
          <polygon points={points} stroke="black" strokeWidth="3" fill={color} />
        </svg>
      </div>
    </>
  );
}
export default Triangle;
