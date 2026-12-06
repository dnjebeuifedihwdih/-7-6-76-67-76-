/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DemoId, DemoSwitcher } from './components/DemoSwitcher';
import { WordPressModal } from './components/WordPressModal';
import { Demo1Store } from './components/demo1/Demo1Store';
import { Demo2Store } from './components/demo2/Demo2Store';
import { Demo3Store } from './components/demo3/Demo3Store';

export default function App() {
  const [activeDemo, setActiveDemo] = useState<DemoId>(3);
  const [wpModalOpen, setWpModalOpen] = useState<boolean>(false);

  const handleSelectDemo = (id: DemoId) => {
    setActiveDemo(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div dir="rtl" lang="fa" className="min-h-screen bg-[#F7F6F3]">
      <DemoSwitcher
        activeDemo={activeDemo}
        onSelectDemo={handleSelectDemo}
        onOpenWpModal={() => setWpModalOpen(true)}
      />

      {activeDemo === 1 && <Demo1Store />}
      {activeDemo === 2 && <Demo2Store />}
      {activeDemo === 3 && <Demo3Store />}

      <WordPressModal
        isOpen={wpModalOpen}
        onClose={() => setWpModalOpen(false)}
        activeDemo={activeDemo}
      />
    </div>
  );
}
