import { AssessmentFlow } from '../components/AssessmentFlow';

export function Guide() {
  return (
    <div className="relative min-h-screen">
      {/* Subtle gradient bg */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse at 20% 30%, var(--haven-lavender-light) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, var(--haven-rose-light) 0%, transparent 50%)',
        }}
      />
      <AssessmentFlow />
    </div>
  );
}
