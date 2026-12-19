import { useEffect, useMemo, useState } from "react";
import { HOLIDAY_EFFECTS } from "./themeConfig";

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function Snowfall() {
  const { snowflakeCount, minSnowDuration, maxSnowDuration, maxSnowDrift } =
    HOLIDAY_EFFECTS["new-year"];
  const snowflakes = useMemo(
    () =>
      Array.from({ length: snowflakeCount }, () => {
        const size = randomBetween(2, 6);
        const duration = randomBetween(minSnowDuration, maxSnowDuration);

        return {
          left: `${randomBetween(0, 100)}%`,
          size: `${size}px`,
          opacity: randomBetween(0.45, 0.95),
          duration: `${duration}s`,
          delay: `${-randomBetween(0, duration)}s`,
          drift: `${randomBetween(-maxSnowDrift, maxSnowDrift)}px`,
        };
      }),
    [maxSnowDrift, maxSnowDuration, minSnowDuration, snowflakeCount],
  );

  return (
    <div aria-hidden="true" className="HolidayEffects HolidayEffects--snow">
      {snowflakes.map((snowflake, index) => (
        <span
          className="Snowflake"
          key={index}
          style={{
            left: snowflake.left,
            width: snowflake.size,
            height: snowflake.size,
            opacity: snowflake.opacity,
            animationDuration: snowflake.duration,
            animationDelay: snowflake.delay,
            "--snow-drift": snowflake.drift,
          }}
        />
      ))}
    </div>
  );
}

function Bat({ bat }) {
  return (
    <span
      className="BatPosition"
      style={{
        left: `${bat.left}px`,
        top: `${bat.top}px`,
        animationDuration: `${bat.driftDuration}s`,
        animationDelay: `${bat.driftDelay}s`,
      }}
    >
      <svg
        aria-hidden="true"
        className="FlyingBat"
        style={{
          width: `${bat.size}px`,
          animationDelay: `${bat.flapDelay}s`,
        }}
        viewBox="0 0 64 36"
      >
        <path d="M32 13C26 5 19 2 11 1l4 9C9 6 5 5 0 4c4 8 7 15 13 19 5 3 10 2 14-1l5 8 5-8c4 3 9 4 14 1 6-4 9-11 13-19-5 1-9 2-15 6l4-9c-8 1-15 4-21 12Z" />
      </svg>
    </span>
  );
}

function BatFlock({ flight }) {
  if (!flight) return null;

  const { batFlightDuration } = HOLIDAY_EFFECTS.halloween;

  return (
    <div
      aria-hidden="true"
      className={`BatFlock${flight.direction === "right" ? " BatFlock--right" : ""}`}
      key={flight.id}
      style={{
        top: `${flight.top}%`,
        animationDuration: `${batFlightDuration}ms`,
      }}
    >
      {flight.bats.map((bat, index) => (
        <Bat bat={bat} key={index} />
      ))}
    </div>
  );
}

function HalloweenBats() {
  const [flight, setFlight] = useState(null);

  useEffect(() => {
    let nextFlightTimeout;
    let finishFlightTimeout;

    const scheduleFlight = () => {
      const { minBatInterval, maxBatInterval, batFlightDuration } =
        HOLIDAY_EFFECTS.halloween;

      nextFlightTimeout = window.setTimeout(
        () => {
          setFlight({
            id: Date.now(),
            direction: Math.random() < 0.5 ? "left" : "right",
            top: randomBetween(12, 72),
            bats: Array.from(
              { length: HOLIDAY_EFFECTS.halloween.batCount },
              () => ({
                left: randomBetween(0, 250),
                top: randomBetween(0, 110),
                size: randomBetween(24, 42),
                driftDuration: randomBetween(0.7, 1.8),
                driftDelay: randomBetween(-1.5, 0),
                flapDelay: randomBetween(-0.45, 0),
              }),
            ),
          });
          finishFlightTimeout = window.setTimeout(() => {
            setFlight(null);
            scheduleFlight();
          }, batFlightDuration);
        },
        randomBetween(minBatInterval, maxBatInterval),
      );
    };

    scheduleFlight();
    return () => {
      window.clearTimeout(nextFlightTimeout);
      window.clearTimeout(finishFlightTimeout);
    };
  }, []);

  return <BatFlock flight={flight} />;
}

export default function ThemeEffects({ theme }) {
  const holidayTheme = theme === "new-year" || theme === "halloween";

  if (!holidayTheme) return null;

  return (
    <>
      {theme === "new-year" && <Snowfall />}
      {theme === "halloween" && <HalloweenBats />}
      <img
        alt=""
        aria-hidden="true"
        className="HolidayCornerImage"
        src={HOLIDAY_EFFECTS[theme].imagePath}
      />
    </>
  );
}
