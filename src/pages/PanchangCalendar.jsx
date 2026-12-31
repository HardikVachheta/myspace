import React, { useEffect, useState } from 'react';
import api from '../services/api';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// દિવસ અને રાત્રિના ચોઘડિયા (સરેરાશ સૂર્યોદય 06:30 અને સૂર્યાસ્ત 18:30 આધારે)
const DAY_CHOGHADIYA = {
  Sunday:    ['ઉદ્વેગ', 'ચલ', 'લાભ', 'અમૃત', 'કાળ', 'શુભ', 'રોગ', 'ઉદ્વેગ'],
  Monday:    ['અમૃત', 'કાળ', 'શુભ', 'રોગ', 'ઉદ્વેગ', 'ચલ', 'લાભ', 'અમૃત'],
  Tuesday:   ['રોગ', 'ઉદ્વેગ', 'ચલ', 'લાભ', 'અમૃત', 'કાળ', 'શુભ', 'રોગ'],
  Wednesday: ['લાભ', 'અમૃત', 'કાળ', 'શુભ', 'રોગ', 'ઉદ્વેગ', 'ચલ', 'લાભ'],
  Thursday:  ['શુભ', 'રોગ', 'ઉદ્વેગ', 'ચલ', 'લાભ', 'અમૃત', 'કાળ', 'શુભ'],
  Friday:    ['ચલ', 'લાભ', 'અમૃત', 'કાળ', 'શુભ', 'રોગ', 'ઉદ્વેગ', 'ચલ'],
  Saturday:  ['કાળ', 'શુભ', 'રોગ', 'ઉદ્વેગ', 'ચલ', 'લાભ', 'અમૃત', 'કાળ'],
};

const NIGHT_CHOGHADIYA = {
  Sunday:    ['શુભ', 'અમૃત', 'ચલ', 'રોગ', 'કાળ', 'લાભ', 'ઉદ્વેગ', 'શુભ'],
  Monday:    ['ચલ', 'રોગ', 'કાળ', 'લાભ', 'ઉદ્વેગ', 'શુભ', 'અમૃત', 'ચલ'],
  Tuesday:   ['કાળ', 'લાભ', 'ઉદ્વેગ', 'શુભ', 'અમૃત', 'ચલ', 'રોગ', 'કાળ'],
  Wednesday: ['ઉદ્વેગ', 'શુભ', 'અમૃત', 'ચલ', 'રોગ', 'કાળ', 'લાભ', 'ઉદ્વેગ'],
  Thursday:  ['અમૃત', 'ચલ', 'રોગ', 'કાળ', 'લાભ', 'ઉદ્વેગ', 'શુભ', 'અમૃત'],
  Friday:    ['રોગ', 'કાળ', 'લાભ', 'ઉદ્વેગ', 'શુભ', 'અમૃત', 'ચલ', 'રોગ'],
  Saturday:  ['લાભ', 'ઉદ્વેગ', 'શુભ', 'અમૃત', 'ચલ', 'રોગ', 'કાળ', 'લાભ'],
};

const DAY_SLOTS = [
  '06:30 - 08:00', '08:00 - 09:30', '09:30 - 11:00', '11:00 - 12:30',
  '12:30 - 14:00', '14:00 - 15:30', '15:30 - 17:00', '17:00 - 18:30'
];

const NIGHT_SLOTS = [
  '18:30 - 20:00', '20:00 - 21:30', '21:30 - 23:00', '23:00 - 00:30',
  '00:30 - 02:00', '02:00 - 03:30', '03:30 - 05:00', '05:00 - 06:30'
];

const getChoghadiyaType = (name) => {
  if (['અમૃત', 'શુભ', 'લાભ'].includes(name)) return 'good';
  if (name === 'ચલ') return 'neutral';
  return 'bad';
};

