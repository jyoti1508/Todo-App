const CircularProgress = ({ completed, total }) => {
  const radius = 45;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const progress = total === 0 ? 0 : completed / total;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <svg height={radius * 2} width={radius * 2}>
        {/* Background circle */}
        <circle
          stroke="currentColor"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="text-gray-300 dark:text-gray-600"
        />

        {/* Progress circle */}
        <circle
          stroke="currentColor"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference + " " + circumference}
          strokeDashoffset={strokeDashoffset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="text-blue-600 transition-all duration-500"
          transform={`rotate(-90 ${radius} ${radius})`}
        />
      </svg>

      <span className="text-sm font-medium text-gray-700 dark:text-gray-200 ">
        {Math.round(progress * 100)}% Done
      </span>
    </div>
  );
};

export default CircularProgress;
