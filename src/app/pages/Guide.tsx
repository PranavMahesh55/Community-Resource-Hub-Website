import { GuidedHelper } from '../components/GuidedHelper';
import { CommunityNavigator } from '../components/CommunityNavigator';

export function Guide() {
  return (
    <>
      <CommunityNavigator />
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <GuidedHelper />
        </div>
      </div>
    </>
  );
}