// ચંદ્રની બદલાતી કળાઓ માટે SVG આઇકન
function MoonPhase({ paksha, tithiNumber, isPoonam, isAmas }) {
  if (isPoonam) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Poonam">
        <circle cx="12" cy="12" r="9" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
      </svg>
    );
  }
  if (isAmas) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Amas">
        <circle cx="12" cy="12" r="9" fill="#1f2937" stroke="#111827" strokeWidth="1.5" />
      </svg>
    );
  }

  const isSud = paksha?.startsWith('સુદ');
  const fraction = isSud ? tithiNumber / 15 : (15 - tithiNumber) / 15;
  const rx = Math.abs(9 * (1 - 2 * fraction));
  const sweepOuter = isSud ? 1 : 0;
  const sweepInner = fraction > 0.5 ? (isSud ? 1 : 0) : (isSud ? 0 : 1);

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-label={`${paksha} ${tithiNumber}`}>
      <circle cx="12" cy="12" r="9" fill="#1f2937" stroke="#374151" strokeWidth="1.2" />
      <path
        d={`M 12 3 A 9 9 0 0 ${sweepOuter} 12 21 A ${rx} 9 0 0 ${sweepInner} 12 3`}
        fill="#facc15"
      />
    </svg>
  );
}

export default function App() {
  const [days, setDays] = useState([]);
  const [month, setMonth] = useState(1);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');
  const [chogTab, setChogTab] = useState('day');

  // Mobile Swipe gesture state
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;

  useEffect(() => {
    api.get(`/calendar/2027?month=${month}`)
      .then(({data}) => {
        setDays(data);
        setError('');

        const todayEntry = data.find((d) => d.date === todayStr);
        setSelected(todayEntry || data[0] || null);
      })
      .catch(() => {
        setError('ડેટા લોડ કરવા માટે કૃપા કરીને બેકએન્ડ સર્વર (port 5000) ચાલુ કરો.');
      });
  }, [month]);

  const handleTouchStart = (e) => {
    setTouchEnd(0);
    if (e.touches && e.touches[0]) {
      setTouchStart(e.touches[0].clientX);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      setTouchEnd(e.touches[0].clientX);
    }
  };

  // const handleTouchStart = (e) => {
  //   setTouchEnd(0);
  //   setTouchStart(e.targetTouches[0].clientX);
  // };

  // const handleTouchMove = (e) => {
  //   setTouchEnd(e.target.touches[0].clientX);
  // };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 50 && month < 12) {
      setMonth((prev) => prev + 1);
    } else if (distance < -50 && month > 1) {
      setMonth((prev) => prev - 1);
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  const firstWeekday = days.length ? new Date(days[0].date).getDay() : 0;
  const uniqueGujMonths = [...new Set(days.map((d) => d.gujaratiMonth.split(' ')[0]))].join(' - ');

  const filteredMatch = (d) => {
    if (filter === 'poonam') return d.isPoonam;
    if (filter === 'amas') return d.isAmas;
    if (filter === 'festival') return Boolean(d.festival);
    if (filter === 'ekadashi') return d.isEkadashi;
    return true;
  };

  return (
    <div className="panchang-root"><div className="panchang-app">
      <header className="panchang-header">
        <div>
          <h1>ગુજરાતી પંચાંગ કેલેન્ડર 2027</h1>
          <div className="panchang-subtitle">
            વિક્રમ સંવત {days[0]?.vikramSamvat || 2083} • {uniqueGujMonths || 'માગશર - પોષ'}
          </div>
        </div>
        <select
          className="panchang-month-select"
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
        >
          {MONTHS.map((m, i) => (
            <option key={m} value={i + 1}>{m} 2027</option>
          ))}
        </select>
      </header>

      <div className="panchang-controls">
        {[
          ['all', 'બધા દિવસો'],
          ['poonam', 'પૂનમ'],
          ['amas', 'અમાસ'],
          ['ekadashi', 'એકાદશી'],
          ['festival', 'તહેવારો']
        ].map(([key, label]) => (
          <button
            key={key}
            className={filter === key ? 'panchang-active' : ''}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {error && <div className="panchang-error-box">{error}</div>}

      <div className="panchang-layout">
        <div
          className="panchang-calendar-card"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="panchang-month-ribbon">
            <span>{MONTHS[month - 1]} 2027</span>
            <span className="panchang-ribbon-guj">{uniqueGujMonths || 'માગશર - પોષ'}</span>
          </div>

          <div className="panchang-weekdays">
            {WEEKDAYS.map((w) => <div key={w} className="panchang-weekday">{w}</div>)}
          </div>

          <div className="panchang-days-grid">
            {Array.from({ length: firstWeekday }).map((_, i) => (
              <div key={`empty-${i}`} className="panchang-empty-cell" />
            ))}
            {days.map((d) => {
              const cls = [
                'panchang-day-cell',
                d.isPoonam ? 'panchang-poonam' : '',
                d.isAmas ? 'panchang-amas' : '',
                !d.isPoonam && !d.isAmas && d.isEkadashi ? 'panchang-ekadashi' : '',
                d.festival ? 'panchang-festival' : '',
                selected?.date === d.date ? 'panchang-selected' : '',
                d.date === todayStr ? 'panchang-today-highlight' : ''
              ].join(' ');

              const dim = !filteredMatch(d) ? 0.25 : 1;

              return (
                <div
                  key={d.date}
                  className={cls}
                  style={{ opacity: dim }}
                  onClick={() => setSelected(d)}
                >
                  <div className="panchang-day-top">
                    <span className="panchang-day-num">{d.day}</span>
                    <div className="panchang-guj-month-label">{d.gujaratiMonth.split(' ')[0]}</div>
                    <MoonPhase
                      paksha={d.paksha}
                      tithiNumber={d.tithiNumber}
                      isPoonam={d.isPoonam}
                      isAmas={d.isAmas}
                      />
                  </div>
                  

                  <div className="panchang-day-tithi">
                    <span className="panchang-paksha-tag">{d.paksha.split(' ')[0]}</span>{' '}
                    {d.tithi.split(' ')[0]}
                  </div>
                  {d.isEkadashi && !d.festival && (
                    <div className="panchang-ekadashi-label">એકાદશી</div>
                  )}

                  {d.festival && (
                    <div className="panchang-festival-label" title={d.festival}>
                      {d.festival.split(' (')[0]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="panchang-swipe-hint">મહિનો બદલવા માટે ડાબે કે જમણે સ્વાઈપ કરો</div>
        </div>

        <aside className="panchang-detail-card">
          {selected ? (
            <>
              <div className="panchang-detail-header">
                <div>
                  <h2>{selected.day} {MONTHS[selected.month - 1]} 2027</h2>
                  <div className="panchang-detail-sub">{selected.dayOfWeek}</div>
                </div>
                <MoonPhase
                  paksha={selected.paksha}
                  tithiNumber={selected.tithiNumber}
                  isPoonam={selected.isPoonam}
                  isAmas={selected.isAmas}
                />
              </div>

              {selected.festival && (
                <div className="panchang-detail-festival-banner">🎉 {selected.festival}</div>
              )}

              <div className="panchang-detail-row"><span>વિક્રમ સંવત</span><strong>{selected.vikramSamvat}</strong></div>
              <div className="panchang-detail-row"><span>ગુજરાતી મહિનો</span><strong>{selected.gujaratiMonth}</strong></div>
              <div className="panchang-detail-row"><span>પક્ષ</span><strong>{selected.paksha}</strong></div>
              <div className="panchang-detail-row"><span>તિથિ</span><strong>{selected.tithi}</strong></div>

              <div className="panchang-choghadiya-section">
                <div className="panchang-chog-tabs">
                  <button
                    className={chogTab === 'day' ? 'active' : ''}
                    onClick={() => setChogTab('day')}
                  >
                    દિવસના ચોઘડિયા
                  </button>
                  <button
                    className={chogTab === 'night' ? 'active' : ''}
                    onClick={() => setChogTab('night')}
                  >
                    રાત્રિના ચોઘડિયા
                  </button>
                </div>

                <div className="panchang-chog-list">
                  {(chogTab === 'day'
                    ? DAY_CHOGHADIYA[selected.dayOfWeek]
                    : NIGHT_CHOGHADIYA[selected.dayOfWeek]
                  )?.map((name, idx) => (
                    <div key={idx} className={`panchang-chog-item panchang-${getChoghadiyaType(name)}`}>
                      <span className="panchang-chog-time">
                        {chogTab === 'day' ? DAY_SLOTS[idx] : NIGHT_SLOTS[idx]}
                      </span>
                      <strong className="panchang-chog-name">{name}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <p>વિગત જોવા માટે કોઈ પણ તારીખ પસંદ કરો.</p>
          )}
        </aside>
      </div>
    </div></div>
  );
}