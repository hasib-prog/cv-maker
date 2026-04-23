const CareerCard = ({ career, onPick, selected }) => {
  return (
    <button
      type="button"
      onClick={() => onPick(career.name)}
      className={`rounded-3xl border p-5 text-left transition ${
        selected
          ? "border-coral bg-coral/10 shadow-card"
          : "border-slate-200 bg-white hover:-translate-y-1 hover:border-teal/40"
      }`}
    >
      <p className="font-semibold text-ink">{career.name}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{career.description}</p>
    </button>
  );
};

export default CareerCard;
