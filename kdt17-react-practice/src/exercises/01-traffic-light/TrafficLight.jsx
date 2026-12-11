import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  // 상태 및 이벤트 함수 작성
  const [lightColor, setLightColor] = useState("red");

  function lightChange() {
    switch (lightColor) {
      case "red":
        setLightColor("yellow");
        break;
      case "yellow":
        setLightColor("green");
        break;
      case "green":
        setLightColor("red");
        break;
      default:
        setLightColor("red");
    }
  }

  function lightReverse() {
    switch (lightColor) {
      case "red":
        setLightColor("green");
        break;
      case "yellow":
        setLightColor("red");
        break;
      case "green":
        setLightColor("yellow");
        break;
      default:
        setLightColor("red");
    }
  }

  function lightReset() {
    setLightColor("red");
  }

  const message = {
    red: "멈추세요!",
    yellow: "주의하세요!",
    green: "출발하세요!",
  };

  return (
    <main className={`${lightColor} traffic-app`}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div
          className={`light red ${lightColor === "red" ? "active" : ""}`}
        ></div>
        <div
          className={`light yellow ${lightColor === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${lightColor === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className={`${lightColor} message`}>{message[lightColor]}</p>

      <div className="actions">
        <button type="button" onClick={lightChange}>
          신호 변경하기
        </button>
        <button type="button" onClick={lightReverse}>
          신호 역행하기
        </button>
        <button type="button" onClick={lightReset}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
