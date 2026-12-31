import Navigation from "../components/layout/Navigation";

type MainLayoutProps = {
  children: any;
};

export default function MainLayout(props: MainLayoutProps) {
  return (
    <div class="min-h-screen">
      <header class="flex items-center justify-between border-b px-6 py-4">
        <h1 class="text-xl font-bold">StarTasks</h1>

        <Navigation
          navClass="flex items-center"
          linkClass="rounded-lg px-3 py-2 text-sm hover:bg-gray-100"
        />
      </header>

      <main class="mx-auto max-w-7xl p-6">
        {props.children}
      </main>
    </div>
  );
}
