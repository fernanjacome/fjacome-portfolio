import "./PhoneFrame.css";
import iPhoneFrame from "/iphone.png"; // cambia el nombre

export default function PhoneFrame({ children }) {
  return (
    <div className="device-wrapper phone">
      <img src={iPhoneFrame} className="device-frame" />
      <div className="device-screen phone-screen">{children}</div>
    </div>
  );
}
