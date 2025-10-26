// src/components/Wave.jsx
import wave from '../assets/wave.png';

export default function Wave() {
  return (
    <img
      className="wave"
      src={wave}
      alt=""
      aria-hidden="true"
      loading="lazy"
    />
  );
}
