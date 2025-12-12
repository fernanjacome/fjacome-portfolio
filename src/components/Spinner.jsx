export default function Spinner({
  size = 40, // tamaño en px
  color = "#fff", // color del spinner
  center = false, // centrar automáticamente
}) {
  return (
    <div
      className={`spinner ${center ? "center" : ""}`}
      style={{
        "--spinner-size": `${size}px`,
        "--spinner-color": color,
      }}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="spinner-blade" />
      ))}
    </div>
  );
}
