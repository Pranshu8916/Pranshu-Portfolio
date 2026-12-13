const Container = ({ children, className = '' }) => {
  return (
    <div className={`max-w-5xl mx-auto px-5 sm:px-6 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
