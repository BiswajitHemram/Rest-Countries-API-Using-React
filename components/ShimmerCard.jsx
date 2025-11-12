export default function ShimmerCard() {
  const listOfArray = Array.from({ length: 20 }).fill("1");

  return (
    <>
      {listOfArray.map((list, index) => {
        return (
          <div key={index} className="card shimmer-card">
            <div className="flag-container"></div>
            <div className="country-gist">
              <h3 className="country-name"></h3>
              <p className="population"></p>
              <p className="region"></p>
              <p className="captial"></p>
            </div>
          </div>
        );
      })}
    </>
  );
}
