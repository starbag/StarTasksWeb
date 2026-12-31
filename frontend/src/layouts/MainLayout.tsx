import type { ParentProps } from "solid-js";
import Navigation from "../components/layout/Navigation";

export default function MainLayout(props: ParentProps) {
  return (
    <div 
        data-theme="dark-steel"
        class="min-h-screen bg-background text-foreground"
        >
      <header class="flex items-center justify-between border-b border-border px-6 py-4">
        <h1 class="text-xl font-bold">StarTasks</h1>

        <Navigation
          navClass="flex items-center"
          linkClass="rounded-lg px-3 py-2 text-sm hover:bg-surface-raised transition-colors"
        />
      </header>

      <main class="mx-auto max-w-7xl p-6">
        {props.children}
      </main>
    </div>
  );
}