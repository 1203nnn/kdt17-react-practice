import { useState, useRef } from "react";
import "./Battery.css";

function Battery() {
  const chargeClick = useRef(0);
  const last = useRef(40);
  const [batteryLevel, setBatteryLevel] = useState(40);
  const [lastUsage, setLastUsage] = useState(null);
  const [lastCharge, setLastCharge] = useState(null);
  const [historyOccult, setHistoryOccult] = useState(true);
  const [fluctuate, setFluctuate] = useState(null);
  // 이벤트 핸들러 작성
  function batteryCharge() {
    const before = last.current;
    const next = before + 10;
    last.current = next;
    setLastCharge(before);
    setBatteryLevel(next);
    setFluctuate(true);
    chargeClick.current += 1;
  }

  function batteryUsage() {
    const before = last.current;
    const next = before - 10;
    last.current = next;
    setLastUsage(before);
    setBatteryLevel(next);
    setFluctuate(false);
  }

  function batteryReset() {
    setBatteryLevel(40);
    last.current = 40;
    chargeClick.current = 0;
    setLastUsage(null);
    setLastCharge(null);
    setFluctuate(null);
  }

  function swchiHistory() {
    setHistoryOccult(!historyOccult);
  }

  let batteryColor = "yellow";

  if (batteryLevel <= 20) {
    batteryColor = "red";
  }
  if (batteryLevel > 20 && batteryLevel < 60) {
    batteryColor = "yellow";
  }
  if (batteryLevel >= 60) {
    batteryColor = "green";
  }

  let batteryText = "배터리 충전이 필요합니다.";

  if (batteryLevel === 0) {
    batteryText = "배터리가 방전 되었습니다.";
  }
  if (batteryLevel > 0 && batteryLevel < 30) {
    batteryText = "배터리가 부족합니다.";
  }
  if (batteryLevel >= 30 && batteryLevel < 60) {
    batteryText = "배터리 충전이 필요합니다.";
  }
  if (batteryLevel >= 60 && batteryLevel < 100) {
    batteryText = "배터리 사용 가능";
  }
  if (batteryLevel === 100) {
    batteryText = "충전이 완료 되었습니다!";
  }

  return (
    <main className="battery-app">
      <div className="battery-card">
        <header className="battery-header">
          <h1>Battery Simulator</h1>
          <span className="battery-version">V.01</span>
        </header>
        <section className="battery-display">
          <p className="battery-label">BATTERY LEVEL</p>
          <p className="battery-percent">
            <strong>{batteryLevel}</strong>
            <span>%</span>
          </p>
          <div className="battery-gauge">
            <div className="battery-body">
              <div className={`battery-cells ${batteryColor}`}>
                <span
                  className={`cell ${batteryLevel >= 10 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${batteryLevel >= 20 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${batteryLevel >= 30 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${batteryLevel >= 40 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${batteryLevel >= 50 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${batteryLevel >= 60 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${batteryLevel >= 70 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${batteryLevel >= 80 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${batteryLevel >= 90 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${batteryLevel === 100 ? "active" : ""}`}
                ></span>
              </div>
            </div>
            <div className="battery-terminal"></div>
          </div>
          <div className="battery-scale">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <p className={`battery-message ${batteryColor}`} aria-live="polite">
            {batteryText}
          </p>
        </section>
        <div className="battery-actions">
          <button
            type="button"
            className="btn-use"
            disabled={batteryLevel === 0}
            onClick={batteryUsage}
          >
            <svg
              className="bi bi-dash"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
            </svg>
            사용하기
          </button>
          <button
            type="button"
            className="btn-charge"
            disabled={batteryLevel === 100}
            onClick={batteryCharge}
          >
            <svg
              className="bi bi-plus"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
            </svg>
            충전하기
          </button>
        </div>
        <div className="battery-footer">
          <button type="button" className="btn-history" onClick={swchiHistory}>
            충전 기록 확인
          </button>
          <button type="button" className="btn-reset" onClick={batteryReset}>
            <svg
              className="bi bi-arrow-clockwise"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
              />
              <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
            </svg>
            초기화
          </button>
        </div>
        <div className={`battery-history ${historyOccult ? "occult" : ""}`}>
          <p>{`누적 충전 ${chargeClick.current}회`}</p>
          <p>
            {lastCharge !== null
              ? `마지막 충전 잔량 ${lastCharge}%`
              : "충전 직전 기록이 없습니다."}
          </p>
          {fluctuate !== null && (
            <p>
              {fluctuate
                ? `충전 ${lastCharge}%에서 ${batteryLevel}%로 증가`
                : `사용 ${lastUsage}%에서 ${batteryLevel}%로 감소`}
            </p>
          )}
        </div>

        {/* 추가 미션 3. 아래 버튼의 주석을 풀고 전원이 켜지면 aria-pressed를 true로 바꿔 주세요. */}
        {/*
        <button type="button" className="power" aria-pressed="false">
          전원 켜기
        </button>
        */}

        {/* 추가 미션 1, 2. 충전 기록 확인을 눌렀을 때만 아래 영역을 보여 주세요. */}
        {/* 미션 1은 p, 미션 2는 ol을 사용합니다. 예시 값은 실제 기록으로 바꿔 주세요. */}
        {/*
        <section className="record">
          <strong>누적 충전 1회</strong>
          <p>마지막 충전 직전 40%</p>
          <ol>
            <li>충전 40%에서 50%로 변경</li>
            <li>사용 50%에서 40%로 변경</li>
          </ol>
        </section>
        */}
      </div>
    </main>
  );
}

export default Battery;
