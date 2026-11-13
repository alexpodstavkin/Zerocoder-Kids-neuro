// Карточка на том же месте и в тех же размерах, что карточка таймера в образце.
export function LessonChoice() {
  return (
    <div className="zb-card" aria-label="Четыре направления, один бесплатный урок на выбор">
      <p className="zb-card-title">На выбор</p>
      <div className="zb-timer">
        <div className="zb-unit">
          <span className="zb-tile">4</span>
          <span className="zb-unit-label">направления</span>
        </div>
        <span className="zb-sep" />
        <div className="zb-unit">
          <span className="zb-tile">1</span>
          <span className="zb-unit-label">урок бесплатно</span>
        </div>
      </div>
    </div>
  )
}
