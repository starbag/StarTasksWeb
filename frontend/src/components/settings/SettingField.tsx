import type { ParentProps } from "solid-js";

type SettingFieldProps = ParentProps<{
  settingName: string;
  description?: string;
}>;

export default function SettingField(props: SettingFieldProps) {
  return (
    <div class="flex items-center justify-between gap-6 border-b border-border py-4 last:border-b-0">
      <div class="flex flex-col gap-1">
        <h3 class="text-sm font-medium text-foreground">
          {props.settingName}
        </h3>

        {props.description && (
          <p class="text-sm text-muted">{props.description}</p>
        )}
      </div>

      <div class="shrink-0">
        {props.children}
      </div>
    </div>
  );
}