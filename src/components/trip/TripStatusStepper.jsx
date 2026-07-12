const STEPS = ['Draft', 'Dispatched', 'Completed'];

export default function TripStatusStepper({ currentStatus }) {
  if (currentStatus === 'Cancelled') {
    return <div className="text-red-600 font-medium text-sm">Cancelled</div>;
  }
  const currentIndex = STEPS.indexOf(currentStatus);
  return (
    <div className="flex items-center gap-2">
      {STEPS.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${i <= currentIndex ? 'bg-blue-600' : 'bg-gray-300'}`} />
          <span className={`text-xs ${i <= currentIndex ? 'text-blue-600 font-medium' : 'text-gray-400'}`}>{step}</span>
          {i < STEPS.length - 1 && <div className="w-6 h-px bg-gray-300" />}
        </div>
      ))}
    </div>
  );
}
