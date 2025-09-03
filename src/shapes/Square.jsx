import { useLocation } from 'react-router-dom';

function Square() {
  const location = useLocation();
  const { size = 100, color = 'blue' } = location.state || {};
  const rectSize = size - 40;
  return (
    <>
      <h1>Square</h1>
      <p>This is a square shape.</p>
      <div className="square">
        <svg width={size} height={size}>
          <rect x={20} y={20} width={rectSize} height={rectSize} stroke="black" strokeWidth="3" fill={color} />
        </svg>
      </div>
    </>
  );
}
export default Square;
