import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Smoke/Test',
};
export default meta;

type Story = StoryObj;

export const Basic: Story = {
  render: () => {
    // simple interactive example
    const Demo = () => {
      const [count, setCount] = useState(0);
      return (
        <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-900 text-white">
          <h3 className="text-lg font-semibold">Storybook is working</h3>
          <p className="mt-2 opacity-80">Tailwind classes applied.</p>
          <button
            className="mt-4 rounded-lg px-3 py-2 bg-white/10 hover:bg-white/20 transition"
            onClick={() => setCount((c) => c + 1)}
          >
            Clicks: {count}
          </button>
        </div>
      );
    };
    return <Demo />;
  },
};
