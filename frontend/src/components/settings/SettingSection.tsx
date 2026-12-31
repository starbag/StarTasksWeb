import type { ParentProps } from "solid-js";

type SettingSectionProps = ParentProps<{
  sectionName: string;
  description?: string;
}>;

export default function SettingSection(props: SettingSectionProps) {
  return (
    <section class="space-y-6">
      <div class="space-y-2">
        <h1 class="text-2xl font-bold text-foreground">
          {props.sectionName}
        </h1>

        {props.description && (
          <p class="text-sm text-muted">
            {props.description}
          </p>
        )}
      </div>

      <div class="space-y-8">
        {props.children}
      </div>
    </section>
  );
}