export default function ShimmerDetail() {
  return (
    <div className="country-container shimmer-detail">
      <figure className="country-flag"></figure>

      <div className="country-details">
        <h2 className="country-name"></h2>

        <div className="country-info">
          <div className="country-info-left">
            <p className="country-info-item"></p>
            <p className="country-info-item"></p>

            <p className="country-info-item"></p>
            <p className="country-info-item"></p>
            <p className="country-info-item"></p>
          </div>
          <div className="country-info-right">
            <p className="country-info-item"></p>
            <p className="country-info-item"></p>
            <p className="country-info-item"></p>
          </div>
        </div>

        <div className="country-borders">
          <p className="country-borders-label"></p>
          <div className="country-borders-list">
            {Array.from({ length: 5 })
              .fill(1)
              .map((el, idx) => {
                return <div key={idx} className="country-border"></div>;
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
