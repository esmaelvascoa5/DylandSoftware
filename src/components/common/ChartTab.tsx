import React, { useState } from "react";

const ChartTab: React.FC = () => {
  const [selected, setSelected] = useState<
    "optionOne" | "optionTwo" | "optionThree"
  >("optionOne");

  const getButtonClass = (option: "optionOne" | "optionTwo" | "optionThree") =>
    selected === option
      ? "bg-[#1a4f94] text-white"
      : "bg-white text-[#1a4f94] hover:bg-[#f0f7ff]";

  return (
    <div className="flex items-center gap-1 border border-[#b8cfe8] bg-white p-1">
      <button
        onClick={() => setSelected("optionOne")}
        className={`px-3 py-1.5 text-[11px] font-bold uppercase transition-all ${getButtonClass(
          "optionOne"
        )}`}
      >
        Monthly
      </button>

      <button
        onClick={() => setSelected("optionTwo")}
        className={`px-3 py-1.5 text-[11px] font-bold uppercase transition-all ${getButtonClass(
          "optionTwo"
        )}`}
      >
        Quarterly
      </button>

      <button
        onClick={() => setSelected("optionThree")}
        className={`px-3 py-1.5 text-[11px] font-bold uppercase transition-all ${getButtonClass(
          "optionThree"
        )}`}
      >
        Annually
      </button>
    </div>
  );
};

export default ChartTab;
