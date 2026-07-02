function Stars() {
  const stars = Array.from({ length: 60 });

  return (
    <div className="stars">
      {stars.map((_, index) => (
        <span
          key={index}
          className="star"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 4}s`,
          }}
        ></span>
      ))}
    </div>
  );
}

export default Stars;