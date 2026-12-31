import type { ParentProps } from "solid-js";

type SettingGroupProps = ParentProps<{
  groupName: string;
  description?: string;
}>;

export default function SettingGroup(props: SettingGroupProps) {
  return (
    <div class="space-y-2">
      <div class="space-y-1">
        <h2 class="text-lg font-semibold text-foreground">
          {props.groupName}
        </h2>

        {props.description && (
          <p class="text-sm text-muted">{props.description}</p>
        )}
      </div>

      <div class="rounded-xl border border-border bg-surface px-4">
        {props.children}
      </div>
    </div>
  );
}