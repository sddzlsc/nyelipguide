"use client";

import { useId, useState } from "react";
import { Gauge, MinusIcon, PlusIcon } from "./icons";

const START = 12000;
const PER_SECOND = 30;
const RED_LIGHT = 500;
const COLLISION = 250;
const RARE_ITEM = 150;

function formatNumber(value: number) {
  const sign = value < 0 ? "−" : "";
  return `${sign}${Math.abs(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

function Stepper({
  label,
  hint,
  value,
  onChange,
  max,
}: {
  label: string;
  hint: string;
  value: number;
  onChange: (value: number) => void;
  max: number;
}) {
  const id = useId();
  return (
    <div className="calc-field">
      <div className="calc-field-label">
        <label htmlFor={id}>{label}</label>
        <span>{hint}</span>
      </div>
      <div className="stepper">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={value <= 0}
          aria-label={`Kurangi ${label}`}
        >
          <MinusIcon />
        </button>
        <output id={id} aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Tambah ${label}`}
        >
          <PlusIcon />
        </button>
      </div>
    </div>
  );
}

export function ScoreCalculator() {
  const [time, setTime] = useState(120);
  const [collisions, setCollisions] = useState(0);
  const [redLights, setRedLights] = useState(0);
  const [rareItems, setRareItems] = useState(0);
  const timeId = useId();

  const timeCost = time * PER_SECOND;
  const collisionCost = collisions * COLLISION;
  const redLightCost = redLights * RED_LIGHT;
  const itemBonus = rareItems * RARE_ITEM;
  const score = START - timeCost - collisionCost - redLightCost + itemBonus;
  const barWidth = Math.max(0, Math.min(100, (score / START) * 100));

  function reset() {
    setTime(120);
    setCollisions(0);
    setRedLights(0);
    setRareItems(0);
  }

  return (
    <div className="calculator" id="kalkulator">
      <div className="calc-head">
        <span className="calc-icon" aria-hidden="true">
          <Gauge />
        </span>
        <div>
          <p className="calc-eyebrow">Alat bantu orisinal · bukan skor resmi</p>
          <h3>Kalkulator skor dasar</h3>
        </div>
        <button type="button" className="calc-reset" onClick={reset}>
          Reset
        </button>
      </div>

      <div className="calc-grid">
        <div className="calc-controls">
          <div className="calc-field calc-field-range">
            <div className="calc-field-label">
              <label htmlFor={timeId}>Perkiraan waktu tempuh</label>
              <span>30 poin per detik</span>
            </div>
            <div className="range-value">
              <strong>{time}</strong> <span>detik</span>
            </div>
            <input
              id={timeId}
              type="range"
              min="30"
              max="300"
              step="5"
              value={time}
              onChange={(event) => setTime(Number(event.target.value))}
              style={{
                background: `linear-gradient(to right, #C8F24A 0%, #C8F24A ${((time - 30) / 270) * 100}%, rgba(244,238,223,.2) ${((time - 30) / 270) * 100}%, rgba(244,238,223,.2) 100%)`,
              }}
            />
            <div className="preset-row" aria-label="Pilihan cepat waktu">
              {[
                [60, "Sprint"],
                [120, "Normal"],
                [180, "Santai"],
              ].map(([seconds, label]) => (
                <button
                  type="button"
                  key={seconds}
                  className={time === seconds ? "is-active" : ""}
                  onClick={() => setTime(seconds as number)}
                >
                  {label} <span>{seconds}s</span>
                </button>
              ))}
            </div>
          </div>

          <div className="calc-fields-row">
            <Stepper
              label="Tabrakan"
              hint="−250 poin"
              value={collisions}
              onChange={setCollisions}
              max={10}
            />
            <Stepper
              label="Lampu merah"
              hint="−500 poin"
              value={redLights}
              onChange={setRedLights}
              max={5}
            />
            <Stepper
              label="Barang langka"
              hint="+150 poin"
              value={rareItems}
              onChange={setRareItems}
              max={10}
            />
          </div>
        </div>

        <div className="calc-result" aria-live="polite">
          <p className="calc-result-label">Estimasi skor dasarmu</p>
          <p className="calc-score">{formatNumber(score)}</p>
          <div className="calc-meter" aria-hidden="true">
            <span style={{ width: `${barWidth}%` }} />
          </div>
          <p className="calc-caption">dari {formatNumber(START)} poin awal</p>
          <dl className="calc-breakdown">
            <div>
              <dt>Modal awal</dt>
              <dd>+{formatNumber(START)}</dd>
            </div>
            <div>
              <dt>
                Waktu <span>{time}s × 30</span>
              </dt>
              <dd>−{formatNumber(timeCost)}</dd>
            </div>
            <div>
              <dt>
                Tabrakan <span>{collisions}×</span>
              </dt>
              <dd>−{formatNumber(collisionCost)}</dd>
            </div>
            <div>
              <dt>
                Lampu merah <span>{redLights}×</span>
              </dt>
              <dd>−{formatNumber(redLightCost)}</dd>
            </div>
            <div className="calc-plus">
              <dt>
                Barang langka <span>{rareItems}×</span>
              </dt>
              <dd>+{formatNumber(itemBonus)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <p className="calc-note">
        <strong>Yang belum dihitung:</strong> bonus salipan bersih beruntun,
        denda trotoar, dan aturan khusus tiap kota yang tidak dirinci dalam
        sumber kami. Gunakan sebagai latihan berhitung, bukan patokan resmi
        skor server.
      </p>
    </div>
  );
}
