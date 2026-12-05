import React, { useState } from 'react';
import { CheckSquare, Clock, Zap, CheckCircle2, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Part8ActionItem } from '../types/roast';

interface ActionPlanViewProps {
  actionPlan: Part8ActionItem[];
}

export const ActionPlanView: React.FC<ActionPlanViewProps> = ({ actionPlan }) => {
  const [completedItems, setCompletedItems] = useState<number[]>([]);

  const toggleItem = (priorityNumber: number) => {
    setCompletedItems((prev) => {
      const isAlreadyDone = prev.includes(priorityNumber);
      const updated = isAlreadyDone
        ? prev.filter((id) => id !== priorityNumber)
        : [...prev, priorityNumber];

      // If user completes all 5, fire confetti!
      if (!isAlreadyDone && updated.length === actionPlan.length) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      return updated;
    });
  };

  const progressPercentage = Math.round((completedItems.length / (actionPlan.length || 1)) * 100);

  return (
    <section id="action-plan" className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CheckSquare className="w-4 h-4 text-orange-500" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Part 8: 5-Step Action Plan
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Ordered strictly by hiring impact. Check items off as you revise your CV.
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl">
          <div className="text-right">
            <span className="text-xs font-mono text-slate-400 block">Progress</span>
            <span className="text-sm font-bold text-emerald-400">{completedItems.length} of {actionPlan.length} done</span>
          </div>
          <div className="w-16 h-2 bg-slate-950 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {actionPlan.map((item) => {
          const isDone = completedItems.includes(item.priorityNumber);
          return (
            <div
              key={item.priorityNumber}
              onClick={() => toggleItem(item.priorityNumber)}
              className={`rounded-xl border p-5 transition-all cursor-pointer ${
                isDone
                  ? 'bg-emerald-950/20 border-emerald-500/40 opacity-75'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {/* Checkbox */}
                <div className="pt-0.5">
                  <div
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${
                      isDone
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                        : 'border-slate-700 bg-slate-950 text-transparent hover:border-orange-500'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 ${isDone ? 'opacity-100' : 'opacity-0'}`} />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-orange-400">
                        Priority #{item.priorityNumber}
                      </span>
                      <h3
                        className={`text-sm sm:text-base font-bold transition-colors ${
                          isDone ? 'line-through text-slate-400' : 'text-slate-100'
                        }`}
                      >
                        {item.actionItem}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Clock className="w-3 h-3 text-slate-500" />
                        {item.estimatedTimeToFix}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span
                        className={`font-semibold ${
                          item.impactLevel === 'Critical' ? 'text-rose-400' : 'text-amber-400'
                        }`}
                      >
                        {item.impactLevel} Impact
                      </span>
                    </div>
                  </div>

                  <p
                    className={`text-xs sm:text-sm leading-relaxed transition-colors ${
                      isDone ? 'text-slate-500' : 'text-slate-300'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
