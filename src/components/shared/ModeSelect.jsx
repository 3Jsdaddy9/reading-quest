import './ModeSelect.css';

export default function ModeSelect({ onSelect, jayProfile, gardenProfile }) {
  const jayLevel = jayProfile?.level || 1;
  const gardenFlowers = gardenProfile?.flowers || 0;

  return (
    <main className="mode-select">
      <section className="mode-select__hero">
        <div className="mode-select__eyebrow">
          <span className="mode-select__eyebrow-dot" />
          Reading Quest
        </div>
        <div className="mode-select__copy">
          <h1>읽기 습관을 작은 모험으로 바꾸는 듀얼 월드 런처</h1>
          <p>
            한쪽은 Jay의 영어 던전, 다른 한쪽은 엄마의 가든 보드입니다. 오늘의
            학습 리듬에 맞춰 바로 들어가면 됩니다.
          </p>
        </div>
        <div className="mode-select__meta">
          <div>
            <strong>{jayProfile ? `Lv.${jayLevel}` : 'New'}</strong>
            <span>Jay Quest</span>
          </div>
          <div>
            <strong>{gardenProfile ? `${gardenFlowers} flowers` : 'Ready'}</strong>
            <span>Garden Desk</span>
          </div>
          <div>
            <strong>2 tracks</strong>
            <span>Child + Guide</span>
          </div>
        </div>
      </section>

      <section className="mode-select__cards">
        <button className="mode-card mode-card--jay" onClick={() => onSelect('jay')}>
          <div className="mode-card__glow" />
          <div className="mode-card__topline">
            <span className="mode-card__pill">Explorer track</span>
            <span className="mode-card__badge">Elementary</span>
          </div>

          <div className="mode-card__identity">
            <div className="mode-card__avatar mode-card__avatar--jay">
              {jayProfile?.avatar || 'J'}
            </div>
            <div className="mode-card__info">
              <h2>Jay Quest</h2>
              <p>영어 문장을 미션처럼 깨는 집중형 러닝 모드</p>
            </div>
          </div>

          <div className="mode-card__stats">
            <div>
              <span className="mode-card__label">Current rank</span>
              <strong>Lv.{jayLevel} 탐험가</strong>
            </div>
            <div>
              <span className="mode-card__label">Focus</span>
              <strong>단어 · 문장 · 보스전</strong>
            </div>
          </div>

          <ul className="mode-card__list">
            <li>한 세션 안에서 읽기, 퀴즈, 보상 루프 연결</li>
            <li>게임 감각을 살리되 학습 구조는 단순하게 유지</li>
            <li>아이 혼자 들어와도 바로 시작 가능한 화면 흐름</li>
          </ul>

          <div className="mode-card__cta">
            <span>Jay 세계로 입장</span>
            <span className="mode-card__arrow">→</span>
          </div>
        </button>

        <button className="mode-card mode-card--garden" onClick={() => onSelect('garden')}>
          <div className="mode-card__glow" />
          <div className="mode-card__topline">
            <span className="mode-card__pill">Guide track</span>
            <span className="mode-card__badge">Parent view</span>
          </div>

          <div className="mode-card__identity">
            <div className="mode-card__avatar mode-card__avatar--garden">
              {gardenProfile?.avatar || 'G'}
            </div>
            <div className="mode-card__info">
              <h2>Garden Desk</h2>
              <p>엄마가 학습 리듬과 진도를 부드럽게 조율하는 관리 모드</p>
            </div>
          </div>

          <div className="mode-card__stats">
            <div>
              <span className="mode-card__label">Bloom score</span>
              <strong>{gardenFlowers} flowers</strong>
            </div>
            <div>
              <span className="mode-card__label">Focus</span>
              <strong>흐름 관리 · 피드백 · 요약</strong>
            </div>
          </div>

          <ul className="mode-card__list">
            <li>아이의 속도에 맞춘 콘텐츠 큐레이션과 보상 확인</li>
            <li>읽기 기록과 다음 액션을 한 화면에서 정리</li>
            <li>잔소리보다 가이드처럼 개입하는 부모용 인터페이스</li>
          </ul>

          <div className="mode-card__cta">
            <span>가든 데스크 열기</span>
            <span className="mode-card__arrow">→</span>
          </div>
        </button>
      </section>

      <section className="mode-select__footer">
        <div>
          <span className="mode-select__footer-label">Today&apos;s mode</span>
          <strong>{jayProfile || gardenProfile ? 'Continue your world' : 'Start your first profile'}</strong>
        </div>
        <p>
          둘 다 같은 제품 안에 있지만, 사용자 경험은 완전히 다르게 설계합니다.
          아이는 즉시 몰입하고, 보호자는 조용히 방향을 잡습니다.
        </p>
      </section>
    </main>
  );
}
