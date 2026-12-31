
import type { BooleanSettingProps } from "../types/settings";

export default function BooleanControl(props: BooleanSettingProps) {
  return (
    <div class="flex items-center justify-between gap-4">
      <div class="flex flex-col gap-1">
        <label class="text-sm font-medium text-foreground">
          {props.settingName}
        </label>

        {props.description && (
          <p class="text-sm text-muted">{props.description}</p>
        )}
      </div>

      <label class="relative inline-flex shrink-0 cursor-pointer items-center">
        <input
          type="checkbox"
          checked={props.value}
          disabled={props.disabled}
          onChange={(event) =>
            props.onChange(event.currentTarget.checked)
          }
          class="peer sr-only"
        />

        {/* Background */}
        <span class="h-6 w-11 rounded-full bg-border transition-colors duration-200 peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-disabled:cursor-not-allowed peer-disabled:opacity-50" />

        {/* Moving ball */}
        <span class="pointer-events-none absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out peer-checked:translate-x-5" />
      </label>
    </div>
  );
}
